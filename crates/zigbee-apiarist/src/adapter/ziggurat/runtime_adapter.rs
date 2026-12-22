// Ziggurat-backed `ControllerRuntimeAdapter`: raw Zigbee frames over Spinel RCP.
//
// The z2m-rs controller (herdsman port) keeps interviews, ZDO/ZCL, device DB and
// reporting; this adapter only moves frames and manages network/radio through
// Ziggurat, like `ZStackRuntimeAdapter` does over ZNP.

use std::collections::{HashMap, HashSet};
use std::sync::atomic::{AtomicU8, Ordering};
use std::sync::{Arc, Mutex};
use std::time::Duration;

use embedded_io_adapters::tokio_1::FromTokio;
use serde_json::{json, Value};
use tokio::sync::{mpsc, oneshot};
use tokio::task::JoinHandle;
use tokio_serial::SerialPortBuilderExt;

use ziggurat_driver::runtime::{TokioRuntime, TokioSpawner};
use ziggurat_driver::zigbee_stack::{
    ApsAck, DeviceLeaveReason, NwkDeviceType, Persisted, RouteDirective, TxPriority,
    ZigbeeNotification, ZigbeeStack,
};
use ziggurat_driver::zigbee_stack::neighbors::Relationship;
use ziggurat_driver::zigbee_stack::routing::Status as RouteStatus;
use ziggurat_driver::ziggurat::Ziggurat;
use ziggurat_driver::ziggurat_ieee_802154::types::{Eui64, Key, Nwk, PanId};
use ziggurat_driver::ziggurat_zigbee::zcl::application::Application;
use ziggurat_phy::RadioPhy;
use ziggurat_phy_spinel::SpinelPhy;

use crate::adapter::events::{DeviceJoinedPayload, DeviceLeavePayload, ZclPayload};
use crate::adapter::ziggurat::nvram::{load_persisted_file, FileNvram};
use crate::controller::controller::{
    ControllerAdapterEvent, ControllerCoordinatorVersion, ControllerFuture,
    ControllerNetworkParameters, ControllerRuntimeAdapter, StartResult,
};
use crate::controller::green_power::{GreenPowerAdapter, GreenPowerNetworkParameters};
use crate::controller::model::entity::ControllerAdapter;
use crate::controller::touchlink::TouchlinkAdapter;
use crate::models::backup::Backup;
use crate::models::network_options::NetworkOptions;
use crate::models::startup_options::ConfigNetworkOptions;
use crate::utils::logger::logger;
use crate::utils::waitress::Waitress;
use crate::zspec::zcl::zcl_frame::Frame;
use crate::zspec::zcl::zcl_header::{FrameType, Header};
use crate::zspec::zdo::buffalo_zdo::BuffaloZdo;
use crate::zspec::zdo::definition::clusters::ClusterId;
use crate::zspec::zdo::utils::get_response_cluster_id;

const NS: &str = "zh:ziggurat";
const ZDO_TIMEOUT_MS: u64 = 10_000;
const DEFAULT_RADIUS: u8 = 30;

type Phy = SpinelPhy<TokioRuntime>;
type Stack = ZigbeeStack<Phy, TokioRuntime>;
type ZigguratStack = Ziggurat<Phy, TokioRuntime, FileNvram>;

pub struct ZigguratConfig {
    pub port: String,
    pub baud_rate: u32,
    pub rtscts: bool,
    pub network: ConfigNetworkOptions,
    pub nvram_path: String,
    pub transmit_power: Option<i8>,
}

impl ZigguratConfig {
    pub fn from_options(
        options: &NetworkOptions,
        transport: &Value,
        nvram_path: String,
        transmit_power: Option<i8>,
    ) -> Self {
        let port = transport
            .get("path")
            .and_then(Value::as_str)
            .unwrap_or_default()
            .to_string();
        let baud_rate = transport
            .get("baudRate")
            .and_then(Value::as_u64)
            .map(|value| value as u32)
            .unwrap_or(460_800);
        let rtscts = transport
            .get("rtscts")
            .and_then(Value::as_bool)
            .unwrap_or(false);
        Self {
            port,
            baud_rate,
            rtscts,
            network: ConfigNetworkOptions {
                pan_id: options.pan_id,
                extended_pan_id: Some(options.extended_pan_id.clone()),
                network_key: Some(options.network_key.clone()),
                channel_list: options.channel_list.clone(),
                network_key_distribute: Some(options.network_key_distribute),
            },
            nvram_path,
            transmit_power,
        }
    }
}

struct RunningState {
    ziggurat: Arc<ZigguratStack>,
    stack: Arc<Stack>,
    link_task: JoinHandle<()>,
    notify_task: JoinHandle<()>,
}

struct Shared {
    events: mpsc::UnboundedSender<ControllerAdapterEvent>,
    waitress: Arc<Waitress<ZclPayload, ClusterWaitressMatcher>>,
    zdo_waiters: Mutex<HashMap<(u16, u8), oneshot::Sender<Result<Value, String>>>>,
    network: Mutex<Option<ControllerNetworkParameters>>,
    sleepy: Mutex<HashSet<u16>>,
    coordinator_ieee: Mutex<String>,
    coordinator_eui: Mutex<Option<Eui64>>,
    stack: Mutex<Option<Arc<Stack>>>,
}

#[derive(Clone)]
struct ClusterWaitressMatcher {
    address: Option<Value>,
    cluster_id: u16,
    endpoint: Option<u8>,
    frame_type: Option<FrameType>,
    command_id: Option<u8>,
    default_rsp_command_id: Option<u8>,
    transaction_sequence_number: Option<u8>,
}

pub struct ZigguratRuntimeAdapter {
    config: ZigguratConfig,
    state: tokio::sync::Mutex<Option<RunningState>>,
    event_receiver: Mutex<Option<mpsc::UnboundedReceiver<ControllerAdapterEvent>>>,
    next_zdo_tsn: AtomicU8,
    shared: Arc<Shared>,
}

fn format_eui64(eui: &Eui64) -> String {
    format!(
        "0x{}",
        eui.to_be_bytes()
            .iter()
            .map(|byte| format!("{byte:02x}"))
            .collect::<String>()
    )
}

fn eui_from_display(bytes: &[u8]) -> Result<Eui64, String> {
    let array: [u8; 8] = bytes
        .try_into()
        .map_err(|_| format!("Extended PAN ID must be 8 bytes, got {}", bytes.len()))?;
    let mut wire = array;
    wire.reverse();
    Ok(Eui64(wire))
}

fn key_from_bytes(bytes: &[u8]) -> Result<Key, String> {
    let array: [u8; 16] = bytes
        .try_into()
        .map_err(|_| format!("Network key must be 16 bytes, got {}", bytes.len()))?;
    Ok(Key(array))
}

fn network_entries(
    config: &ZigguratConfig,
    hw_eui64: Eui64,
) -> Result<(Vec<Persisted>, ControllerNetworkParameters), String> {
    let pan_id = PanId(config.network.pan_id);
    let extended = eui_from_display(
        config
            .network
            .extended_pan_id
            .as_deref()
            .unwrap_or(&[0xdd; 8]),
    )?;
    let network_key = key_from_bytes(config.network.network_key.as_deref().unwrap_or(&[]))?;
    let channel = config
        .network
        .channel_list
        .first()
        .copied()
        .unwrap_or(11);
    let tx_power = config.transmit_power.unwrap_or(8);
    let entries = vec![
        Persisted::DeviceType(ziggurat_driver::zigbee_stack::NwkDeviceType::Coordinator),
        Persisted::Depth(0),
        Persisted::PanId(pan_id),
        Persisted::ExtendedPanId(extended),
        Persisted::NwkAddress(Nwk(0)),
        Persisted::IeeeAddress(hw_eui64),
        Persisted::NetworkKey {
            key: network_key,
            seq: 0,
        },
        Persisted::TcLinkKey(ziggurat_driver::zigbee_stack::WELL_KNOWN_LINK_KEY),
        Persisted::TrustCenterAddress(hw_eui64),
        Persisted::Channel(channel),
        Persisted::UpdateId(0),
        Persisted::TxPower(tx_power),
        Persisted::Concentrator(true),
        Persisted::ApsFrameCounter(0),
        Persisted::NwkFrameCounter(0),
    ];
    let params = ControllerNetworkParameters {
        pan_id: config.network.pan_id,
        extended_pan_id: format!(
            "0x{}",
            extended
                .to_be_bytes()
                .iter()
                .map(|byte| format!("{byte:02x}"))
                .collect::<String>()
        ),
        channel,
        nwk_update_id: 0,
    };
    Ok((entries, params))
}

fn network_params_from_entries(entries: &[Persisted]) -> Option<ControllerNetworkParameters> {
    let mut pan_id = None;
    let mut extended = None;
    let mut channel = None;
    let mut update_id = None;
    for entry in entries {
        match entry {
            Persisted::PanId(value) => pan_id = Some(value.0),
            Persisted::ExtendedPanId(value) => extended = Some(*value),
            Persisted::Channel(value) => channel = Some(*value),
            Persisted::UpdateId(value) => update_id = Some(*value),
            _ => {}
        }
    }
    Some(ControllerNetworkParameters {
        pan_id: pan_id?,
        extended_pan_id: format!(
            "0x{}",
            extended?
                .to_be_bytes()
                .iter()
                .map(|byte| format!("{byte:02x}"))
                .collect::<String>()
        ),
        channel: channel?,
        nwk_update_id: update_id.unwrap_or(0),
    })
}

fn is_zdo_response_cluster(cluster_id: u16) -> bool {
    cluster_id & 0x8000 != 0 || cluster_id == ClusterId::END_DEVICE_ANNOUNCE
}

fn waitress_matcher(
    payload: &ZclPayload,
    matcher: &ClusterWaitressMatcher,
) -> bool {
    let Some(header) = payload.header else {
        return false;
    };
    (matcher
        .address
        .as_ref()
        .is_none_or(|address| address == &payload.address))
        && payload.cluster_id == matcher.cluster_id
        && matcher
            .endpoint
            .is_none_or(|endpoint| endpoint == payload.endpoint)
        && matcher
            .transaction_sequence_number
            .is_none_or(|tsn| tsn == header.transaction_sequence_number)
        && (matcher.command_id.is_none_or(|command| {
            command == header.command_identifier
                && matcher.frame_type.is_none_or(|frame_type| {
                    frame_type == header.frame_control.frame_type
                })
        }) || (header.frame_control.frame_type == FrameType::GLOBAL
            && header.command_identifier == 0x0b))
}

fn waitress_timeout(matcher: &ClusterWaitressMatcher, timeout: u64) -> String {
    format!(
        "Timeout after {timeout}ms [address={:?} endpoint={:?} clusterId={} cmdId={:?} tsn={:?}]",
        matcher.address,
        matcher.endpoint,
        matcher.cluster_id,
        matcher.command_id,
        matcher.transaction_sequence_number
    )
}

impl ZigguratRuntimeAdapter {
    pub fn new(config: ZigguratConfig) -> Self {
        let (event_sender, event_receiver) = mpsc::unbounded_channel();
        let shared = Arc::new(Shared {
            events: event_sender,
            waitress: Arc::new(Waitress::new(waitress_matcher, waitress_timeout)),
            zdo_waiters: Mutex::new(HashMap::new()),
            network: Mutex::new(None),
            sleepy: Mutex::new(HashSet::new()),
            coordinator_ieee: Mutex::new(String::new()),
            coordinator_eui: Mutex::new(None),
            stack: Mutex::new(None),
        });
        Self {
            config,
            state: tokio::sync::Mutex::new(None),
            event_receiver: Mutex::new(Some(event_receiver)),
            next_zdo_tsn: AtomicU8::new(1),
            shared,
        }
    }

    async fn open_and_start(&self) -> Result<StartResult, String> {
        let port = tokio_serial::new(&self.config.port, self.config.baud_rate)
            .flow_control(if self.config.rtscts {
                tokio_serial::FlowControl::Hardware
            } else {
                tokio_serial::FlowControl::None
            })
            .open_native_async()
            .map_err(|error| {
                format!(
                    "Failed to open serial port '{}' for Ziggurat adapter: {error}",
                    self.config.port
                )
            })?;
        let (reader, writer) = tokio::io::split(port);
        let phy = Arc::new(SpinelPhy::<TokioRuntime>::new());
        let link_phy = phy.clone();
        let link_events = self.shared.events.clone();
        let link_task = tokio::spawn(async move {
            let error = link_phy
                .run_link(FromTokio::new(reader), FromTokio::new(writer))
                .await;
            logger().debug(
                &format!("Ziggurat RCP link ended: {error}"),
                NS,
            );
            let _ = link_events.send(ControllerAdapterEvent::Disconnected);
        });

        let hw_eui64 = match tokio::time::timeout(Duration::from_secs(15), phy.hw_eui64()).await {
            Ok(Ok(eui)) => eui,
            Ok(Err(error)) => {
                link_task.abort();
                return Err(format!("Ziggurat RCP did not respond: {error}"));
            }
            Err(_) => {
                link_task.abort();
                return Err("Ziggurat RCP did not respond within 15s".to_string());
            }
        };
        let coordinator_ieee = format_eui64(&hw_eui64);

        let existing = load_persisted_file(std::path::Path::new(&self.config.nvram_path));
        let has_network = Persisted::hold_network(&existing);
        let nvram_path = self.config.nvram_path.clone();
        let ziggurat = Arc::new(Ziggurat::new(
            phy.clone(),
            TokioSpawner::default(),
            Application::default,
            move |notifier| FileNvram::new(nvram_path, notifier),
        ));
        let subscription = ziggurat.notifications();
        let run = ziggurat.clone();
        tokio::spawn(async move { run.run().await });

        let params = if has_network {
            network_params_from_entries(&existing)
                .ok_or_else(|| "Ziggurat NVRAM holds an incomplete network".to_string())?
        } else {
            let (entries, params) = network_entries(&self.config, hw_eui64)?;
            for entry in entries {
                ziggurat
                    .write(entry)
                    .await
                    .map_err(|_| "Ziggurat is busy while initializing the network".to_string())?;
            }
            params
        };

        let stack = match ziggurat.start().await {
            Ok(stack) => stack,
            Err(error) => {
                link_task.abort();
                return Err(format!("Ziggurat failed to start the network: {error}"));
            }
        };
        if !existing
            .iter()
            .any(|entry| matches!(entry, Persisted::Concentrator(true)))
        {
            ziggurat.set_concentrator(true).await;
        }
        *self.shared.network.lock().unwrap() = Some(params);
        *self.shared.coordinator_ieee.lock().unwrap() = coordinator_ieee;
        *self.shared.coordinator_eui.lock().unwrap() = Some(hw_eui64);
        *self.shared.stack.lock().unwrap() = Some(stack.clone());

        let notify_shared = self.shared.clone();
        let notify_task = tokio::spawn(async move {
            let mut subscription = subscription;
            loop {
                let notification = subscription.recv().await;
                handle_notification(&notify_shared, notification).await;
            }
        });
        *self.state.lock().await = Some(RunningState {
            ziggurat,
            stack,
            link_task,
            notify_task,
        });
        Ok(if has_network {
            StartResult::Restored
        } else {
            StartResult::Reset
        })
    }

    async fn stack(&self) -> Result<Arc<Stack>, String> {
        self.state
            .lock()
            .await
            .as_ref()
            .map(|state| state.stack.clone())
            .ok_or_else(|| "Ziggurat adapter not started".to_string())
    }

    fn network_parameters(&self) -> Result<ControllerNetworkParameters, String> {
        self.shared
            .network
            .lock()
            .unwrap()
            .clone()
            .ok_or_else(|| "Ziggurat network not initialized".to_string())
    }

    fn is_sleepy(&self, network_address: u16) -> bool {
        self.shared.sleepy.lock().unwrap().contains(&network_address)
    }

    #[allow(clippy::too_many_arguments)]
    async fn send_zcl_frame(
        &self,
        network_address: u16,
        endpoint: u8,
        frame: &Frame,
        timeout: u64,
        disable_response: bool,
        source_endpoint: Option<u8>,
        profile_id: Option<u16>,
    ) -> Result<Option<ZclPayload>, String> {
        let stack = self.stack().await?;
        let command = &frame.command;
        let mut response = None;
        if command.response.is_some() && !disable_response {
            response = Some(
                self.wait_for_internal(
                    Some(network_address),
                    endpoint,
                    Some(frame.header.transaction_sequence_number),
                    frame.cluster.ID as u16,
                    frame.header.frame_control.frame_type,
                    command.response.unwrap(),
                    None,
                    timeout,
                )
                .await,
            );
        } else if !frame.header.frame_control.disable_default_response {
            response = Some(
                self.wait_for_internal(
                    Some(network_address),
                    endpoint,
                    Some(frame.header.transaction_sequence_number),
                    frame.cluster.ID as u16,
                    FrameType::GLOBAL,
                    0x0b,
                    Some(command.ID),
                    timeout,
                )
                .await,
            );
        }
        let sleepy = self.is_sleepy(network_address);
        let data = frame.to_buffer();
        let source_ep = source_endpoint.unwrap_or(1);
        let profile = profile_id.unwrap_or(0x0104);
        let send = stack.send_aps_unicast(
            Nwk(network_address),
            profile,
            frame.cluster.ID as u16,
            source_ep,
            endpoint,
            ApsAck::Request,
            None,
            DEFAULT_RADIUS,
            data,
            None,
            sleepy,
            TxPriority::UserNormal,
            RouteDirective::StackDecides,
        );
        let handle = match send {
            Ok((handle, _)) => handle,
            Err(error) => {
                if let Some((waiter_id, _)) = response.take() {
                    self.shared.waitress.remove(waiter_id).await;
                }
                return Err(format!("Failed to send ZCL frame: {error}"));
            }
        };
        let delivered = tokio::time::timeout(
            Duration::from_millis(timeout.max(1000).saturating_add(1000)),
            handle.delivered(),
        )
        .await;
        match delivered {
            Ok(Ok(())) => {}
            Ok(Err(error)) => {
                if let Some((waiter_id, _)) = response.take() {
                    self.shared.waitress.remove(waiter_id).await;
                }
                return Err(format!("ZCL send failed: {error}"));
            }
            Err(_) => {
                if let Some((waiter_id, _)) = response.take() {
                    self.shared.waitress.remove(waiter_id).await;
                }
                return Err(format!("ZCL send timed out after {timeout}ms"));
            }
        }
        if let Some((_waiter_id, receiver)) = response {
            return match receiver.await {
                Ok(Ok(payload)) => Ok(Some(payload)),
                Ok(Err(error)) => Err(error),
                Err(_) => Err("Waiter dropped".to_string()),
            };
        }
        Ok(None)
    }

    #[allow(clippy::too_many_arguments)]
    async fn wait_for_internal(
        &self,
        network_address: Option<u16>,
        endpoint: u8,
        transaction_sequence_number: Option<u8>,
        cluster_id: u16,
        frame_type: FrameType,
        command_id: u8,
        default_rsp_command_id: Option<u8>,
        timeout: u64,
    ) -> (u64, oneshot::Receiver<Result<ZclPayload, String>>) {
        self.shared
            .waitress
            .wait_for(
                ClusterWaitressMatcher {
                    address: network_address.map(|address| json!(address)),
                    cluster_id,
                    endpoint: Some(endpoint),
                    frame_type: Some(frame_type),
                    command_id: Some(command_id),
                    default_rsp_command_id,
                    transaction_sequence_number,
                },
                timeout,
            )
            .await
    }

    fn next_zdo_tsn(&self) -> u8 {
        self.next_zdo_tsn.fetch_add(1, Ordering::SeqCst)
    }
}

fn coordinator_lqi_table(stack: &Stack, start_index: u8) -> Value {
    let core = stack.state.core.lock();
    let nib = &core.nib;
    let mut entries: Vec<_> = nib.neighbors.entries().collect();
    entries.sort_by_key(|entry| entry.network_address.0);
    let total = entries.len();
    let list: Vec<Value> = entries
        .into_iter()
        .skip(usize::from(start_index))
        .take(usize::from(u8::MAX))
        .map(|entry| {
            let device_type = match entry.device_type {
                NwkDeviceType::Coordinator => 0,
                NwkDeviceType::Router => 1,
                NwkDeviceType::EndDevice => 2,
            };
            let relationship = match entry.relationship {
                Relationship::Parent => 0,
                Relationship::Child => 1,
                Relationship::Sibling => 2,
                _ => 3,
            };
            let depth = if matches!(entry.relationship, Relationship::Parent) {
                nib.depth.saturating_sub(1)
            } else {
                nib.depth.saturating_add(1)
            };
            json!({
                "extendedPanId": nib.extended_pan_id.0.to_vec(),
                "eui64": format_eui64(&entry.extended_address),
                "nwkAddress": entry.network_address.0,
                "deviceType": device_type,
                "rxOnWhenIdle": u8::from(entry.rx_on_when_idle),
                "relationship": relationship,
                "permitJoining": 0,
                "depth": depth,
                "lqi": entry.lqas.median().unwrap_or(0),
            })
        })
        .collect();
    json!([0, {
        "neighborTableEntries": total,
        "startIndex": start_index,
        "entryList": list,
    }])
}

fn coordinator_routing_table(stack: &Stack, start_index: u8) -> Value {
    let core = stack.state.core.lock();
    let mut entries: Vec<_> = core.nib.routing.entries().collect();
    entries.sort_by_key(|entry| entry.destination.0);
    let total = entries.len();
    let list: Vec<Value> = entries
        .into_iter()
        .skip(usize::from(start_index))
        .take(usize::from(u8::MAX))
        .map(|entry| {
            let status = match entry.status {
                RouteStatus::Active => "ACTIVE",
                RouteStatus::DiscoveryUnderway => "DISCOVERY_UNDERWAY",
                RouteStatus::DiscoveryFailed => "DISCOVERY_FAILED",
                RouteStatus::Inactive => "INACTIVE",
            };
            json!({
                "destinationAddress": entry.destination.0,
                "status": status,
                "memoryConstrained": 0,
                "manyToOne": u8::from(entry.many_to_one),
                "routeRecordRequired": u8::from(entry.route_record_required()),
                "nextHopAddress": entry.next_hop_address.0,
            })
        })
        .collect();
    json!([0, {
        "routingTableEntries": total,
        "startIndex": start_index,
        "entryList": list,
    }])
}

const ZDO_NWK_ADDR_REQ: u16 = 0x0000;
const ZDO_IEEE_ADDR_REQ: u16 = 0x0001;
const ZDO_NODE_DESC_REQ: u16 = 0x0002;
const ZDO_POWER_DESC_REQ: u16 = 0x0003;
const ZDO_SIMPLE_DESC_REQ: u16 = 0x0004;
const ZDO_ACTIVE_EP_REQ: u16 = 0x0005;
const ZDO_MATCH_DESC_REQ: u16 = 0x0006;

const ZDO_SUCCESS: u8 = 0x00;
const ZDO_DEVICE_NOT_FOUND: u8 = 0x81;
const ZDO_INVALID_EP: u8 = 0x82;
const ZDO_NOT_ACTIVE: u8 = 0x83;

fn build_zdo_response(
    coordinator_eui: [u8; 8],
    cluster_id: u16,
    data: &[u8],
) -> Option<Vec<u8>> {
    let &tsn = data.first()?;
    let payload = &data[1..];
    // Ziggurat's descriptor builders are only reachable when it serves endpoints, so
    // answer the coordinator queries ourselves. Matches Descriptors::node_descriptor.
    let nwk_of_interest = |payload: &[u8]| -> Option<u16> {
        let bytes: [u8; 2] = payload.get(0..2)?.try_into().ok()?;
        Some(u16::from_le_bytes(bytes))
    };
    let response = match cluster_id {
        ZDO_NODE_DESC_REQ => {
            let nwk = nwk_of_interest(payload)?;
            let mut out = vec![tsn, ZDO_SUCCESS, 0x00, 0x00];
            if nwk == 0 {
                out.extend_from_slice(&[
                    0x00, // coordinator, no complex/user descriptor
                    0x40, // 2.4 GHz frequency band
                    0x8E, // FFD, mains powered, rx on when idle, allocates address
                    0x4B, 0x13, // default manufacturer code 0x134B
                    82,   // maximum buffer size
                    128, 0, // maximum incoming transfer size
                    0x01, 0x2C, // primary trust center, stack compliance revision 22
                    128, 0, // maximum outgoing transfer size
                    0x00, // descriptor capability field
                ]);
            } else {
                out[1] = ZDO_DEVICE_NOT_FOUND;
                out[2..4].copy_from_slice(&nwk.to_le_bytes());
            }
            out
        }
        ZDO_POWER_DESC_REQ => {
            let nwk = nwk_of_interest(payload)?;
            let mut out = vec![tsn, ZDO_SUCCESS, 0x00, 0x00];
            if nwk == 0 {
                out.extend_from_slice(&[0x10, 0xC1]);
            } else {
                out[1] = ZDO_DEVICE_NOT_FOUND;
                out[2..4].copy_from_slice(&nwk.to_le_bytes());
            }
            out
        }
        ZDO_SIMPLE_DESC_REQ => {
            let nwk = nwk_of_interest(payload)?;
            let endpoint = payload.get(2).copied().unwrap_or(0);
            let mut out = vec![tsn, ZDO_SUCCESS, 0x00, 0x00, 0x00];
            if nwk != 0 {
                out[1] = ZDO_DEVICE_NOT_FOUND;
                out[2..4].copy_from_slice(&nwk.to_le_bytes());
            } else if endpoint != 1 {
                out[1] = if (1..=254).contains(&endpoint) {
                    ZDO_NOT_ACTIVE
                } else {
                    ZDO_INVALID_EP
                };
            } else {
                out[4] = 8;
                out.extend_from_slice(&[1, 0x04, 0x01, 0x05, 0x00, 0x00, 0x00, 0x00]);
            }
            out
        }
        ZDO_ACTIVE_EP_REQ => {
            let nwk = nwk_of_interest(payload)?;
            let mut out = vec![tsn, ZDO_SUCCESS, 0x00, 0x00, 0x01, 0x01];
            if nwk != 0 {
                out[1] = ZDO_DEVICE_NOT_FOUND;
                out[2..4].copy_from_slice(&nwk.to_le_bytes());
                out.truncate(5);
                out[4] = 0;
            }
            out
        }
        ZDO_MATCH_DESC_REQ => {
            let nwk = nwk_of_interest(payload)?;
            let profile: [u8; 2] = payload.get(2..4)?.try_into().ok()?;
            let profile = u16::from_le_bytes(profile);
            let num_in = usize::from(*payload.get(4)?);
            let mut at: usize = 5;
            let in_end = at.checked_add(num_in * 2)?;
            let in_clusters = payload.get(at..in_end)?;
            at = in_end;
            let num_out = usize::from(*payload.get(at)?);
            at += 1;
            let out_end = at.checked_add(num_out * 2)?;
            let out_clusters = payload.get(at..out_end)?;
            let matches = nwk == 0
                && matches!(profile, 0x0104 | 0xFFFF)
                && in_clusters.is_empty()
                && out_clusters.is_empty();
            let mut out = vec![
                tsn,
                if nwk == 0 {
                    ZDO_SUCCESS
                } else {
                    ZDO_DEVICE_NOT_FOUND
                },
                0x00,
                0x00,
                0x00,
            ];
            if nwk != 0 {
                out[2..4].copy_from_slice(&nwk.to_le_bytes());
            } else if matches {
                out[4] = 1;
                out.push(1);
            }
            out
        }
        ZDO_NWK_ADDR_REQ => {
            let ieee: [u8; 8] = payload.get(0..8)?.try_into().ok()?;
            let request_type = payload.get(8).copied().unwrap_or(0);
            let start_index = payload.get(9).copied().unwrap_or(0);
            let is_us = ieee == coordinator_eui;
            let mut out = vec![
                tsn,
                if is_us {
                    ZDO_SUCCESS
                } else {
                    ZDO_DEVICE_NOT_FOUND
                },
            ];
            out.extend_from_slice(&if is_us { coordinator_eui } else { ieee });
            out.extend_from_slice(&if is_us {
                [0x00, 0x00]
            } else {
                [0xFF, 0xFF]
            });
            if request_type == 1 {
                out.extend_from_slice(&[start_index, 0]);
            }
            out
        }
        ZDO_IEEE_ADDR_REQ => {
            let nwk = nwk_of_interest(payload)?;
            let request_type = payload.get(2).copied().unwrap_or(0);
            let start_index = payload.get(3).copied().unwrap_or(0);
            let is_us = nwk == 0;
            let mut out = vec![
                tsn,
                if is_us {
                    ZDO_SUCCESS
                } else {
                    ZDO_DEVICE_NOT_FOUND
                },
            ];
            out.extend_from_slice(&if is_us {
                coordinator_eui
            } else {
                [0xFF; 8]
            });
            out.extend_from_slice(&nwk.to_le_bytes());
            if request_type == 1 {
                out.extend_from_slice(&[start_index, 0]);
            }
            out
        }
        _ => return None,
    };
    Some(response)
}

async fn answer_zdo_request(shared: &Shared, source: Nwk, cluster_id: u16, data: &[u8]) {
    let coordinator_eui = shared
        .coordinator_eui
        .lock()
        .unwrap()
        .map(|eui| eui.0)
        .unwrap_or_default();
    let Some(response) = build_zdo_response(coordinator_eui, cluster_id, data) else {
        return;
    };
    let Some(stack) = shared.stack.lock().unwrap().clone() else {
        return;
    };
    let sleepy = shared.sleepy.lock().unwrap().contains(&source.0);
    let send = stack.send_aps_unicast(
        source,
        0x0000,
        cluster_id | 0x8000,
        0,
        0,
        ApsAck::None,
        None,
        DEFAULT_RADIUS,
        response,
        None,
        sleepy,
        TxPriority::UserNormal,
        RouteDirective::StackDecides,
    );
    match send {
        Ok((handle, _)) => {
            tokio::spawn(async move {
                if let Err(error) = handle.handed_off().await {
                    logger().debug(
                        &format!("Ziggurat ZDO response to 0x{:04x} failed: {error}", source.0),
                        NS,
                    );
                }
            });
        }
        Err(error) => logger().debug(
            &format!("Failed to queue ZDO response to 0x{:04x}: {error}", source.0),
            NS,
        ),
    }
}

async fn handle_notification(shared: &Shared, notification: ZigbeeNotification) {
    match notification {
        ZigbeeNotification::ReceivedApsCommand {
            source,
            destination,
            group,
            profile_id,
            cluster_id,
            src_ep,
            dst_ep,
            lqi,
            data,
            ..
        } => {
            if profile_id == 0
                && dst_ep == 0
                && (ZDO_NWK_ADDR_REQ..=ZDO_MATCH_DESC_REQ).contains(&cluster_id)
            {
                answer_zdo_request(shared, source, cluster_id, &data).await;
                return;
            }
            if profile_id == 0 && is_zdo_response_cluster(cluster_id) {
                let Some(&tsn) = data.first() else {
                    return;
                };
                match BuffaloZdo::try_read_response(false, cluster_id, &data[1..]) {
                    Ok(response) => {
                        if let Some(sender) = shared
                            .zdo_waiters
                            .lock()
                            .unwrap()
                            .remove(&(cluster_id, tsn))
                        {
                            let _ = sender.send(Ok(response.clone()));
                        }
                        let _ = shared.events.send(ControllerAdapterEvent::ZdoResponse {
                            cluster_id,
                            response,
                        });
                    }
                    Err(error) => logger().debug(
                        &format!(
                            "Failed to decode ZDO cluster 0x{cluster_id:04x} from 0x{:04x}: {error}",
                            source.0
                        ),
                        NS,
                    ),
                }
                return;
            }
            let header = Header::from_buffer(&data);
            let payload = ZclPayload {
                cluster_id,
                data,
                header: header.clone(),
                address: json!(source.0),
                endpoint: src_ep,
                linkquality: lqi,
                group_id: group.unwrap_or(0),
                was_broadcast: destination.0 >= 0xfff8 || group.is_some(),
                destination_endpoint: dst_ep,
            };
            if header.is_some() {
                shared.waitress.resolve(&payload).await;
            }
            let _ = shared
                .events
                .send(ControllerAdapterEvent::ZclPayload(payload));
        }
        ZigbeeNotification::DeviceJoined {
            nwk,
            ieee,
            parent,
            device_type,
            rx_on_when_idle,
        } => {
            logger().info(
                &format!(
                    "Ziggurat join: ieee={} nwk=0x{:04x} parent=0x{:04x} type={device_type:?} rx_on_when_idle={rx_on_when_idle}",
                    format_eui64(&ieee),
                    nwk.0,
                    parent.0
                ),
                NS,
            );
            if rx_on_when_idle {
                shared.sleepy.lock().unwrap().remove(&nwk.0);
            } else {
                shared.sleepy.lock().unwrap().insert(nwk.0);
            }
            let _ = shared.events.send(ControllerAdapterEvent::DeviceJoined(
                DeviceJoinedPayload {
                    network_address: nwk.0,
                    ieee_addr: format_eui64(&ieee),
                },
            ));
        }
        ZigbeeNotification::DeviceLeft {
            nwk,
            ieee,
            reason,
        } => {
            logger().info(
                &format!(
                    "Ziggurat left: ieee={} nwk=0x{:04x} reason={reason:?}",
                    ieee.as_ref().map(format_eui64).unwrap_or_default(),
                    nwk.0
                ),
                NS,
            );
            shared.sleepy.lock().unwrap().remove(&nwk.0);
            if matches!(reason, DeviceLeaveReason::Announced { rejoin: true }) {
                return;
            }
            let _ = shared.events.send(ControllerAdapterEvent::DeviceLeave(
                DeviceLeavePayload {
                    network_address: Some(nwk.0),
                    ieee_addr: ieee.as_ref().map(format_eui64),
                },
            ));
        }
        ZigbeeNotification::ChannelChanged { channel } => {
            if let Some(params) = shared.network.lock().unwrap().as_mut() {
                params.channel = channel;
            }
        }
        ZigbeeNotification::UpdateIdChanged { update_id } => {
            if let Some(params) = shared.network.lock().unwrap().as_mut() {
                params.nwk_update_id = update_id;
            }
        }
        ZigbeeNotification::PanIdChanged { pan_id } => {
            if let Some(params) = shared.network.lock().unwrap().as_mut() {
                params.pan_id = pan_id.0;
            }
        }
        _ => {}
    }
}

impl ControllerAdapter for ZigguratRuntimeAdapter {
    fn has_zdo_message_overhead(&self) -> bool {
        false
    }

    fn send_zdo(
        &self,
        _ieee_address: &str,
        network_address: u16,
        cluster_id: u16,
        payload: &[u8],
        disable_response: bool,
    ) -> ControllerFuture<'_, Value> {
        let payload = payload.to_vec();
        Box::pin(async move {
            if network_address == 0x0000 {
                // Ziggurat ignores looped-back frames, so answer coordinator self-ZDO here.
                return match cluster_id {
                    ClusterId::ACTIVE_ENDPOINTS_REQUEST => Ok(json!([
                        0,
                        {"nwkAddress": 0, "endpointList": [1]}
                    ])),
                    ClusterId::SIMPLE_DESCRIPTOR_REQUEST => {
                        let endpoint = payload.get(2).copied().unwrap_or(1);
                        if endpoint == 1 {
                            Ok(json!([0, {
                                "nwkAddress": 0,
                                "length": 8,
                                "endpoint": 1,
                                "profileId": 0x0104,
                                "deviceId": 0x0005,
                                "deviceVersion": 0,
                                "inClusterList": [],
                                "outClusterList": []
                            }]))
                        } else {
                            Ok(json!([0x89, null]))
                        }
                    }
                    ClusterId::LQI_TABLE_REQUEST => {
                        let stack = self.stack().await?;
                        let start_index = payload.first().copied().unwrap_or(0);
                        Ok(coordinator_lqi_table(&stack, start_index))
                    }
                    ClusterId::ROUTING_TABLE_REQUEST => {
                        let stack = self.stack().await?;
                        let start_index = payload.first().copied().unwrap_or(0);
                        Ok(coordinator_routing_table(&stack, start_index))
                    }
                    _ => Err(format!(
                        "ZDO request 0x{cluster_id:04x} to coordinator itself is not supported"
                    )),
                };
            }
            let stack = self.stack().await?;
            let tsn = self.next_zdo_tsn();
            let mut frame = Vec::with_capacity(payload.len() + 1);
            frame.push(tsn);
            frame.extend_from_slice(&payload);
            let response_cluster = get_response_cluster_id(cluster_id);
            let receiver = if !disable_response && response_cluster.is_some() {
                let (sender, receiver) = oneshot::channel();
                self.shared
                    .zdo_waiters
                    .lock()
                    .unwrap()
                    .insert((response_cluster.unwrap(), tsn), sender);
                Some(receiver)
            } else {
                None
            };
            let send = stack.send_aps_unicast(
                Nwk(network_address),
                0x0000,
                cluster_id,
                0,
                0,
                ApsAck::None,
                None,
                DEFAULT_RADIUS,
                frame,
                None,
                false,
                TxPriority::UserNormal,
                RouteDirective::StackDecides,
            );
            let handle = match send {
                Ok((handle, _)) => handle,
                Err(error) => {
                    if let Some(cluster) = response_cluster {
                        self.shared.zdo_waiters.lock().unwrap().remove(&(cluster, tsn));
                    }
                    return Err(format!("Failed to send ZDO request: {error}"));
                }
            };
            if let Err(error) = handle.handed_off().await {
                if let Some(cluster) = response_cluster {
                    self.shared.zdo_waiters.lock().unwrap().remove(&(cluster, tsn));
                }
                return Err(format!("ZDO send failed: {error}"));
            }
            let Some(receiver) = receiver else {
                return Ok(Value::Null);
            };
            match tokio::time::timeout(Duration::from_millis(ZDO_TIMEOUT_MS), receiver).await {
                Ok(Ok(result)) => result,
                Ok(Err(_)) => Err("Waiter dropped".to_string()),
                Err(_) => {
                    if let Some(cluster) = response_cluster {
                        self.shared.zdo_waiters.lock().unwrap().remove(&(cluster, tsn));
                    }
                    Err(format!(
                        "Timeout after {ZDO_TIMEOUT_MS}ms [clusterId={cluster_id}]"
                    ))
                }
            }
        })
    }

    fn send_zcl_frame_to_endpoint(
        &self,
        _ieee_address: &str,
        network_address: u16,
        endpoint: u8,
        frame: &Frame,
        timeout: u64,
        disable_response: bool,
        _disable_recovery: bool,
        source_endpoint: Option<u8>,
        profile_id: Option<u16>,
    ) -> ControllerFuture<'_, Option<ZclPayload>> {
        let frame = frame.clone();
        Box::pin(async move {
            self.send_zcl_frame(
                network_address,
                endpoint,
                &frame,
                timeout,
                disable_response,
                source_endpoint,
                profile_id,
            )
            .await
        })
    }

    fn send_zcl_frame_to_group(
        &self,
        group_id: u16,
        frame: &Frame,
        source_endpoint: Option<u8>,
        profile_id: Option<u16>,
    ) -> ControllerFuture<'_, ()> {
        let frame = frame.clone();
        Box::pin(async move {
            let stack = self.stack().await?;
            let handle = stack
                .send_aps_groupcast(
                    group_id,
                    profile_id.unwrap_or(0x0104),
                    frame.cluster.ID as u16,
                    source_endpoint.unwrap_or(1),
                    DEFAULT_RADIUS,
                    frame.to_buffer(),
                    TxPriority::UserNormal,
                )
                .map_err(|error| format!("Failed to send ZCL groupcast: {error}"))?;
            handle
                .handed_off()
                .await
                .map_err(|error| format!("ZCL groupcast failed: {error}"))
        })
    }

    fn send_zcl_frame_to_all(
        &self,
        endpoint: u8,
        frame: &Frame,
        source_endpoint: u8,
        destination: u16,
        profile_id: Option<u16>,
    ) -> ControllerFuture<'_, ()> {
        let frame = frame.clone();
        Box::pin(async move {
            let stack = self.stack().await?;
            let handle = stack
                .send_aps_broadcast(
                    Nwk(destination),
                    profile_id.unwrap_or(0x0104),
                    frame.cluster.ID as u16,
                    source_endpoint,
                    endpoint,
                    DEFAULT_RADIUS,
                    frame.to_buffer(),
                    TxPriority::UserNormal,
                )
                .map_err(|error| format!("Failed to send ZCL broadcast: {error}"))?;
            handle
                .handed_off()
                .await
                .map_err(|error| format!("ZCL broadcast failed: {error}"))
        })
    }

    fn wait_for_zcl(
        &self,
        network_address: u16,
        endpoint: u8,
        cluster_id: u16,
        command_id: u8,
        default_rsp_command_id: Option<u8>,
        timeout: u64,
    ) -> ControllerFuture<
        '_,
        (
            u64,
            oneshot::Receiver<Result<ZclPayload, String>>,
        ),
    > {
        Box::pin(async move {
            Ok(self
                .wait_for_internal(
                    Some(network_address),
                    endpoint,
                    None,
                    cluster_id,
                    FrameType::SPECIFIC,
                    command_id,
                    default_rsp_command_id,
                    timeout,
                )
                .await)
        })
    }

    fn cancel_wait(
        &self,
        waiter_id: u64,
    ) -> ControllerFuture<'_, ()> {
        Box::pin(async move {
            self.shared.waitress.remove(waiter_id).await;
            Ok(())
        })
    }
}

impl GreenPowerAdapter for ZigguratRuntimeAdapter {
    fn get_coordinator_ieee(
        &self,
    ) -> ControllerFuture<'_, String> {
        Box::pin(async move {
            let ieee = self.shared.coordinator_ieee.lock().unwrap().clone();
            if ieee.is_empty() {
                return Err("Ziggurat adapter not started".to_string());
            }
            Ok(ieee)
        })
    }

    fn get_network_parameters(
        &self,
    ) -> ControllerFuture<'_, GreenPowerNetworkParameters> {
        Box::pin(async move {
            let channel = self.network_parameters()?.channel;
            Ok(GreenPowerNetworkParameters { channel })
        })
    }

    fn send_zcl_frame_to_all(
        &self,
        endpoint: u8,
        frame: &Frame,
        source_endpoint: u8,
        destination: u16,
        profile_id: Option<u16>,
    ) -> ControllerFuture<'_, ()> {
        <Self as ControllerAdapter>::send_zcl_frame_to_all(
            self,
            endpoint,
            frame,
            source_endpoint,
            destination,
            profile_id,
        )
    }

    fn send_zcl_frame_to_endpoint(
        &self,
        ieee_address: &str,
        network_address: u16,
        endpoint: u8,
        frame: &Frame,
        timeout: u64,
        disable_response: bool,
        disable_recovery: bool,
        source_endpoint: Option<u8>,
        profile_id: Option<u16>,
    ) -> ControllerFuture<'_, Option<ZclPayload>> {
        <Self as ControllerAdapter>::send_zcl_frame_to_endpoint(
            self,
            ieee_address,
            network_address,
            endpoint,
            frame,
            timeout,
            disable_response,
            disable_recovery,
            source_endpoint,
            profile_id,
        )
    }
}

impl TouchlinkAdapter for ZigguratRuntimeAdapter {
    fn set_channel_inter_pan(
        &self,
        _channel: u8,
    ) -> ControllerFuture<'_, ()> {
        Box::pin(async move {
            Err("Touchlink is not supported by the Ziggurat adapter".to_string())
        })
    }

    fn restore_channel_inter_pan(
        &self,
    ) -> ControllerFuture<'_, ()> {
        Box::pin(async move {
            Err("Touchlink is not supported by the Ziggurat adapter".to_string())
        })
    }

    fn send_zcl_frame_inter_pan_broadcast(
        &self,
        _frame: &Frame,
        _timeout: u64,
        _disable_response: bool,
    ) -> ControllerFuture<'_, Option<ZclPayload>> {
        Box::pin(async move {
            Err("Touchlink is not supported by the Ziggurat adapter".to_string())
        })
    }

    fn send_zcl_frame_inter_pan_to_ieee_addr(
        &self,
        _frame: &Frame,
        _ieee_address: &str,
    ) -> ControllerFuture<'_, ()> {
        Box::pin(async move {
            Err("Touchlink is not supported by the Ziggurat adapter".to_string())
        })
    }
}

impl ControllerRuntimeAdapter for ZigguratRuntimeAdapter {
    fn start(&self) -> ControllerFuture<'_, StartResult> {
        Box::pin(async move {
            if self.state.lock().await.is_some() {
                return Ok(StartResult::Resumed);
            }
            self.open_and_start().await
        })
    }

    fn stop(&self) -> ControllerFuture<'_, ()> {
        Box::pin(async move {
            let state = self.state.lock().await.take();
            self.shared.stack.lock().unwrap().take();
            if let Some(state) = state {
                let _ = state.ziggurat.shutdown().await;
                state.notify_task.abort();
                state.link_task.abort();
            }
            Ok(())
        })
    }

    fn subscribe(&self) -> mpsc::UnboundedReceiver<ControllerAdapterEvent> {
        self.event_receiver
            .lock()
            .unwrap()
            .take()
            .expect("ZigguratRuntimeAdapter subscribed twice")
    }

    fn permit_join(&self, time: u8, network_address: Option<u16>) -> ControllerFuture<'_, ()> {
        Box::pin(async move {
            let stack = self.stack().await?;
            if let Some(address) = network_address {
                stack.permit_joins(u64::from(time), true);
                let payload = BuffaloZdo::build_request(
                    false,
                    ClusterId::PERMIT_JOINING_REQUEST,
                    &[json!(time), json!(1), json!([])],
                );
                let response = <Self as ControllerAdapter>::send_zdo(
                    self,
                    crate::zspec::consts::BLANK_EUI64,
                    address,
                    ClusterId::PERMIT_JOINING_REQUEST,
                    &payload,
                    false,
                )
                .await?;
                let status = response.get(0).and_then(Value::as_u64).unwrap_or(1);
                if status != 0 {
                    return Err(format!("ZDO status error: {status}"));
                }
            } else {
                let handle = stack
                    .open_network(time)
                    .map_err(|error| format!("Failed to permit joins: {error}"))?;
                handle
                    .handed_off()
                    .await
                    .map_err(|error| format!("Failed to permit joins: {error}"))?;
            }
            Ok(())
        })
    }

    fn get_network_parameters_full(&self) -> ControllerFuture<'_, ControllerNetworkParameters> {
        Box::pin(async move { self.network_parameters() })
    }

    fn get_coordinator_version(&self) -> ControllerFuture<'_, ControllerCoordinatorVersion> {
        Box::pin(async move {
            Ok(ControllerCoordinatorVersion {
                r#type: "ziggurat".to_string(),
                meta: json!({"version": "Ziggurat (OpenThread RCP)", "transport": "spinel"}),
            })
        })
    }

    fn supports_backup(&self) -> ControllerFuture<'_, bool> {
        Box::pin(async move { Ok(false) })
    }

    fn backup(&self, _ieee_addresses: &[String]) -> ControllerFuture<'_, Backup> {
        Box::pin(async move {
            Err("Coordinator backup is not supported by the Ziggurat adapter".to_string())
        })
    }

    fn reset(&self, _kind: &str) -> ControllerFuture<'_, ()> {
        Box::pin(async move {
            Err("Adapter reset is not supported by the Ziggurat adapter".to_string())
        })
    }

    fn add_install_code(
        &self,
        _ieee_address: &str,
        _key: &[u8],
        _hashed: bool,
    ) -> ControllerFuture<'_, ()> {
        Box::pin(async move {
            Err("Install codes are not supported by the Ziggurat adapter".to_string())
        })
    }

    fn manufacturer_id(&self) -> Option<u16> {
        Some(0x0000)
    }
}

#[cfg(test)]
mod tests {
    use super::*;

    const EUI: [u8; 8] = [0xB8, 0xB0, 0x71, 0xFE, 0xFF, 0xE0, 0x88, 0x98];

    #[test]
    fn answers_coordinator_descriptor_requests() {
        assert_eq!(
            build_zdo_response(EUI, ZDO_NODE_DESC_REQ, &[7, 0, 0]).unwrap(),
            vec![
                7, 0, 0, 0, 0, 0x40, 0x8E, 0x4B, 0x13, 82, 128, 0, 0x01, 0x2C, 128, 0, 0
            ]
        );
        assert_eq!(
            build_zdo_response(EUI, ZDO_NODE_DESC_REQ, &[7, 0x34, 0x12]).unwrap(),
            vec![7, ZDO_DEVICE_NOT_FOUND, 0x34, 0x12]
        );
        assert_eq!(
            build_zdo_response(EUI, ZDO_SIMPLE_DESC_REQ, &[8, 0, 0, 1]).unwrap(),
            vec![8, 0, 0, 0, 8, 1, 0x04, 0x01, 5, 0, 0, 0, 0]
        );
        assert_eq!(
            build_zdo_response(EUI, ZDO_ACTIVE_EP_REQ, &[9, 0, 0]).unwrap(),
            vec![9, 0, 0, 0, 1, 1]
        );
        // Sonoff's Match_Desc for cluster 0xFC57 must not match the empty coordinator
        assert_eq!(
            build_zdo_response(EUI, ZDO_MATCH_DESC_REQ, &[2, 0, 0, 0x04, 0x01, 0, 1, 0x57, 0xFC])
                .unwrap(),
            vec![2, 0, 0, 0, 0]
        );
        assert_eq!(
            build_zdo_response(EUI, ZDO_IEEE_ADDR_REQ, &[3, 0, 0, 0, 0]).unwrap(),
            vec![3, 0, 0xB8, 0xB0, 0x71, 0xFE, 0xFF, 0xE0, 0x88, 0x98, 0, 0]
        );
    }
}

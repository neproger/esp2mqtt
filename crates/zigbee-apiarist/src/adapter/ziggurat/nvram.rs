// Durable NVRAM for the Ziggurat stack: a JSON file holding the `Persisted` entries.

use std::fs;
use std::io::Write;
use std::path::{Path, PathBuf};
use std::time::Duration;

use serde_json::{json, Value};
use ziggurat_driver::zigbee_stack::NwkDeviceType;
use ziggurat_driver::zigbee_stack::{
    Nvram, Persisted, PersistedKey, TclkFlavor, TclkSeed, ZigbeeNotification,
};
use ziggurat_driver::ziggurat::Notifier;
use ziggurat_driver::ziggurat_ieee_802154::types::{Eui64, Key, Nwk, PanId};

fn hex_encode(bytes: &[u8]) -> String {
    bytes.iter().map(|byte| format!("{byte:02x}")).collect()
}

fn hex_decode(text: &str, expected: usize) -> Option<Vec<u8>> {
    if text.len() != expected * 2 {
        return None;
    }
    (0..expected)
        .map(|index| u8::from_str_radix(&text[index * 2..index * 2 + 2], 16).ok())
        .collect()
}

fn eui_to_value(eui: &Eui64) -> Value {
    json!(hex_encode(&eui.0))
}

fn eui_from_value(value: &Value) -> Option<Eui64> {
    let bytes = hex_decode(value.as_str()?, 8)?;
    let mut array = [0u8; 8];
    array.copy_from_slice(&bytes);
    Some(Eui64(array))
}

fn key_to_value(key: &Key) -> Value {
    json!(hex_encode(&key.0))
}

fn key_from_value(value: &Value) -> Option<Key> {
    let bytes = hex_decode(value.as_str()?, 16)?;
    let mut array = [0u8; 16];
    array.copy_from_slice(&bytes);
    Some(Key(array))
}

fn u16_value(value: &Value, path: &[&str]) -> Option<u16> {
    let mut current = value;
    for segment in path {
        current = current.get(*segment)?;
    }
    current.as_u64().map(|number| number as u16)
}

fn u32_value(value: &Value, path: &[&str]) -> Option<u32> {
    let mut current = value;
    for segment in path {
        current = current.get(*segment)?;
    }
    current.as_u64().map(|number| number as u32)
}

fn u8_value(value: &Value, path: &[&str]) -> Option<u8> {
    u32_value(value, path).map(|number| number as u8)
}

fn device_type_to_value(device_type: NwkDeviceType) -> Value {
    json!(match device_type {
        NwkDeviceType::Coordinator => "coordinator",
        NwkDeviceType::Router => "router",
        NwkDeviceType::EndDevice => "end_device",
    })
}

fn device_type_from_value(value: &Value) -> Option<NwkDeviceType> {
    match value.as_str()? {
        "coordinator" => Some(NwkDeviceType::Coordinator),
        "router" => Some(NwkDeviceType::Router),
        "end_device" => Some(NwkDeviceType::EndDevice),
        _ => None,
    }
}

fn persisted_to_value(persisted: &Persisted) -> Value {
    match persisted {
        Persisted::DeviceType(device_type) => json!({
            "type": "DeviceType", "value": device_type_to_value(*device_type)
        }),
        Persisted::Depth(depth) => json!({"type": "Depth", "value": depth}),
        Persisted::PanId(pan_id) => json!({"type": "PanId", "value": pan_id.0}),
        Persisted::ExtendedPanId(eui) => {
            json!({"type": "ExtendedPanId", "value": eui_to_value(eui)})
        }
        Persisted::NwkAddress(nwk) => json!({"type": "NwkAddress", "value": nwk.0}),
        Persisted::IeeeAddress(eui) => {
            json!({"type": "IeeeAddress", "value": eui_to_value(eui)})
        }
        Persisted::NetworkKey { key, seq } => json!({
            "type": "NetworkKey", "key": key_to_value(key), "seq": seq
        }),
        Persisted::TcLinkKey(key) => json!({"type": "TcLinkKey", "value": key_to_value(key)}),
        Persisted::TclkSeed(seed) => json!({
            "type": "TclkSeed",
            "seed": key_to_value(&seed.seed),
            "flavor": match seed.flavor {
                TclkFlavor::ZStack => "zstack",
                TclkFlavor::Ezsp => "ezsp",
            }
        }),
        Persisted::TrustCenterAddress(eui) => {
            json!({"type": "TrustCenterAddress", "value": eui_to_value(eui)})
        }
        Persisted::Channel(channel) => json!({"type": "Channel", "value": channel}),
        Persisted::UpdateId(update_id) => json!({"type": "UpdateId", "value": update_id}),
        Persisted::TxPower(power) => json!({"type": "TxPower", "value": power}),
        Persisted::Concentrator(enabled) => {
            json!({"type": "Concentrator", "value": enabled})
        }
        Persisted::NetworkManager(nwk) => json!({"type": "NetworkManager", "value": nwk.0}),
        Persisted::ChannelMask(mask) => json!({"type": "ChannelMask", "value": mask}),
        Persisted::NwkFrameCounter(counter) => {
            json!({"type": "NwkFrameCounter", "value": counter})
        }
        Persisted::ApsFrameCounter(counter) => {
            json!({"type": "ApsFrameCounter", "value": counter})
        }
        Persisted::LinkKey {
            ieee,
            key,
            rx_counter,
        } => json!({
            "type": "LinkKey", "ieee": eui_to_value(ieee), "key": key_to_value(key),
            "rx_counter": rx_counter
        }),
        Persisted::Child {
            ieee,
            nwk,
            device_type,
            rx_on_when_idle,
            timeout,
        } => json!({
            "type": "Child", "ieee": eui_to_value(ieee), "nwk": nwk.0,
            "device_type": device_type_to_value(*device_type),
            "rx_on_when_idle": rx_on_when_idle,
            "timeout_ms": timeout.map(|duration| duration.as_millis() as u64)
        }),
        Persisted::Neighbor {
            ieee,
            nwk,
            device_type,
            rx_on_when_idle,
            lqas,
            outgoing_cost,
        } => json!({
            "type": "Neighbor", "ieee": eui_to_value(ieee), "nwk": nwk.0,
            "device_type": device_type_to_value(*device_type),
            "rx_on_when_idle": rx_on_when_idle,
            "lqas": lqas,
            "outgoing_cost": outgoing_cost
        }),
        Persisted::Address { ieee, nwk } => {
            json!({"type": "Address", "ieee": eui_to_value(ieee), "nwk": nwk.0})
        }
        Persisted::Route {
            destination,
            next_hop,
            path_cost,
        } => json!({
            "type": "Route", "destination": destination.0, "next_hop": next_hop.0,
            "path_cost": path_cost
        }),
        Persisted::SourceRoute { destination, relays } => json!({
            "type": "SourceRoute", "destination": destination.0,
            "relays": relays.iter().map(|nwk| nwk.0).collect::<Vec<_>>()
        }),
    }
}

fn persisted_from_value(value: &Value) -> Option<Persisted> {
    let kind = value.get("type")?.as_str()?;
    let field = value.get("value");
    Some(match kind {
        "DeviceType" => Persisted::DeviceType(device_type_from_value(field?)?),
        "Depth" => Persisted::Depth(field?.as_u64()? as u8),
        "PanId" => Persisted::PanId(PanId(field?.as_u64()? as u16)),
        "ExtendedPanId" => Persisted::ExtendedPanId(eui_from_value(field?)?),
        "NwkAddress" => Persisted::NwkAddress(Nwk(field?.as_u64()? as u16)),
        "IeeeAddress" => Persisted::IeeeAddress(eui_from_value(field?)?),
        "NetworkKey" => Persisted::NetworkKey {
            key: key_from_value(value.get("key")?)?,
            seq: value.get("seq")?.as_u64()? as u8,
        },
        "TcLinkKey" => Persisted::TcLinkKey(key_from_value(field?)?),
        "TclkSeed" => Persisted::TclkSeed(TclkSeed {
            seed: key_from_value(value.get("seed")?)?,
            flavor: match value.get("flavor")?.as_str()? {
                "zstack" => TclkFlavor::ZStack,
                "ezsp" => TclkFlavor::Ezsp,
                _ => return None,
            },
        }),
        "TrustCenterAddress" => Persisted::TrustCenterAddress(eui_from_value(field?)?),
        "Channel" => Persisted::Channel(field?.as_u64()? as u8),
        "UpdateId" => Persisted::UpdateId(field?.as_u64()? as u8),
        "TxPower" => Persisted::TxPower(field?.as_i64()? as i8),
        "Concentrator" => Persisted::Concentrator(field?.as_bool()?),
        "NetworkManager" => Persisted::NetworkManager(Nwk(field?.as_u64()? as u16)),
        "ChannelMask" => Persisted::ChannelMask(field?.as_u64()? as u32),
        "NwkFrameCounter" => Persisted::NwkFrameCounter(field?.as_u64()? as u32),
        "ApsFrameCounter" => Persisted::ApsFrameCounter(field?.as_u64()? as u32),
        "LinkKey" => Persisted::LinkKey {
            ieee: eui_from_value(value.get("ieee")?)?,
            key: key_from_value(value.get("key")?)?,
            rx_counter: value.get("rx_counter")?.as_u64()? as u32,
        },
        "Child" => Persisted::Child {
            ieee: eui_from_value(value.get("ieee")?)?,
            nwk: Nwk(u16_value(value, &["nwk"])?),
            device_type: device_type_from_value(value.get("device_type")?)?,
            rx_on_when_idle: value.get("rx_on_when_idle")?.as_bool()?,
            timeout: value
                .get("timeout_ms")
                .and_then(Value::as_u64)
                .map(Duration::from_millis),
        },
        "Neighbor" => Persisted::Neighbor {
            ieee: eui_from_value(value.get("ieee")?)?,
            nwk: Nwk(u16_value(value, &["nwk"])?),
            device_type: device_type_from_value(value.get("device_type")?)?,
            rx_on_when_idle: value.get("rx_on_when_idle")?.as_bool()?,
            lqas: value
                .get("lqas")?
                .as_array()?
                .iter()
                .filter_map(Value::as_u64)
                .map(|lqi| lqi as u8)
                .collect(),
            outgoing_cost: u8_value(value, &["outgoing_cost"])?,
        },
        "Address" => Persisted::Address {
            ieee: eui_from_value(value.get("ieee")?)?,
            nwk: Nwk(u16_value(value, &["nwk"])?),
        },
        "Route" => Persisted::Route {
            destination: Nwk(u16_value(value, &["destination"])?),
            next_hop: Nwk(u16_value(value, &["next_hop"])?),
            path_cost: u8_value(value, &["path_cost"])?,
        },
        "SourceRoute" => Persisted::SourceRoute {
            destination: Nwk(u16_value(value, &["destination"])?),
            relays: value
                .get("relays")?
                .as_array()?
                .iter()
                .filter_map(Value::as_u64)
                .map(|nwk| Nwk(nwk as u16))
                .collect(),
        },
        _ => return None,
    })
}

pub fn load_persisted_file(path: &Path) -> Vec<Persisted> {
    let Ok(text) = fs::read_to_string(path) else {
        return Vec::new();
    };
    let Ok(Value::Array(items)) = serde_json::from_str::<Value>(&text) else {
        return Vec::new();
    };
    items
        .iter()
        .filter_map(persisted_from_value)
        .collect::<Vec<_>>()
}

/// File-backed `Nvram`. `commit`/`write`/`erase` flush atomically before returning.
pub struct FileNvram {
    path: PathBuf,
    entries: Vec<Persisted>,
    notifier: Notifier,
}

impl FileNvram {
    pub fn new(path: impl Into<PathBuf>, notifier: Notifier) -> Self {
        let path = path.into();
        let entries = load_persisted_file(&path);
        Self {
            path,
            entries,
            notifier,
        }
    }

    fn persist(&mut self, persisted: Persisted) {
        self.entries.retain(|entry| entry.key() != persisted.key());
        self.entries.push(persisted);
        self.flush();
    }

    fn flush(&self) {
        let Some(parent) = self.path.parent() else {
            return;
        };
        if let Err(error) = fs::create_dir_all(parent) {
            crate::utils::logger::logger().error(
                &format!("Failed to create NVRAM directory '{}': {error}", parent.display()),
                "zh:ziggurat",
            );
            return;
        }
        let values: Vec<Value> = self.entries.iter().map(persisted_to_value).collect();
        let Ok(text) = serde_json::to_vec_pretty(&values) else {
            return;
        };
        let tmp = self.path.with_extension("json.tmp");
        let write = || -> std::io::Result<()> {
            let mut file = fs::File::create(&tmp)?;
            file.write_all(&text)?;
            file.sync_all()?;
            drop(file);
            fs::rename(&tmp, &self.path)?;
            #[cfg(unix)]
            if let Ok(directory) = fs::File::open(parent) {
                let _ = directory.sync_all();
            }
            Ok(())
        };
        if let Err(error) = write() {
            crate::utils::logger::logger().error(
                &format!("Failed to persist NVRAM '{}': {error}", self.path.display()),
                "zh:ziggurat",
            );
        }
    }
}

impl Nvram for FileNvram {
    async fn commit(&mut self, persisted: Persisted) {
        let notification = commit_notification(&persisted);
        self.persist(persisted);
        if let Some(notification) = notification {
            self.notifier.notify(notification);
        }
    }

    async fn write(&mut self, persisted: Persisted) {
        let notification = write_notification(&persisted);
        self.persist(persisted);
        if let Some(notification) = notification {
            self.notifier.notify(notification);
        }
    }

    async fn load(&mut self) -> Vec<Persisted> {
        self.entries.clone()
    }

    async fn erase(&mut self, key: PersistedKey) {
        self.entries.retain(|entry| entry.key() != key);
        self.flush();
        if let Some(notification) = erase_notification(key) {
            self.notifier.notify(notification);
        }
    }

    async fn erase_network(&mut self) {
        self.entries
            .retain(|entry| entry.key() == PersistedKey::NwkFrameCounter);
        self.flush();
    }

    async fn erase_all(&mut self) {
        self.entries.clear();
        self.flush();
    }
}

fn commit_notification(persisted: &Persisted) -> Option<ZigbeeNotification> {
    match persisted {
        Persisted::Channel(channel) => Some(ZigbeeNotification::ChannelChanged {
            channel: *channel,
        }),
        Persisted::UpdateId(update_id) => Some(ZigbeeNotification::UpdateIdChanged {
            update_id: *update_id,
        }),
        Persisted::NwkFrameCounter(frame_counter) => {
            Some(ZigbeeNotification::FrameCounterUpdate {
                frame_counter: *frame_counter,
            })
        }
        Persisted::ApsFrameCounter(frame_counter) => {
            Some(ZigbeeNotification::ApsFrameCounterUpdate {
                frame_counter: *frame_counter,
            })
        }
        Persisted::LinkKey { ieee, key, .. } => Some(ZigbeeNotification::LinkKeyUpdate {
            ieee: *ieee,
            key: key.clone(),
        }),
        Persisted::NetworkManager(manager) => Some(ZigbeeNotification::NetworkManagerChanged {
            manager: *manager,
        }),
        Persisted::ChannelMask(channel_mask) => Some(ZigbeeNotification::ChannelMaskChanged {
            channel_mask: *channel_mask,
        }),
        Persisted::NwkAddress(nwk_address) => Some(ZigbeeNotification::NwkAddressChanged {
            nwk_address: *nwk_address,
        }),
        Persisted::PanId(pan_id) => Some(ZigbeeNotification::PanIdChanged { pan_id: *pan_id }),
        Persisted::NetworkKey { key, seq } => Some(ZigbeeNotification::NetworkKeyChanged {
            key: key.clone(),
            seq: *seq,
        }),
        Persisted::Depth(depth) => Some(ZigbeeNotification::DepthChanged { depth: *depth }),
        Persisted::DeviceType(_)
        | Persisted::ExtendedPanId(_)
        | Persisted::IeeeAddress(_)
        | Persisted::TcLinkKey(_)
        | Persisted::TclkSeed(_)
        | Persisted::TrustCenterAddress(_)
        | Persisted::TxPower(_)
        | Persisted::Concentrator(_)
        | Persisted::Child { .. }
        | Persisted::Neighbor { .. }
        | Persisted::Address { .. }
        | Persisted::Route { .. }
        | Persisted::SourceRoute { .. } => None,
    }
}

fn write_notification(persisted: &Persisted) -> Option<ZigbeeNotification> {
    match persisted {
        Persisted::SourceRoute {
            destination,
            relays,
        } => Some(ZigbeeNotification::RouteRecord {
            destination: *destination,
            relays: relays.clone(),
        }),
        Persisted::Child {
            ieee,
            nwk,
            device_type,
            rx_on_when_idle,
            timeout,
        } => Some(ZigbeeNotification::ChildChanged {
            ieee: *ieee,
            nwk: *nwk,
            device_type: *device_type,
            rx_on_when_idle: *rx_on_when_idle,
            timeout: *timeout,
        }),
        _ => None,
    }
}

fn erase_notification(key: PersistedKey) -> Option<ZigbeeNotification> {
    match key {
        PersistedKey::LinkKey(ieee) => Some(ZigbeeNotification::LinkKeyRemoved { ieee }),
        PersistedKey::SourceRoute(destination) => {
            Some(ZigbeeNotification::RouteRecordRemoved { destination })
        }
        PersistedKey::Child(ieee) => Some(ZigbeeNotification::ChildRemoved { ieee }),
        _ => None,
    }
}

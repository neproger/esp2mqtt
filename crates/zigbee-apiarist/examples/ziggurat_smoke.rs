use std::path::Path;
use std::sync::Arc;

use serde_json::json;
use zigbee_apiarist::adapter::ziggurat::{ZigguratConfig, ZigguratRuntimeAdapter};
use zigbee_apiarist::controller::controller::{Controller, ControllerOptions};
use zigbee_apiarist::controller::green_power::GreenPowerAdapter;
use zigbee_apiarist::controller::model::device::Device;
use zigbee_apiarist::controller::database::DeviceType;
use zigbee_apiarist::models::network_options::NetworkOptions;
use zigbee_apiarist::models::startup_options::ConfigNetworkOptions;

#[tokio::main(flavor = "current_thread")]
async fn main() -> Result<(), String> {
    let port = std::env::args().nth(1).unwrap_or_else(|| "COM3".to_string());
    let nvram = std::env::args()
        .nth(2)
        .unwrap_or_else(|| "target/ziggurat-smoke.json".to_string());
    let db_path = std::env::args()
        .nth(3)
        .unwrap_or_else(|| "target/ziggurat-smoke.db".to_string());
    if std::env::var("ZIGGURAT_SMOKE_KEEP").is_err() {
        if Path::new(&nvram).exists() {
            std::fs::remove_file(&nvram).map_err(|e| e.to_string())?;
        }
        if Path::new(&db_path).exists() {
            std::fs::remove_file(&db_path).map_err(|e| e.to_string())?;
        }
    }
    let options = NetworkOptions {
        pan_id: 0x1a62,
        extended_pan_id: vec![0xdd; 8],
        channel_list: vec![11],
        network_key: vec![1, 3, 5, 7, 9, 11, 13, 15, 0, 2, 4, 6, 8, 10, 12, 13],
        network_key_distribute: true,
        has_default_extended_pan_id: false,
    };
    let config = ZigguratConfig {
        port,
        baud_rate: 460_800,
        rtscts: false,
        network: ConfigNetworkOptions {
            pan_id: options.pan_id,
            extended_pan_id: Some(options.extended_pan_id.clone()),
            network_key: Some(options.network_key.clone()),
            channel_list: options.channel_list.clone(),
            network_key_distribute: Some(true),
        },
        nvram_path: nvram,
        transmit_power: None,
    };
    let adapter = Arc::new(ZigguratRuntimeAdapter::new(config));
    let controller = Arc::new(Controller::new(ControllerOptions {
        network: options.clone(),
        transport: json!({}),
        database_path: db_path,
        database_backup_path: None,
        backup_path: None,
        adapter: json!({}),
        accept_joining_device_handler: None,
    })?);
    let result = controller.start(adapter.clone()).await?;
    println!("controller start: {result:?}");
    println!(
        "network: {:?}",
        controller.get_network_parameters().await?
    );
    println!("version: {:?}", controller.get_coordinator_version().await?);
    println!("ieee: {:?}", adapter.get_coordinator_ieee().await?);
    let coordinators = Device::by_type(DeviceType::Coordinator);
    println!("coordinators in DB: {}", coordinators.len());
    if let Some(coordinator) = coordinators.first() {
        println!("coordinator: ieee={} nwk={} endpoints={}", coordinator.ieee_addr(), coordinator.network_address(), coordinator.endpoints().len());
    }
    controller.permit_join(0, None).await?;
    println!("permit_join(0) ok");
    controller.stop().await?;
    println!("stopped ok");
    Ok(())
}

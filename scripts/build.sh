#!/bin/sh
# Build ESP2MQTT (z2m-rs + patched ziggurat) into bin/esp2mqtt.
set -e
cd "$(dirname "$0")/.."
cargo build --release -p z2m-rs --bin z2m-rs
mkdir -p bin
cp target/release/z2m-rs bin/esp2mqtt
echo "built: $(pwd)/bin/esp2mqtt"

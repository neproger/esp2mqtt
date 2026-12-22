#!/system/bin/sh
# Run ESP2MQTT (z2m-rs + Ziggurat) inside Cortex Terminal as Android root
# (tsu -c '/system/bin/sh ...').
# SELinux blocks /dev/ttyACM* for untrusted_app. libcortex-hook is needed for
# Cortex /etc/resolv.conf and CA certs; converters come from local artifact.
REPO=$(cd "$(dirname "$0")/.." && pwd)
CORTEX=$(cd "$REPO/../.." && pwd)
# Keep existing Zigbee data on Cortex/MI 8 when the old ha_rust/data sibling exists.
if [ -n "${Z2M_DATA_ROOT:-}" ]; then
  DATA="$Z2M_DATA_ROOT"
elif [ -d "$REPO/../ha_rust/data" ]; then
  DATA=$(cd "$REPO/../ha_rust/data" && pwd)
else
  DATA="$REPO/data"
fi
BIN="${ESP2MQTT_BIN:-$REPO/bin/esp2mqtt}"
umask 022
cd "$REPO" || exit 1
# Test external converter must sit in z2m's data dir (optional).
if [ -f "$REPO/examples/esp32c6-display.js" ]; then
  mkdir -p "$DATA/zigbee2mqtt/external_converters"
  cp "$REPO/examples/esp32c6-display.js" "$DATA/zigbee2mqtt/external_converters/esp32c6-display.js"
  CFG="$DATA/zigbee2mqtt/configuration.yaml"
  if [ -f "$CFG" ]; then
    if grep -q 'enable_external_js:' "$CFG"; then
      sed -i 's/enable_external_js: false/enable_external_js: true/' "$CFG"
    else
      sed -i '/^advanced:/a\  enable_external_js: true' "$CFG"
    fi
  fi
fi
export CORTEX_ROOT="$CORTEX"
export CORTEX_NT=0
export LD_PRELOAD="$CORTEX/usr/lib/libcortex-hook.so"
export SSL_CERT_FILE="$CORTEX/etc/ssl/certs/ca-certificates.crt"
export SSL_CERT_DIR="$CORTEX/etc/ssl/certs:/system/etc/security/cacerts"
export ZIGBEE2MQTT_DATA="$DATA/zigbee2mqtt"
export Z2M_CONVERTER_LAZY=1
export Z2M_CONVERTER_TRANSPORT=endpoint
export Z2M_CONVERTER_ARTIFACT_DIR="$REPO/z2m-artifact"
export Z2M_CONVERTER_HERDSMAN_DIR="$DATA/z2m-herdsman"
export Z2M_CONVERTER_CACHE_DIR="$DATA/z2m-state/cache"
export Z2M_CONVERTER_RUNTIME_DIR="$DATA/z2m-state/runtime"
export Z2M_CONVERTER_FETCH=file
export Z2M_CONVERTER_ALLOW_NETWORK=1
export Z2M_ONBOARD_NO_SERVER=1
export RUST_LOG=ziggurat_driver=info,info
exec "$CORTEX/usr/lib/aarch64-linux-gnu/ld-linux-aarch64.so.1" \
  --library-path "$CORTEX/usr/lib/aarch64-linux-gnu:$CORTEX/lib/aarch64-linux-gnu" \
  "$BIN"

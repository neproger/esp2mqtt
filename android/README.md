# ESP2MQTT на Android / Cortex Terminal

ESP2MQTT — обычный Linux-бинарь: его можно запустить внутри Cortex Terminal на
обычном Android без перепрошивки телефона. Проверено на Xiaomi Mi 8 (dipper),
Android 16, ESP32-C6 SuperMini (USB-Serial/JTAG) в роли RCP-радиокарты.

## Особенности Android

- SELinux не пускает `untrusted_app` к `/dev/ttyACM*`, поэтому в Cortex запуск
  идёт от Android root через `tsu` (`android/start-esp2mqtt.sh`).
- Нужен `libcortex-hook.so`/`CORTEX_ROOT` для `/etc/resolv.conf` и
  CA-сертификатов Cortex, иначе возможны ошибки DNS у `z2m-rs`.
- Для фоновой работы: «Батарея → Без ограничений», «Автозапуск» в MIUI и
  `cortex-api wakelock on` (partial wake lock, экран при этом может гаснуть).
- На Android порт SSH/HTTP Cortex — отдельная настройка Cortex (не часть
  ESP2MQTT).

## Сборка и запуск

```bash
# в репозитории esp2mqtt (нужен Rust)
./scripts/build.sh          # соберёт bin/esp2mqtt
# или напрямую:
cargo build --release -p z2m-rs
```

Положить бинарь в `bin/esp2mqtt` (или задать путь через `ESP2MQTT_BIN`).
Данные Zigbee по умолчанию берутся из соседнего `../ha_rust/data`, если он
существует, иначе из `./data`; путь можно задать через `Z2M_DATA_ROOT` или
`ZIGBEE2MQTT_DATA`.

Запуск от root (обычно вызывается из скрипта или вручную):

```bash
tsu -c "/system/bin/setsid /system/bin/nohup /system/bin/sh \
  $HOME/esp2mqtt/android/start-esp2mqtt.sh >> $HOME/esp2mqtt/data/z2m-rs.log 2>&1 < /dev/null &"
```

Скрипт выставляет `CORTEX_ROOT`/`LD_PRELOAD`, пути к `z2m-artifact`,
`z2m-herdsman` и `z2m-state`, при наличии `examples/esp32c6-display.js`
копирует его в `external_converters` и включает `advanced.enable_external_js`.

## Конфигурация

`$ZIGBEE2MQTT_DATA/configuration.yaml` (создаётся один раз):

```yaml
mqtt:
  server: mqtt://127.0.0.1:1883
  base_topic: zigbee2mqtt
serial:
  port: /dev/ttyACM0
  baudrate: 115200
  adapter: ziggurat
  rtscts: false
advanced:
  enable_external_js: true
  channel: 11
  log_level: info
```

Для обычного Z-Stack-донгла: `adapter: zstack` и свой `port`.

# Офлайн-артефакт конвертеров z2m-rs

Полный набор JS-конвертеров устройств для форка `z2m-rs` (Zigbee2MQTT).
Собран из upstream `zigbee2mqtt 2.14.4` / `zigbee-herdsman-converters 26.139.0`
(`artifactId: z2hc-26.139.0-zh-11.3.0-abi1-r2`).

Источник: релиз форка
`https://github.com/PriZZZrak/z2m-rs/releases/download/converter-vz2hc-26.139.0-zh-11.3.0-abi1-r2/`.

Содержит все 421 модуль устройств из `manifest.json` (включая split-файлы
`tuya-common.js` и `tuya-0.js`…`tuya-7.js`) и 37 общих модулей из
`dist/converters`, `dist/lib`, `dist/index.js`. Целостность каждого модуля
проверяется по `bytes`/`sha256` из `manifest.json`.

Используется с `Z2M_CONVERTER_FETCH=file`; сеть для загрузки конвертеров не
нужна. При обновлении артефакта заменяйте каталог целиком и обновляйте
`scripts/start-stack.ps1` / `scripts/start-z2m-cortex-root.sh` при смене ABI.

# Upstream и локальные изменения

## Базы

- `z2m-rs` — форк [PriZZZrak/z2m-rs](https://github.com/PriZZZrak/z2m-rs),
  база `3e99c85` (`fix(release): republish converter artifact for z2m-rs URLs`).
- `ziggurat/` — клон [zigpy/ziggurat](https://github.com/zigpy/ziggurat),
  база `86662bd` (Apache-2.0); наши патчи перечислены в
  `docs/zigbee-fork-changes.md`.
- `z2m-artifact/` — офлайн-артефакт конвертеров
  `z2hc-26.139.0-zh-11.3.0-abi1-r2`:
  `zigbee2mqtt 2.14.4`, `zigbee-herdsman 11.3.0`,
  `zigbee-herdsman-converters 26.139.0`.

## Локальные изменения

- `crates/zigbee-apiarist/src/adapter/ziggurat/` — адаптер Ziggurat/Spinel
  (сеть/NVRAM, ZCL/ZDO, join/leave, ZDO-ответы).
- `crates/z2m-rs/src/zigbee.rs` — выбор `serial.adapter: ziggurat` (ветка
  `zstack` сохранена).
- `crates/z2m-rs/src/util/settings.schema.json` — поддержка `ziggurat`.
- `crates/z2m-rs/src/main.rs` — опциональный `tracing_subscriber`, пороги
  memory guard для 64-битных хостов.
- `crates/converter-*` — lazy-загрузка/кэш конвертеров, offline artifact,
  правки Windows-совместимости.
- `ziggurat/` — 11 файлов (маршруты/соседи/NVRAM, link status после
  рестарта, обработка route request от нового роутера, `cfg(unix)` в
  `ziggurat-server`).

Полный список — `docs/zigbee-fork-changes.md`.

## Обновление

- z2m-rs: `git fetch upstream && git rebase upstream/main` (наши изменения —
  отдельными коммитами).
- ziggurat: перенести патч-серию на новый upstream-тег, обновить
  `UPSTREAM.md`, прогнать тесты и smoke на ESP32-C6.
- Конвертеры: заменить `z2m-artifact/` новым релизом, проверить manifest и
  SHA-256, обновить `THIRD_PARTY_NOTICES.md` и `docs/license-audit.md`.

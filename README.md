# ESP2MQTT

**ESP2MQTT** (`esp2mqtt`) — открытый Zigbee→MQTT-шлюз на Rust, в котором
Zigbee-стек **Ziggurat** работает на хосте, а **ESP32** используется как
радиокарта RCP по Spinel/USB. Совместим по MQTT-топикам и JS-конвертерам с
экосистемой Zigbee2MQTT. Community-проект, не связанный с Espressif.

## Идея

ESP2MQTT — попытка сделать поддержку Zigbee2MQTT-совместимого шлюза на базе
**Ziggurat + ESP32**. Весь Zigbee-стек выполняется на хосте (сервер, ПК,
Raspberry Pi), а ESP32 работает только радиокартой RCP по USB (Spinel).

За счёт переноса стека на серверное железо маршрутизация, безопасность,
ZCL/ZDO и обработка сообщений идут на CPU хоста, а не на микроконтроллере —
это ускоряет Zigbee-канал и упрощает обновление стека. Специфические
периферийные функции платы не используются: нужен просто ESP32 с Zigbee и
USB-serial. Проверено на **ESP32-C6 SuperMini** (USB-Serial/JTAG); прошивка
RCP в теории собирается для ESP32-C6 и ESP32-H2.

## Как это работает

```
Zigbee-устройства
       ⇅  IEEE 802.15.4
ESP32 (RCP: OpenThread RCP + Ziggurat firmware, USB-serial)
       ⇅  Spinel по USB
Хост: esp2mqtt (z2m-rs + Ziggurat + QuickJS-конвертеры)
       ⇅  MQTT (топики zigbee2mqtt/...)
Любой MQTT-потребитель (Home Assistant, Node-RED, своё приложение)
```

- Координатор и вся Zigbee-логика живут на хосте; ESP32 отвечает за радио.
- MQTT-топики в формате Zigbee2MQTT: `zigbee2mqtt/bridge/devices`,
  `bridge/info`, `bridge/request/*`, `zigbee2mqtt/<device>/set`,
  `zigbee2mqtt/<device>/availability`, состояние в `zigbee2mqtt/<device>`.
- Конвертеры устройств — JS-модули из `zigbee-herdsman-converters`
  (офлайн-артефакт с manifest/index/dist и проверкой SHA-256).
- Кастомные устройства подключаются штатным внешним JS-конвертером.
- Поддерживаемые платформы хоста: Linux x86_64, Linux aarch64 (Raspberry Pi,
  мини-ПК, серверы, Cortex Terminal на Android), Windows x86_64. На
  Android/Cortex для доступа к USB-серийнику нужен root.

## Структура репозитория

Репозиторий `esp2mqtt` — самостоятельный форк `PriZZZrak/z2m-rs` с
сохранённой историей и `upstream`-remote; `ziggurat/` лежит в нём
вендором/subtree, поэтому один клон репозитория содержит всё необходимое для
сборки:

```
esp2mqtt/
  Cargo.toml / Cargo.lock         # workspace z2m-rs (наш форк, GPL-3.0-only)
  crates/                         # z2m-rs: мост, MQTT, конвертеры, адаптеры
    zigbee-apiarist/              # в т.ч. adapter/ziggurat + ветка zstack
  ziggurat/                       # патченный zigpy/ziggurat (Apache-2.0)
    firmwares/esp32-c6/           # исходники RCP-прошивки Ziggurat/OpenThread
  firmware/
    esp32-c6/                     # скрипт/README сборки RCP-прошивки
    esp32-h2/                     # задел/инструкция для H2 (в теории)
  z2m-artifact/                   # офлайн-конвертеры (manifest/index/graph/dist)
  examples/                       # тестовый внешний JS-конвертер (не фича)
  android/                        # Cortex Terminal: запуск z2m от root (tsu), README
  scripts/                        # build/release, проверка artifact, smoke
  docs/                           # архитектура, upstream, лицензии, fork changes
  .github/workflows/              # CI, релизы, upstream-watch
  LICENSE                         # GPL-3.0-only
  NOTICE / THIRD_PARTY_NOTICES.md / licenses/
  README.md                       # описание проекта и быстрый старт
  UPSTREAM.md                     # базовые commit/версии upstream и патчи
  .gitignore                      # target/, data/, bin/, логи
```

Правила структуры:

- корень — `z2m-rs` (форк upstream), чтобы `git fetch upstream` и
  `rebase/merge` были прямыми; `ziggurat/` подключается через
  `[patch]` на `ziggurat/crates/...`;
- код ядра (`hae-core`, `web`, сценарии, БД) и его зависимости в репозиторий
  не входят;
- `z2m-artifact/` хранится в репо для офлайн-запуска (при желании — без
  `.map`/`.d.ts`); релиз может дополнительно прикладывать его архивом;
- бинари и `target/` не коммитятся; runtime (`data/`) создаётся при первом
  запуске или задаётся через `ZIGBEE2MQTT_DATA`;
- документация/скрипты/лицензии организованы по аналогии с
  `home_automation_engine`.

Ключевые компоненты:

- **`z2m-rs`** — форк Zigbee2MQTT на Rust (GPL-3.0-only): модели Zigbee,
  ZCL/ZDO, адаптеры, MQTT-мост, конвертеры.
- **`ziggurat/`** — пропатченный Zigbee-стек Ziggurat (Apache-2.0):
  маршрутизация, соседи, персистентность NVRAM/маршрутов; подключается через
  Cargo `[patch]` и собирается в один бинарник с `z2m-rs`.
- **`adapter/ziggurat`** — адаптер между контроллером `z2m-rs` и
  `ZigguratRuntimeAdapter`: Spinel по serial, сеть/NVRAM, ZCL/ZDO,
  join/leave, ответы на запросы координатора.
- **`z2m-artifact/`** — офлайн-набор JS-конвертеров устройств
  (`zigbee2mqtt 2.14.4`, `zigbee-herdsman 11.3.0`,
  `zigbee-herdsman-converters 26.139.0` на момент текущего среза); обновляется
  из релизов upstream.

## Адаптеры и железо

| Адаптер | Конфиг `serial.adapter` | Статус |
|---|---|---|
| ESP32 RCP (Spinel/USB-Serial/JTAG) | `ziggurat` | Работает; проверено на ESP32-C6 SuperMini |
| TI Z-Stack-донглы (CC2531/CC2652 и аналоги) | `zstack` | Ветка `zstack` сохранена в `z2m-rs`; на реальном донгле в нашем стенде не проверялась |
| Другие адаптеры (`ember`, `ezsp`, `zboss`, `zoh` и т.п.) | — | В дереве `zigbee-apiarist` есть код, но в рантайме `z2m-rs` сейчас не подключены; будет ошибка «available: zstack, ziggurat» |

Проверено на Zigbee-устройствах: проприетарные кнопки **Sonoff** (`SNZB-01P`)
и **Tuya** (`TS0041`), координатор и сеть на ESP32-C6 SuperMini.

ESP32-платформа: особенные функции плат не нужны — только IEEE 802.15.4
(Zigbee) и USB-serial; прошивка RCP рассчитана на ESP32-C6/ESP32-H2 (для
других плат может потребоваться своя сборка firmware).

## Сборка и релизы

- Сборка из корня репозитория: `cargo build --release` (в форке `z2m-rs`
  собирается вместе с `ziggurat/` через `[patch]`); на выходе — отдельный
  бинарь `esp2mqtt` (в Cargo/логах может оставаться имя `z2m-rs` для
  совместимости с upstream-патчами).
- Релизные бинари: Linux x86_64, Linux aarch64 (glibc), Windows x86_64;
  публикуются в GitHub Releases с SHA-256, git-тегом и исходниками.
- В git бинари и `target/` не коммитятся; runtime-данные (`data/`) создаются
  при первом запуске.
- Внешние JS-конвертеры подключаются через `data/zigbee2mqtt/external_converters/`
  и `advanced.enable_external_js: true`.

## Лицензии

- Наш проект и форк `z2m-rs` — **GPL-3.0-only**.
- `ziggurat` — **Apache-2.0** (сохраняются `LICENSE.md`, `NOTICE`, пометки
  об изменённых файлах).
- JS-конвертеры `zigbee-herdsman` / `zigbee-herdsman-converters` — MIT;
  `zigbee2mqtt`-схема и портированные фрагменты — GPL-3.0; отдельные
  Rust-зависимости — MIT/Apache-2.0/BSD/ISC/MPL-2.0 (`serialport`).
- Все исходники, патчи, `Cargo.lock`, `licenses/` и `THIRD_PARTY_NOTICES.md`
  лежат в этом же репозитории; при распространении бинарей прилагается
  соответствующая исходная версия/тег. Технический аудит и матрица
  совместимости — в `docs/license-audit.md`.

## Обновления upstream и поддержка

Проект — поддерживаемый форк, а не замороженный снимок:

- `esp2mqtt` — форк `PriZZZrak/z2m-rs` с `upstream`-remote; наши изменения
  (адаптер `ziggurat`, офлайн-конвертеры, guard, тесты) — отдельными
  коммитами, чтобы обновляться через `git fetch upstream && git rebase/merge`.
- `ziggurat/` — патченный `zigpy/ziggurat` с зафиксированным upstream-коммитом
  в `UPSTREAM.md`; патч-серия небольшая и переносится на новые теги.
- `z2m-artifact/` обновляется из новых релизов конвертеров upstream с
  проверкой manifest/SHA-256 и обновлением `THIRD_PARTY_NOTICES.md`.
- Workflow `upstream-watch` периодически проверяет новые теги/релизы
  `z2m-rs`, `ziggurat` и артефакта, создаёт issue/PR; релизы публикуются
  только после зелёного CI и smoke-теста с MQTT-потребителем.
- Общие улучшения (адаптер Ziggurat, патчи маршрутизации/персистентности)
  по возможности отправляются PR в upstream.

## Связь с ядром и отдельный бинарь

ESP2MQTT **не связан с ядром `home_automation_engine` по коду или сборке**:

- у него свой Cargo workspace, свой `Cargo.lock`, свои зависимости и
  релизный цикл; ядро не импортирует его крейты и наоборот;
- взаимодействие — только через MQTT-брокер и стандартные топики
  `zigbee2mqtt/...`; ядро может работать без ESP2MQTT (mock, ESP32-ПЛК,
  простые MQTT-устройства), а ESP2MQTT — без ядра (с любым MQTT-клиентом);
- сборка даёт самостоятельный бинарь (`cargo build --release`; в релизном
  архиве он называется `esp2mqtt`), который можно просто перенести на хост и
  запустить с конфигом; для Cortex/MI 8 — тот же бинарь под aarch64 с
  root-обёрткой для `/dev/ttyACM*`;
- при переносе данных на MI 8 сохраняются `~/ha_rust/data/zigbee2mqtt`
  (`database.db`, `state.json`, `ziggurat-network.json`) и `z2m-state` —
  сеть и спаренные устройства не теряются (путь задаётся
  `ZIGBEE2MQTT_DATA`).

Порядок выделения кода из текущего репозитория ядра и границы лицензий
описаны в `docs/core-and-zigbee-repos.md`.

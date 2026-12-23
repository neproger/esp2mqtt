# Аудит лицензий зависимостей (2026-12-22)

> **Исторический документ (этап выделения).** Пути `zigbee/...` и `zigbee2mqtt-rs` в тексте — из исходного репозитория ядра; актуальная раскладка ESP2MQTT — в корневом `README.md` и `UPSTREAM.md`.

Проверены три Cargo-workspace (`cargo metadata --format-version 1 --locked`):
ядро (`hae-core` + `mqtt-broker`), `zigbee/z2m-rs` и `zigbee/ziggurat`, а также
лицензионные файлы, JS-артефакт и прочие материалы репозитория. Документ не
является юридической консультацией; окончательные выводы — за владельцем
проекта/юристом.

## 1. Итог

- **Ядро (`home_automation_engine`) не содержит GPL/AGPL-зависимостей.** Все
  289 пакетов из `Cargo.lock` — permissive-лицензии (MIT, Apache-2.0, BSD,
  ISC, Zlib, Unicode-3.0, CC0). Единственный нюанс — `r-efi` с выражением
  `MIT OR Apache-2.0 OR LGPL-2.1-or-later`: выбирается MIT/Apache-2.0, а не
  LGPL. `web/` — MIT, `esp32/plc/main/cJSON.*` — MIT с приложенным
  `cJSON.LICENSE`. Node/Python-зависимостей в ядре нет.
- **Zigbee-стек (`z2m-rs` + `ziggurat`) — GPL-3.0 + Apache-2.0, как и
  планировалось.** Опасных для ядра лицензий (AGPL/SSPL/EUPL/CDDL/EPL) нет;
  есть `MPL-2.0` (`serialport 4.10.1`), `MIT OR GPL-3.0-only` (`unescaper`)
  и выбор `MIT/Apache-2.0` у `r-efi`. Это не мешает открытому GPL-стеку, но
  требует сохранять исходники/уведомления MPL-файлов и не менять их без
  публикации изменений.
- **Блокеры не в зависимостях, а в оформлении:** у ядра нет собственного
  `LICENSE` и поля `license` в Cargo.toml; у `zigbee/z2m-artifact` нет
  отдельных license/NOTICE-файлов; в `zigbee/z2m-rs/THIRD_PARTY_NOTICES.md`
  устаревшие версии upstream относительно нашего артефакта; у `ziggurat`
  только `LICENSE.md` без NOTICE/third-party notices.

## 2. Ядро (`home_automation_engine`)

Команда: `cargo metadata --format-version 1 --locked` (289 пакетов).

| Лицензия (как в Cargo.lock) | Кол-во |
|---|---:|
| permissive-выражения: `MIT`, `MIT OR Apache-2.0`, `Apache-2.0`, `BSD-*`, `ISC`, `Zlib`, `Unicode-3.0`, `CC0`, `LLVM-exception`, `BSL-1.0` и их комбинации | 286 |
| `MIT OR Apache-2.0 OR LGPL-2.1-or-later` (`r-efi`) | 1 |
| локальные `hae-core`, `mqtt-broker` — **`license` не задан** | 2 |
| **Всего** | **289** |

Находки:
1. **Нет `LICENSE` в корне ядра и нет `license` в `core/Cargo.toml` /
   `broker/Cargo.toml`.** Для распространения ядра нужно выбрать лицензию,
   добавить `LICENSE`, прописать `license` в манифестах и добавить
   `cargo-deny`/`cargo-about` проверку в CI.
2. `r-efi` использует дизъюнкцию `MIT OR Apache-2.0 OR LGPL-2.1-or-later` —
   достаточно выбрать MIT или Apache-2.0; в отчёте для релиза можно явно
   зафиксировать выбор.
3. `broker/Cargo.lock` — устаревший отдельный lock (в workspace используется
   корневой `Cargo.lock`; отличие только в версии `libc`). На лицензии не
   влияет, но его лучше удалить/синхронизировать, чтобы не было двух истин.
4. `web/` — MIT (`web/LICENSE`, Ganc777); `esp32/plc/main/cJSON.LICENSE` —
   MIT; исходников ESP-IDF в репо нет (внешний тулчейн, его лицензии
   учитываются при сборке/раздаче прошивки отдельно).

Вывод: **в остальном проекте опасных (GPL/AGPL) зависимостей нет**; нужно
только оформить собственную лицензию ядра и зафиксировать permissive-политику
в CI.

## 3. `zigbee/z2m-rs`

Команда: `cargo metadata --format-version 1 --locked` (273 пакета).

- Локальные крейты (6): `z2m-rs`, `zigbee-apiarist`, `zigbee-converters`,
  `converter-runtime`, `converter-artifact`, `hil-runner` —
  **`GPL-3.0-only`**.
- Локальные `ziggurat-*` (через `[patch]`): **`Apache-2.0`**.
- Сторонние зависимости: MIT/Apache-2.0/BSD/ISC/Unlicense/Zlib/Unicode/CC0;
  отдельно:
  - `serialport 4.10.1` — `MPL-2.0` (файловый копилефт; не менять файлы
    крейта без публикации изменений, сохранить уведомления);
  - `unescaper 0.1.10` — `MIT OR GPL-3.0-only` (выбрать MIT);
  - `r-efi` — `MIT OR Apache-2.0 OR LGPL-2.1-or-later` (выбрать MIT/Apache).
- В репо уже есть `LICENSE` (GPL-3.0), `THIRD_PARTY_NOTICES.md` и каталог
  `licenses/`: `zigbee2mqtt.GPL-3.0.txt`, `zigbee-herdsman.MIT.txt`,
  `zigbee-herdsman-converters.MIT.txt`, `quickjs-oxide*`, `dlmalloc*`.
  `THIRD_PARTY_NOTICES.md` подтверждает, что `settings.schema.json`
  скопирован из Zigbee2MQTT (GPL-3.0) и часть кода портирована из GPL-3.0
  upstream — поэтому весь стек обязан оставаться GPL-3.0-совместимым.

Находки:
1. `THIRD_PARTY_NOTICES.md` ссылается на версии **zigbee-herdsman 11.2.0,
   converters 26.125.0, Zigbee2MQTT 2.14.3**, а наш `z2m-artifact` собран из
   **11.3.0 / 26.139.0 / 2.14.4** (`zigbee2mqttCommit 11eb3b11...`). Нужно
   обновить таблицу версий/ссылки/Rel-ноты под фактический релиз.
2. В `THIRD_PARTY_NOTICES.md` описаны старые IPK/OpenWrt-поставки и
   Corresponding Source; для нашего релиза (Linux/Windows/Cortex) нужно
   приложить актуальный source-тег и license/notice-каталог к каждому
   бинарю.
3. `z2m-rs` содержит GPL-3.0-only код и производные от GPL-3.0 Zigbee2MQTT —
   его нельзя возвращать в репозиторий ядра; разделение репо обязательно
   (см. `core-and-zigbee-repos.md`).

## 4. `zigbee/ziggurat`

Команда: `cargo metadata --format-version 1 --locked` (185 пакетов).

- Локальные `ziggurat-*` (13) — **`Apache-2.0`**;
- остальные зависимости — MIT/Apache-2.0/BSD/ISC/Unlicense/Zlib/Unicode;
  `serialport 4.10.1` (`MPL-2.0`), `unescaper` (`MIT OR GPL-3.0-only`),
  `r-efi` (`MIT OR Apache-2.0 OR LGPL-2.1-or-later`) — как в z2m-rs.
- В репо есть `LICENSE.md` (Apache-2.0), но нет `NOTICE` и сводного
  third-party notices для Rust-зависимостей.

Находки:
1. Для Apache-2.0 нужно сохранить `LICENSE.md`, добавить `NOTICE` и пометки
   об изменённых файлах (у нас есть `docs/zigbee-fork-changes.md`; в новом
   репо стоит также указать изменения в `NOTICE`/заголовках патченных
   файлов).
2. Для бинарной поставки с зависимостями (MIT/Apache/BSD/MPL) нужен
   сгенерированный THIRD_PARTY_NOTICES/набор лицензий (например,
   `cargo-about`).
3. GPL-зависимостей внутри самого ziggurat нет (только опциональный
   GPL-вариант `unescaper`); сам ziggurat под Apache-2.0 и используется в
   составе общего GPL-3.0-стека (совместимость Apache-2.0 с GPL-3.0 стоит
   подтвердить у юриста).

## 5. JS-артефакт и кастомный конвертер

- `zigbee/z2m-artifact` (`artifactId: z2hc-26.139.0-zh-11.3.0-abi1-r2`,
  upstream `zigbee2mqtt 2.14.4`, `zigbee-herdsman 11.3.0`,
  `zigbee-herdsman-converters 26.139.0`):
  - по `z2m-rs/licenses/` и `THIRD_PARTY_NOTICES.md`: herdsman и
    herdsman-converters — MIT, сам Zigbee2MQTT — GPL-3.0; сгенерированный
    JS-артефакт должен распространяться вместе с MIT/GPL-уведомлениями;
  - в самом каталоге `zigbee/z2m-artifact` сейчас нет `LICENSE`/`NOTICE` —
    только наш `README.md` с описанием. В новом Zigbee-репо в каталог
    артефакта/релиз нужно положить копии `licenses/` и
    `THIRD_PARTY_NOTICES.md` (или ссылку на них в составе релиза);
  - `z2m-artifact` содержит `.map`/`.d.ts` (не нужны рантайму); на лицензии
    не влияет, но можно не тащить их в релиз.
- `zigbee/esp32c6-display.js` — наш тестовый внешний конвертер без явной
  лицензии/заголовка.
  В GPL-репо стоит добавить SPDX/ copyright и лицензию (GPL-3.0-совместимую),
  чтобы не было неопределённости с правами.

## 6. План исправлений перед публикацией

- [ ] Выбрать лицензию ядра, добавить `LICENSE`, поле `license` в
      `core/Cargo.toml` и `broker/Cargo.toml`; удалить/синхронизировать
      `broker/Cargo.lock`.
- [ ] В CI ядра: `cargo deny check licenses` с запретом GPL/AGPL/LGPL/SSPL/
      EUPL/CDDL/EPL и явным allowlist permissive-лицензий (исключение
      `r-efi` по выбранной MIT/Apache ветке — зафиксировать в конфиге).
- [ ] В новом `esp2mqtt`: GPL-3.0 `LICENSE`, Apache-2.0 `LICENSE`/`NOTICE`
      для ziggurat, пометки изменённых файлов, обновлённый
      `THIRD_PARTY_NOTICES.md` под 26.139.0/11.3.0/2.14.4, генерация
      third-party notices для Rust-зависимостей, лицензия на
      `esp32c6-display.js`.
- [ ] К каждому релизу `esp2mqtt`: исходный тег, `Cargo.lock`, версия
      артефакта, `licenses/`/NOTICE, SHA-256 бинарей.
- [ ] В каталоге артефакта в GPL-репо приложить `licenses/` +
      `THIRD_PARTY_NOTICES.md`.
- [ ] Перед публикацией — финальная проверка юристом/лицензионным сканером.

## 7. Совместимость и объединение под GPL-3.0

Это технический разбор совместимости лицензий, а не юридическое заключение.

| Компонент / лицензия | Можно ли в общий GPL-3.0-стек | Что сохранить |
|---|---|---|
| `z2m-rs` и его крейты (`GPL-3.0-only`), копии `settings.schema.json` и порты из Zigbee2MQTT (`GPL-3.0`) | Да, это основа | Весь стек должен остаться `GPL-3.0-only`; нельзя добавлять «or later» к чужому `GPL-3.0-only` коду без прав |
| `ziggurat` и его крейты (`Apache-2.0`) | Да, Apache-2.0 совместим с GPLv3 | `LICENSE`/`NOTICE` Apache-2.0, пометки об изменённых файлах; файлы ziggurat не перелицензируются, но входят в комбинированную поставку под GPL-3.0 |
| JS-конвертеры `zigbee-herdsman` / `zigbee-herdsman-converters` (`MIT`), `quickjs-oxide` (`MIT`), `dlmalloc` (`MIT`/`Apache-2.0`), прочие MIT/Apache/BSD/ISC/Zlib/CC0/Unicode | Да, permissive совместимы с GPLv3 | Copyright и тексты MIT/Apache/BSD и т.п. в `THIRD_PARTY_NOTICES`/каталоге лицензий; нельзя удалять уведомления |
| `serialport 4.10.1` (`MPL-2.0`) | Да, MPL-2.0 совместим с GPLv3 (в `LICENSE.txt` нет оговорки «Incompatible With Secondary Licenses») | MPL-файлы остаются под MPL-2.0: сохранить `LICENSE.txt`, исходники и уведомления; при изменении файлов `serialport` опубликовать изменения под MPL |
| `unescaper 0.1.10` (`MIT OR GPL-3.0-only`) | Да | Выбрать MIT (или GPL-3.0-only) и зафиксировать выбор в notices |
| `r-efi` (`MIT OR Apache-2.0 OR LGPL-2.1-or-later`) | Да | Выбрать MIT или Apache-2.0; вариант LGPL не использовать, чтобы не добавлять лишних обязательств |
| AGPL/SSPL/EUPL/CDDL/EPL | Нет в текущем стеке | Не добавлять; при появлении — отдельный разбор |

Что значит «объединить под одной лицензией GPL-3.0»:

1. **Для наших файлов и комбинированной поставки** — да: корневой `LICENSE`
   GPL-3.0-only, `license = "GPL-3.0-only"` в манифестах наших крейтов,
   наш `esp32c6-display.js` тоже GPL-3.0-only (или явно совместимая MIT).
2. **Нельзя перелицензировать чужие файлы**: Apache-2.0/MIT/MPL-файлы и
   JS-артефакты сохраняют свои лицензии и уведомления; в репо рядом с
   GPL-3.0 должен лежать `NOTICE`/`licenses/` с их текстами. Для получателя
   комбинированная работа лицензируется GPL-3.0, а отдельные компоненты —
   также на условиях их исходных лицензий.
3. **При раздаче бинаря** GPLv3 требует Corresponding Source (тег репо с
   исходниками, `Cargo.lock`, патчи/скрипты сборки, версия конвертеров) и
   уведомления; доставлять их вместе с релизом/по ссылке из релиза.
4. **Ядро** в это объединение не входит: у него отдельный репозиторий,
   собственная лицензия и только permissive-зависимости; GPL-бинарь
   подключается как отдельный MQTT-процесс (см. `core-and-zigbee-repos.md`).

Перед публикацией нужен формальный юридический аудит: проверить точные
формулировки upstream-лицензий (особенно `GPL-3.0-only` vs `or-later` у
Zigbee2MQTT и происхождение портированных фрагментов), историю форка,
отсутствие нелицензированных тестовых файлов в tree/релизах и приложить
NOTICE. Автоматический лицензионный сканер (`cargo-about`/`cargo-deny`,
ScanCode/FOSSA) полезен как вход для юриста, но не заменяет его заключение.

## 8. Ограничения аудита

- Проверены метаданные лицензий из Cargo для залоченых зависимостей и
  лицензионные файлы в репозитории; тексты лицензий каждого Rust-крейта
  выборочно не сверялись построчно (для релиза нужен автоматический
  `cargo-about`/`cargo-deny`).
- Не проверялись внешние тулчейны (ESP-IDF, Rust, Android SDK) и исходники
  upstream-репозиториев за пределами наших форков.
- Это технический аудит, а не юридическое заключение.

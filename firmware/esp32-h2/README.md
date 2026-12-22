# ESP32-H2 RCP (задел)

ESP32-H2 так же, как ESP32-C6, поддерживает IEEE 802.15.4/Zigbee и
USB-serial, а специфические периферийные функции платы для RCP не требуются.
Прошивка Ziggurat/OpenThread RCP для H2 в теории собирается из проекта
`ziggurat/firmwares/` (потребуется отдельный target ESP-IDF `esp32h2` и
проверка патчей Spinel/USB-serial). В текущем стенде проверена только
ESP32-C6 SuperMini (см. `firmware/esp32-c6/README.md`).

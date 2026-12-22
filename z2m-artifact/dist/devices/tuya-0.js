"use strict";
const {NS,Tze2846ocnqlhnfrequencyConverter,Tze2846ocnqlhnlcdBrightnessConverter,__createBinding,__importStar,__setModuleDefault,am43OpeningMode,am43Position,ar331ProHolidayTimeConverter,bac001SystemMode,bindSlotTS0601SmartSceneKnob,constants_1,convLocal,dpBinary,dpEnumLookup,dpNumeric,dualRailPosition,e,ea,eaycbmThresholds,exposes,ez,fz,fzLocal,fzZosung,getButtonFromGroupId,globalStore,groupIdOffset,hhst001DeadzoneScale,hhst001Schedule,legacy,libColor,logger_1,m,me201wzComputedPercent,me201wzFilterGlitches,me201wzFiltered,me201wzLevel,me201wzLiquidDepthMax,me201wzSetting,me201wzWithInstallationHeight,modeCurtain,modeLight,modeScene,moesZm108mManufacturerName,ms032zColorOrder,ms032zEffects,ms032zLedChips,node_util_1,reporting,sdm01V2Only,sdm01Variant,setupSpm01v25Polling,sixGangIndicatorColorExpose,sixGangIndicatorDatapoints,sixGangIndicatorEndpoints,sixGangIndicatorPayload,sixGangIndicatorToValueConverter,sixGangIndicatorValueConverter,sp107eLedChips,spm01v25Thresholds,spm02Thresholds,statusReady,statusUnassigned,statusWaiting,storeLocal,t3eAction,te,thermosphereScheduleDatapoints,thermosphereScheduleDays,trv603ScheduleConverter,ts0601Cover1TiltManufacturers,ts0601Wsek35umChildrenLockConverter,ts0601Wsek35umModeSetpointConverter,ts130fCoverSwitchType,ts130fCoverSwitchTypeExpose,ts130fPositionKey,tuya,tuyaBase,tuyaLight,tuyaMagicPacket,tuyaWeatherForecast,tvc,tz,tzLocal,tzZosung,utils,utils_1,zcl_1,zht002ProgrammingModeConverter,zigbee_herdsman_1,zosung} = require("./tuya-common.js");
exports.definitions = [{
        fingerprint: tuya.fingerprint("TS0601", ["_TZE284_5qfrnbqs"]),
        model: "CTL-Mini-DTP-TYZ/AC",
        vendor: "CTL",
        description: "Radar and PIR dual-technology presence sensor",
        extend: [tuya.modernExtend.tuyaBase({ dp: true })],
        exposes: [
            e.presence().withDescription("Presence detected by the radar/PIR sensor"),
            e.illuminance().withUnit("lx"),
            e
                .numeric("illuminance_threshold_high", ea.STATE_SET)
                .withLabel("Illuminance high threshold")
                .withCategory("config")
                .withDescription("Turn the linked light off above this illuminance")
                .withUnit("lx")
                .withValueMin(0)
                .withValueMax(2000)
                .withValueStep(1),
            e
                .numeric("illuminance_threshold_low", ea.STATE_SET)
                .withLabel("Illuminance low threshold")
                .withCategory("config")
                .withDescription("Allow presence to turn the linked light on below this illuminance")
                .withUnit("lx")
                .withValueMin(0)
                .withValueMax(1000)
                .withValueStep(1),
            e
                .numeric("presence_timeout", ea.STATE_SET)
                .withLabel("No-presence delay")
                .withCategory("config")
                .withDescription("Delay before reporting no presence")
                .withUnit("s")
                .withValueMin(5)
                .withValueMax(3600)
                .withValueStep(1),
            e.binary("light_switch", ea.STATE_SET, "ON", "OFF").withLabel("Light state").withDescription("Light output state"),
            e
                .binary("light_linkage", ea.STATE_SET, "ON", "OFF")
                .withLabel("Light linkage")
                .withCategory("config")
                .withDescription("Enable automatic light linkage"),
            e
                .binary("illuminance_linkage", ea.STATE_SET, "ON", "OFF")
                .withLabel("Illuminance linkage")
                .withCategory("config")
                .withDescription("Apply the illuminance thresholds to light linkage"),
            e
                .binary("breathing_indicator", ea.STATE_SET, "ON", "OFF")
                .withLabel("Presence breathing indicator")
                .withCategory("config")
                .withDescription("Enable the breathing indicator while presence is detected"),
            e
                .enum("detection_method", ea.STATE_SET, ["presence", "motion"])
                .withLabel("Detection method")
                .withCategory("config")
                .withDescription("Motion-only or continuous presence detection"),
            e
                .enum("sensitivity", ea.STATE_SET, ["LL", "L", "M", "H", "HH"])
                .withLabel("Sensitivity")
                .withCategory("config")
                .withDescription("LL: very low, L: low, M: medium, H: high, HH: very high"),
            e
                .enum("program_function", ea.STATE, [
                "null",
                "no_one_1min",
                "no_one_3min",
                "no_one_5min",
                "no_one_10min",
                "no_one_15min",
                "no_one_30min",
                "no_one_1hour",
                "no_one_2hour",
                "no_one_4hour",
                "no_one_8hour",
                "no_one_12hour",
                "no_one_24hour",
                "presence_1min",
                "presence_3min",
                "presence_5min",
                "presence_10min",
                "presence_15min",
                "presence_30min",
                "presence_1hour",
                "presence_2hour",
                "presence_4hour",
                "presence_8hour",
                "presence_12hour",
                "presence_24hour",
            ])
                .withLabel("Available program function")
                .withDescription("Current timed presence/no-presence condition available to Tuya programs")
                .withCategory("diagnostic"),
            e.enum("installation_mode", ea.STATE_SET, ["ceiling", "wall"]).withLabel("Installation mode").withCategory("config"),
            e
                .numeric("installation_height", ea.STATE_SET)
                .withLabel("Installation height")
                .withCategory("config")
                .withUnit("m")
                .withValueMin(2)
                .withValueMax(3.2)
                .withValueStep(0.1),
            e
                .numeric("detection_radius", ea.STATE_SET)
                .withLabel("Ceiling detection radius")
                .withCategory("config")
                .withUnit("m")
                .withValueMin(1)
                .withValueMax(5)
                .withValueStep(0.1),
            e
                .numeric("detection_range", ea.STATE_SET)
                .withLabel("Wall detection distance")
                .withCategory("config")
                .withUnit("m")
                .withValueMin(1)
                .withValueMax(8)
                .withValueStep(0.1),
            e
                .enum("environment_learning", ea.STATE_SET, ["none", "light", "medium", "deep", "disable"])
                .withLabel("Environment learning")
                .withCategory("config"),
            e
                .enum("manual_annotation", ea.STATE_SET, [
                "null",
                "no_one_last_1h",
                "no_one_last_2h",
                "no_one_last_4h",
                "no_one_last_8h",
                "no_one_last_12h",
                "no_one_last_24h",
            ])
                .withLabel("Manual annotation")
                .withCategory("config")
                .withDescription("Mark how long the monitored area has been unoccupied"),
            e
                .enum("sensor_power", ea.STATE_SET, [
                "on",
                "off",
                "off_10s_restart",
                "off_30s_restart",
                "off_60s_restart",
                "pause_upload",
                "pause_upload_10s",
                "pause_upload_30s",
                "pause_upload_60s",
                "pause_upload_3min",
                "pause_upload_5min",
                "pause_upload_10min",
                "pause_upload_15min",
                "pause_upload_30min",
                "pause_upload_1hour",
            ])
                .withLabel("Sensor power control")
                .withCategory("config")
                .withDescription("Power-cycle the sensor or pause its reports"),
            e
                .enum("system_setting", ea.STATE_SET, [
                "none",
                "identify_start",
                "identify_stop",
                "check_start",
                "check_stop",
                "restore_factory",
                "state_flip_report",
            ])
                .withLabel("System setting")
                .withCategory("config")
                .withDescription("Warning: restore_factory resets the device to factory settings"),
            e.text("system_info", ea.STATE).withLabel("System information").withCategory("diagnostic"),
        ],
        meta: {
            tuyaDatapoints: [
                [1, "presence", tuya.valueConverter.trueFalse1],
                [101, "illuminance", { from: (v) => v }],
                [102, "illuminance_threshold_high", tuya.valueConverter.raw],
                [103, "illuminance_threshold_low", tuya.valueConverter.raw],
                [104, "presence_timeout", tuya.valueConverter.raw],
                [105, "light_switch", tuya.valueConverter.onOff],
                [106, "light_linkage", tuya.valueConverterBasic.lookup({ ON: tuya.enum(0), OFF: tuya.enum(1) })],
                [107, "illuminance_linkage", tuya.valueConverterBasic.lookup({ ON: tuya.enum(0), OFF: tuya.enum(1) })],
                [108, "breathing_indicator", tuya.valueConverterBasic.lookup({ ON: tuya.enum(0), OFF: tuya.enum(1) })],
                [
                    109,
                    "detection_method",
                    tuya.valueConverterBasic.lookup({
                        presence: tuya.enum(0),
                        motion: tuya.enum(1),
                    }),
                ],
                [
                    110,
                    "sensitivity",
                    tuya.valueConverterBasic.lookup({ LL: tuya.enum(0), L: tuya.enum(1), M: tuya.enum(2), H: tuya.enum(3), HH: tuya.enum(4) }),
                ],
                [
                    111,
                    "program_function",
                    {
                        from: tuya.valueConverterBasic.lookup({
                            null: tuya.enum(0),
                            no_one_1min: tuya.enum(1),
                            no_one_3min: tuya.enum(2),
                            no_one_5min: tuya.enum(3),
                            no_one_10min: tuya.enum(4),
                            no_one_15min: tuya.enum(5),
                            no_one_30min: tuya.enum(6),
                            no_one_1hour: tuya.enum(7),
                            no_one_2hour: tuya.enum(8),
                            no_one_4hour: tuya.enum(9),
                            no_one_8hour: tuya.enum(10),
                            no_one_12hour: tuya.enum(11),
                            no_one_24hour: tuya.enum(12),
                            presence_1min: tuya.enum(13),
                            presence_3min: tuya.enum(14),
                            presence_5min: tuya.enum(15),
                            presence_10min: tuya.enum(16),
                            presence_15min: tuya.enum(17),
                            presence_30min: tuya.enum(18),
                            presence_1hour: tuya.enum(19),
                            presence_2hour: tuya.enum(20),
                            presence_4hour: tuya.enum(21),
                            presence_8hour: tuya.enum(22),
                            presence_12hour: tuya.enum(23),
                            presence_24hour: tuya.enum(24),
                        }).from,
                    },
                ],
                [112, "installation_mode", tuya.valueConverterBasic.lookup({ ceiling: tuya.enum(0), wall: tuya.enum(1) })],
                [113, "installation_height", tuya.valueConverter.divideBy10],
                [114, "detection_radius", tuya.valueConverter.divideBy10],
                [
                    115,
                    "environment_learning",
                    tuya.valueConverterBasic.lookup({
                        none: tuya.enum(0),
                        light: tuya.enum(1),
                        medium: tuya.enum(2),
                        deep: tuya.enum(3),
                        disable: tuya.enum(4),
                    }),
                ],
                [
                    116,
                    "manual_annotation",
                    tuya.valueConverterBasic.lookup({
                        null: tuya.enum(0),
                        no_one_last_1h: tuya.enum(1),
                        no_one_last_2h: tuya.enum(2),
                        no_one_last_4h: tuya.enum(3),
                        no_one_last_8h: tuya.enum(4),
                        no_one_last_12h: tuya.enum(5),
                        no_one_last_24h: tuya.enum(6),
                    }),
                ],
                [
                    117,
                    "sensor_power",
                    tuya.valueConverterBasic.lookup({
                        on: tuya.enum(0),
                        off: tuya.enum(1),
                        off_10s_restart: tuya.enum(2),
                        off_30s_restart: tuya.enum(3),
                        off_60s_restart: tuya.enum(4),
                        pause_upload: tuya.enum(5),
                        pause_upload_10s: tuya.enum(6),
                        pause_upload_30s: tuya.enum(7),
                        pause_upload_60s: tuya.enum(8),
                        pause_upload_3min: tuya.enum(9),
                        pause_upload_5min: tuya.enum(10),
                        pause_upload_10min: tuya.enum(11),
                        pause_upload_15min: tuya.enum(12),
                        pause_upload_30min: tuya.enum(13),
                        pause_upload_1hour: tuya.enum(14),
                    }),
                ],
                [
                    118,
                    "system_setting",
                    tuya.valueConverterBasic.lookup({
                        none: tuya.enum(0),
                        identify_start: tuya.enum(1),
                        identify_stop: tuya.enum(2),
                        check_start: tuya.enum(3),
                        check_stop: tuya.enum(4),
                        restore_factory: tuya.enum(5),
                        state_flip_report: tuya.enum(6),
                    }),
                ],
                [119, "system_info", { from: (v) => v.replaceAll("\u0000", "").trim() }],
                [120, "detection_range", tuya.valueConverter.divideBy10],
            ],
        },
    },{
        fingerprint: tuya.fingerprint("TS0601", ["_TZE284_da26abzz"]),
        model: "MG-DIM02Z",
        vendor: "Tuya",
        description: "Zigbee dimmer module with power monitoring",
        extend: [tuya.modernExtend.tuyaBase({ dp: true })],
        exposes: [
            e.light_brightness(),
            e
                .numeric("min_brightness", ea.STATE_SET)
                .withValueMin(10)
                .withValueMax(1000)
                .withValueStep(10)
                .withDescription("Minimum brightness limit"),
            e
                .numeric("max_brightness", ea.STATE_SET)
                .withValueMin(10)
                .withValueMax(1000)
                .withValueStep(10)
                .withDescription("Maximum brightness limit"),
            e.enum("power_on_state", ea.STATE_SET, ["memory", "power_on", "power_off"]).withDescription("Power-on state after power loss"),
            e.power(),
            e.current(),
            e.voltage(),
        ],
        meta: {
            tuyaDatapoints: [
                [141, "state", tuya.valueConverter.onOff, { skip: tuya.skip.stateOnAndBrightnessPresent }],
                [142, "brightness", convLocal.mgDim02zBrightness],
                [143, "min_brightness", tuya.valueConverter.raw],
                [144, "max_brightness", tuya.valueConverter.raw],
                [
                    146,
                    "power_on_state",
                    tuya.valueConverterBasic.lookup({
                        power_off: tuya.enum(0),
                        power_on: tuya.enum(1),
                        memory: tuya.enum(2),
                    }),
                ],
                [21, "current", tuya.valueConverter.divideBy1000],
                [22, "power", tuya.valueConverter.divideBy10],
                [23, "voltage", tuya.valueConverter.divideBy10],
            ],
        },
    },{
        fingerprint: tuya.fingerprint("TS0601", ["_TZE284_rjjsib2d"]),
        model: "ZSN-03P",
        vendor: "Novato",
        description: "Temperature & humidity sensor",
        extend: [tuya.modernExtend.tuyaBase({ dp: true })],
        exposes: [
            e.temperature(),
            e.humidity(),
            tuya.exposes.batteryState(),
            tuya.exposes.temperatureUnit(),
            e
                .numeric("temperature_calibration", ea.STATE_SET)
                .withValueMin(-2)
                .withValueMax(2)
                .withValueStep(0.1)
                .withUnit("°C")
                .withDescription("Temperature calibration offset"),
            e
                .numeric("humidity_calibration", ea.STATE_SET)
                .withValueMin(-10)
                .withValueMax(10)
                .withValueStep(1)
                .withUnit("%")
                .withDescription("Humidity calibration offset"),
        ],
        meta: {
            tuyaDatapoints: [
                [1, "temperature", tuya.valueConverter.divideBy10],
                [2, "humidity", tuya.valueConverter.raw],
                [3, "battery_state", tuya.valueConverter.batteryState],
                [9, "temperature_unit", tuya.valueConverter.temperatureUnitEnum],
                [23, "temperature_calibration", tuya.valueConverter.divideBy10],
                [24, "humidity_calibration", tuya.valueConverter.raw],
            ],
        },
    },{
        fingerprint: tuya.fingerprint("TS0601", ["_TZE204_lb0fsvba"]),
        model: "ZBN-DJ-63",
        vendor: "Tuya",
        description: "Smart circuit breaker",
        extend: [tuya.modernExtend.tuyaBase({ dp: true })],
        exposes: [
            e.switch().setAccess("state", ea.STATE_SET).withDescription("Circuit Breaker Switch"),
            e.energy().withDescription("Total Forward Energy (kWh)").withAccess(ea.STATE),
            exposes.numeric("reverse_energy", ea.STATE).withUnit("kWh").withDescription("Total Reverse Energy (kWh)"),
            e.power().withDescription("Active Power (W)").withAccess(ea.STATE),
            e.voltage().withDescription("Phase A Voltage (V)").withAccess(ea.STATE),
            e.current().withDescription("Phase A Current (A)").withAccess(ea.STATE),
            exposes.numeric("temperature", ea.STATE).withUnit("°C").withDescription("Current Temperature"),
            exposes.binary("switch_prepayment", ea.STATE_SET, "ON", "OFF").withDescription("Prepaid Function Switch"),
            exposes.binary("clear_energy", ea.SET, "ON", "OFF").withDescription("Clear Remaining Available Energy"),
            exposes.numeric("balance_energy", ea.STATE).withUnit("kWh").withDescription("Remaining Available Energy Display (kWh)"),
            exposes.numeric("charge_energy", ea.SET).withValueMin(0).withValueMax(999999).withUnit("kWh").withDescription("Energy Recharge"),
            exposes.binary("over_current_breaker", ea.ALL, "ON", "OFF").withDescription("Overcurrent Alarm Enabled"),
            exposes
                .numeric("over_current_threshold", ea.ALL)
                .withValueMin(10)
                .withValueMax(63)
                .withUnit("A")
                .withDescription("Overcurrent Threshold"),
            exposes.binary("over_voltage_breaker", ea.ALL, "ON", "OFF").withDescription("Overvoltage Alarm Enabled"),
            exposes
                .numeric("over_voltage_threshold", ea.ALL)
                .withValueMin(240)
                .withValueMax(260)
                .withUnit("V")
                .withDescription("Overvoltage Threshold"),
            exposes.binary("under_voltage_breaker", ea.ALL, "ON", "OFF").withDescription("Undervoltage Alarm Enabled"),
            exposes
                .numeric("under_voltage_threshold", ea.ALL)
                .withValueMin(195)
                .withValueMax(220)
                .withUnit("V")
                .withDescription("Undervoltage Threshold"),
            exposes.numeric("leakage_current", ea.STATE).withUnit("mA").withDescription("Residual Current Display"),
            exposes.binary("leakage_breaker", ea.ALL, "ON", "OFF").withDescription("Leakage Current Alarm Enabled"),
            exposes.numeric("leakage_delay", ea.STATE_SET).withValueMin(1).withValueMax(9999).withUnit("s").withDescription("Leakage Delay"),
            exposes
                .numeric("leakage_threshold", ea.ALL)
                .withValueMin(10)
                .withValueMax(99)
                .withUnit("mA")
                .withDescription("Leakage Current Threshold"),
            exposes.binary("high_temperature_breaker", ea.ALL, "ON", "OFF").withDescription("Temperature Alarm Enabled"),
            exposes
                .numeric("high_temperature_threshold", ea.ALL)
                .withValueMin(10)
                .withValueMax(85)
                .withUnit("°C")
                .withDescription("Temperature Threshold"),
            exposes.numeric("countdown", ea.STATE_SET).withValueMin(0).withValueMax(43200).withUnit("s").withDescription("Countdown Timer"),
            exposes
                .numeric("power_on_delay", ea.STATE_SET)
                .withValueMin(1)
                .withValueMax(9999)
                .withUnit("s")
                .withDescription("Power-On Delay Energization Time"),
            exposes.numeric("recover_count", ea.STATE_SET).withValueMin(0).withValueMax(999).withDescription("Reclosing Attempt Limit"),
            exposes.binary("recover_enable", ea.STATE_SET, "ON", "OFF").withDescription("Reclosing Enable"),
            exposes
                .enum("fault", ea.STATE, [
                "clear",
                "short_circuit_alarm",
                "surge_alarm",
                "overload_alarm",
                "leakagecurr_alarm",
                "temp_dif_fault",
                "fire_alarm",
                "high_power_alarm",
                "self_test_alarm",
                "ov_cr",
                "unbalance_alarm",
                "ov_vol",
                "undervoltage_alarm",
                "miss_phase_alarm",
                "outage_alarm",
                "magnetism_alarm",
                "credit_alarm",
                "no_balance_alarm",
            ])
                .withDescription("Fault Alarm"),
            exposes.enum("relay_power_on_state", ea.STATE_SET, ["Off", "On", "Restore"]).withDescription("Relay Power-On State Setting"),
        ],
        meta: {
            tuyaDatapoints: [
                [1, "energy", tuya.valueConverter.divideBy100],
                [6, null, tuya.valueConverter.phaseVariant2],
                [
                    9,
                    "fault",
                    tuya.valueConverterBasic.lookup({
                        clear: 0,
                        short_circuit_alarm: 1 << 0,
                        surge_alarm: 1 << 1,
                        overload_alarm: 1 << 2,
                        leakagecurr_alarm: 1 << 3,
                        temp_dif_fault: 1 << 4,
                        fire_alarm: 1 << 5,
                        high_power_alarm: 1 << 6,
                        self_test_alarm: 1 << 7,
                        ov_cr: 1 << 8,
                        unbalance_alarm: 1 << 9,
                        ov_vol: 1 << 10,
                        undervoltage_alarm: 1 << 11,
                        miss_phase_alarm: 1 << 12,
                        outage_alarm: 1 << 13,
                        magnetism_alarm: 1 << 14,
                        credit_alarm: 1 << 15,
                        no_balance_alarm: 1 << 16,
                    }),
                ],
                [11, "switch_prepayment", tuya.valueConverter.onOff],
                [12, "clear_energy", tuya.valueConverter.onOff],
                [13, "balance_energy", tuya.valueConverter.divideBy100],
                [14, "charge_energy", tuya.valueConverter.divideBy100],
                [15, "leakage_current", tuya.valueConverter.raw],
                [16, "state", tuya.valueConverter.onOff],
                [17, null, tuya.valueConverter.threshold_2],
                [17, "leakage_threshold", tuya.valueConverter.threshold_2],
                [17, "leakage_breaker", tuya.valueConverter.threshold_2],
                [17, "high_temperature_threshold", tuya.valueConverter.threshold_2],
                [17, "high_temperature_breaker", tuya.valueConverter.threshold_2],
                [18, null, tuya.valueConverter.threshold_3],
                [18, "over_current_threshold", tuya.valueConverter.threshold_3],
                [18, "over_current_breaker", tuya.valueConverter.threshold_3],
                [18, "over_voltage_threshold", tuya.valueConverter.threshold_3],
                [18, "over_voltage_breaker", tuya.valueConverter.threshold_3],
                [18, "under_voltage_threshold", tuya.valueConverter.threshold_3],
                [18, "under_voltage_breaker", tuya.valueConverter.threshold_3],
                [102, "recover_count", tuya.valueConverter.raw],
                [103, "temperature", tuya.valueConverter.raw],
                [104, "recover_enable", tuya.valueConverter.onOff],
                [105, "countdown", tuya.valueConverter.countdown],
                [106, "cycle_time", tuya.valueConverter.raw],
                [107, "leakage_delay", tuya.valueConverter.raw],
                [110, "reverse_energy", tuya.valueConverter.divideBy100],
                [119, "power_on_delay", tuya.valueConverter.raw],
                [124, "alarm_over_current_count", tuya.valueConverter.raw],
                [125, "alarm_low_current_count", tuya.valueConverter.raw],
                [127, "status", tuya.valueConverter.raw],
                [134, "relay_power_on_state", tuya.valueConverterBasic.lookup({ Off: 0, On: 1, Restore: 2 })],
            ],
        },
    },{
        fingerprint: tuya.fingerprint("TS0601", ["_TZE204_davzgqq0"]),
        model: "EAYCBM-Z-1P",
        vendor: "EARU",
        description: "Smart circuit breaker with energy metering",
        // The 2P variant only reports DP 17/18 when queried
        extend: [tuya.modernExtend.tuyaBase({ dp: true, queryOnConfigure: true, queryOnDeviceAnnounce: true })],
        exposes: [
            tuya.exposes.switch(),
            e.energy(),
            e.power(),
            e.voltage(),
            e.current(),
            e.binary("over_current_breaker", ea.STATE_SET, "ON", "OFF").withDescription("Switch off when current exceeds the threshold"),
            e
                .numeric("over_current_threshold", ea.STATE_SET)
                .withUnit("A")
                .withValueMin(1)
                .withValueMax(63)
                .withValueStep(1)
                .withDescription("Overcurrent threshold"),
            e.binary("over_voltage_breaker", ea.STATE_SET, "ON", "OFF").withDescription("Switch off when voltage exceeds the threshold"),
            e
                .numeric("over_voltage_threshold", ea.STATE_SET)
                .withUnit("V")
                .withValueMin(230)
                .withValueMax(300)
                .withValueStep(1)
                .withDescription("Overvoltage threshold"),
            e.binary("under_voltage_breaker", ea.STATE_SET, "ON", "OFF").withDescription("Switch off when voltage drops below the threshold"),
            e
                .numeric("under_voltage_threshold", ea.STATE_SET)
                .withUnit("V")
                .withValueMin(80)
                .withValueMax(220)
                .withValueStep(1)
                .withDescription("Undervoltage threshold"),
            // Reported by both variants but not writable (the device ignores DP 17 writes)
            e.binary("leakage_breaker", ea.STATE, "ON", "OFF").withDescription("Residual current protection enabled (EAYCBM-Z-2P with RCD only)"),
            e.numeric("leakage_threshold", ea.STATE).withUnit("mA").withDescription("Residual current trip threshold (EAYCBM-Z-2P with RCD only)"),
            e.text("breaker_id", ea.STATE).withDescription("Breaker identifier"),
        ],
        meta: {
            tuyaDatapoints: [
                [1, "energy", tuya.valueConverter.divideBy100],
                [6, null, tuya.valueConverter.phaseVariant2],
                [16, "state", tuya.valueConverter.onOff],
                [17, null, tuya.valueConverterBasic.thresholdBlocks([[4, "leakage"]])],
                [18, null, eaycbmThresholds],
                [18, "over_current_breaker", eaycbmThresholds],
                [18, "over_current_threshold", eaycbmThresholds],
                [18, "over_voltage_breaker", eaycbmThresholds],
                [18, "over_voltage_threshold", eaycbmThresholds],
                [18, "under_voltage_breaker", eaycbmThresholds],
                [18, "under_voltage_threshold", eaycbmThresholds],
                [19, "breaker_id", tuya.valueConverter.raw],
            ],
        },
        whiteLabel: [{ vendor: "EARU", model: "EAYCBM-Z-2P", description: "Smart circuit breaker with energy metering and RCD" }],
    },{
        fingerprint: tuya.fingerprint("TS0601", ["_TZE284_zofmmt9s"]),
        model: "ZSM-01",
        vendor: "Novato",
        description: "Curtain motor",
        extend: [tuya.modernExtend.tuyaBase({ dp: true })],
        exposes: [te.coverPosition(), te.motorDirection(), te.clickControl(), te.favoritePosition()],
        meta: {
            tuyaDatapoints: [
                [1, "state", tuya.valueConverter.coverAction],
                // DP9 = set position, DP8 = position report; DP9 first so writes go to it
                [9, "position", tuya.valueConverter.coverPosition],
                [8, "position", tuya.valueConverter.coverPosition],
                [11, "motor_direction", tuya.valueConverter.tubularMotorDirection],
                [19, "favorite_position", tuya.valueConverter.raw],
                [20, "click_control", tuya.valueConverter.clickControl],
            ],
        },
    },{
        fingerprint: tuya.fingerprint("TS0601", ["_TZE284_tdg4ckyh"]),
        model: "ZRF01",
        vendor: "Tuya",
        description: "Zigbee RF cloner with 8 slots",
        extend: [tuya.modernExtend.tuyaBase({ dp: true })],
        exposes: [
            e.illuminance(),
            e
                .binary("state", ea.STATE_SET, true, false)
                .withLabel("State")
                .withDescription("Enable RF learning mode. Must be enabled before 'Learn' can be pressed for any button."),
            e
                .binary("pack", ea.STATE_SET, true, false)
                .withLabel("Packet Mode")
                .withDescription("Enable for 'Long Packet' mode, Disable for 'Short Packet' mode."),
            ...Array.from({ length: 8 }, (_, i) => {
                const n = i + 1;
                return e
                    .enum(`button_${n}`, ea.STATE_SET, ["Learn", "Delete", "Saved"])
                    .withLabel(`Button ${n} Code Learning`)
                    .withDescription("Press 'Learn' to clone RF code. Press 'Delete' to clear RF code. 'Saved' gets enabled automatically after successful RF cloning.");
            }),
            ...Array.from({ length: 8 }, (_, i) => {
                const n = i + 1;
                return e
                    .enum(`start_${n}`, ea.SET, ["Transmit"])
                    .withLabel(`Button ${n} Code Transmit`)
                    .withDescription("Press 'Transmit' to send saved code.");
            }),
        ],
        meta: {
            tuyaDatapoints: [
                [117, "state", tuya.valueConverter.raw],
                [118, "pack", tuya.valueConverter.raw],
                [119, "illuminance", tuya.valueConverter.raw],
                [101, "button_1", tuya.valueConverterBasic.lookup({ Learn: tuya.enum(0), Delete: tuya.enum(2), Saved: tuya.enum(1) })],
                [102, "button_2", tuya.valueConverterBasic.lookup({ Learn: tuya.enum(0), Delete: tuya.enum(2), Saved: tuya.enum(1) })],
                [103, "button_3", tuya.valueConverterBasic.lookup({ Learn: tuya.enum(0), Delete: tuya.enum(2), Saved: tuya.enum(1) })],
                [104, "button_4", tuya.valueConverterBasic.lookup({ Learn: tuya.enum(0), Delete: tuya.enum(2), Saved: tuya.enum(1) })],
                [105, "button_5", tuya.valueConverterBasic.lookup({ Learn: tuya.enum(0), Delete: tuya.enum(2), Saved: tuya.enum(1) })],
                [106, "button_6", tuya.valueConverterBasic.lookup({ Learn: tuya.enum(0), Delete: tuya.enum(2), Saved: tuya.enum(1) })],
                [107, "button_7", tuya.valueConverterBasic.lookup({ Learn: tuya.enum(0), Delete: tuya.enum(2), Saved: tuya.enum(1) })],
                [108, "button_8", tuya.valueConverterBasic.lookup({ Learn: tuya.enum(0), Delete: tuya.enum(2), Saved: tuya.enum(1) })],
                [109, "start_1", tuya.valueConverterBasic.lookup({ Transmit: tuya.enum(0) })],
                [110, "start_2", tuya.valueConverterBasic.lookup({ Transmit: tuya.enum(0) })],
                [111, "start_3", tuya.valueConverterBasic.lookup({ Transmit: tuya.enum(0) })],
                [112, "start_4", tuya.valueConverterBasic.lookup({ Transmit: tuya.enum(0) })],
                [113, "start_5", tuya.valueConverterBasic.lookup({ Transmit: tuya.enum(0) })],
                [114, "start_6", tuya.valueConverterBasic.lookup({ Transmit: tuya.enum(0) })],
                [115, "start_7", tuya.valueConverterBasic.lookup({ Transmit: tuya.enum(0) })],
                [116, "start_8", tuya.valueConverterBasic.lookup({ Transmit: tuya.enum(0) })],
            ],
        },
    },{
        zigbeeModel: ["TS0204"],
        model: "TS0204",
        vendor: "Tuya",
        description: "Gas sensor",
        whiteLabel: [{ vendor: "Tesla Smart", model: "TSL-SEN-GAS" }],
        fromZigbee: [fz.ias_gas_alarm_1],
        toZigbee: [],
        exposes: [e.gas(), e.tamper()],
    },{
        zigbeeModel: ["TS020C"],
        model: "TS020C",
        vendor: "Tuya",
        description: "PIR sensor",
        fromZigbee: [fz.ias_occupancy_alarm_1, fz.battery, fzLocal.ts020cIlluminance],
        extend: [tuya.modernExtend.tuyaBase({ dp: true, queryOnDeviceAnnounce: true, queryOnConfigure: true })],
        exposes: [
            e.occupancy(),
            e.battery(),
            e.illuminance(),
            e
                .enum("sensitivity", ea.STATE_SET, ["low", "medium", "high"])
                .withDescription("PIR sensor sensitivity (refresh and update only while active)"),
            e
                .enum("hold_time", ea.STATE_SET, ["10", "30", "60", "120"])
                .withDescription("PIR keep time in seconds (refresh and update only while active)"),
            e
                .numeric("light_interval", ea.STATE_SET)
                .withValueMin(1)
                .withValueMax(720)
                .withValueStep(1)
                .withUnit("minutes")
                .withDescription("Brightness acquisition interval (refresh and update only while active)"),
        ],
        meta: {
            tuyaDatapoints: [
                [1, "occupancy", tuya.valueConverter.trueFalse0],
                [4, "battery", tuya.valueConverter.raw],
                [12, "illuminance", tuya.valueConverter.raw], // doesn't work, hence fzLocal.TS020C_illuminance
                [
                    101,
                    "sensitivity",
                    tuya.valueConverterBasic.lookup({
                        low: tuya.enum(0),
                        medium: tuya.enum(1),
                        high: tuya.enum(2),
                    }),
                ],
                [
                    102,
                    "hold_time",
                    tuya.valueConverterBasic.lookup({
                        "10": tuya.enum(0),
                        "30": tuya.enum(1),
                        "60": tuya.enum(2),
                        "120": tuya.enum(3),
                    }),
                ],
                [103, "light_interval", tuya.valueConverter.raw],
            ],
        },
    },{
        zigbeeModel: ["TS0205"],
        model: "TS0205",
        vendor: "Tuya",
        description: "Smoke sensor",
        whiteLabel: [
            { vendor: "Tesla Smart", model: "TSL-SEN-SMOKE" },
            { vendor: "Dongguan Daying Electornics Technology", model: "YG400A" },
            tuya.whitelabel("Tuya", "TS0205_smoke_2", "Optical smoke sensor (model YG500A on the PCB)", ["_TZ3210_up3pngle"]),
            tuya.whitelabel("Nedis", "ZBDS10WT", "Smoke sensor", ["_TYZB01_wqcac7lo"]),
        ],
        // Configure battery % fails
        // https://github.com/Koenkk/zigbee2mqtt/issues/22421
        extend: [
            m.battery({ percentageReporting: false }),
            m.iasZoneAlarm({
                zoneType: "smoke",
                zoneAttributes: ["alarm_1", "tamper"],
            }),
        ],
        configure: async (device, coordinatorEndpoint) => {
            if (device.manufacturerName === "_TZ3210_up3pngle") {
                // Required for this version
                // https://github.com/Koenkk/zigbee-herdsman-converters/pull/8004
                const endpoint = device.getEndpoint(1);
                await reporting.bind(endpoint, coordinatorEndpoint, ["genPowerCfg"]);
                await reporting.batteryPercentageRemaining(endpoint);
            }
        },
    },{
        zigbeeModel: ["TS0111"],
        model: "TS0111",
        vendor: "Tuya",
        description: "Socket",
        extend: [tuya.modernExtend.tuyaBase(), tuya.modernExtend.tuyaOnOff()],
    },{
        zigbeeModel: ["TS0218"],
        model: "TS0218",
        vendor: "Tuya",
        description: "Button",
        fromZigbee: [fz.command_emergency, fz.battery],
        exposes: [e.battery(), e.action(["click"])],
        toZigbee: [],
    },{
        fingerprint: [
            {
                manufacturerName: "Zbeacon",
                modelID: "TS0203",
                endpoints: [{ ID: 1, profileID: 260, deviceID: 770, inputClusters: [0, 3, 1, 32, 1026, 1029], outputClusters: [25] }],
            },
            {
                manufacturerName: "Zbeacon",
                modelID: "TS0202",
                endpoints: [{ ID: 1, profileID: 260, deviceID: 770, inputClusters: [0, 3, 1, 32, 1026, 1029], outputClusters: [25] }],
            },
        ],
        model: "ZC-W1",
        vendor: "iHseno",
        description: "Temperature & humidity sensor",
        extend: [m.temperature(), m.humidity(), m.battery()],
    },{
        zigbeeModel: ["TS0203", "AY-101Z"],
        model: "TS0203",
        vendor: "Tuya",
        description: "Door/window sensor",
        fromZigbee: [fz.ias_contact_alarm_1, fz.battery, fz.ias_contact_alarm_1_report],
        toZigbee: [],
        whiteLabel: [
            { vendor: "CR Smart Home", model: "TS0203" },
            { vendor: "Tuya", model: "iH-F001" },
            { vendor: "Tesla Smart", model: "TSL-SEN-DOOR" },
            { vendor: "Cleverio", model: "SS100" },
            {
                vendor: "AOYAN",
                model: "AY-101Z",
                description: "Door/window sensor",
                fingerprint: [{ modelID: "AY-101Z", manufacturerName: "AOYAN  " }],
            },
            tuya.whitelabel("Niceboy", "ORBIS Windows & Door Sensor", "Door sensor", ["_TZ3000_qrldbmfn"]),
            tuya.whitelabel("Tuya", "ZD06", "Door window sensor", ["_TZ3000_rcuyhwe3", "_TZ3000_996rpfy6"]),
            tuya.whitelabel("Tuya", "ZD08", "Door sensor", ["_TZ3000_7d8yme6f"]),
            tuya.whitelabel("Tuya", "MC500A", "Door sensor", ["_TZ3000_2mbfxlzr"]),
            tuya.whitelabel("Tuya", "19DZT", "Door sensor", ["_TZ3000_n2egfsli"]),
            tuya.whitelabel("Tuya", "DS04", "Door sensor", ["_TZ3000_yfekcy3n"]),
            tuya.whitelabel("Moes", "ZSS-JM-GWM-C-MS", "Smart door and window sensor", ["_TZ3000_decxrtwa"]),
            tuya.whitelabel("Moes", "ZSS-S01-GWM-C-MS", "Door/window alarm sensor", ["_TZ3000_8yhypbo7"]),
            tuya.whitelabel("Moes", "ZSS-X-GWM-C", "Door/window magnetic sensor", ["_TZ3000_gntwytxo"]),
            tuya.whitelabel("Luminea", "ZX-5232", "Smart door and window sensor", ["_TZ3000_4ugnzsli"]),
            tuya.whitelabel("QA", "QASD1", "Door sensor", ["_TZ3000_udyjylt7"]),
            tuya.whitelabel("Nous", "E3", "Door sensor", ["_TZ3000_v7chgqso"]),
            tuya.whitelabel("Woox", "R7047", "Smart Door & Window Sensor", ["_TZ3000_timx9ivq"]),
            tuya.whitelabel("Wing", "WZDA1", "Door sensor", ["_TZ3000_rid8lzvo"]),
            tuya.whitelabel("Mowe", "MW811D", "Door and window sensor", ["_TZ3000_0lvv1d5b"]),
        ],
        exposes: (device, options) => {
            const exps = [e.contact(), e.battery(), e.battery_voltage()];
            const noTamperModels = [
                // manufacturerName for models without a tamper sensor
                "_TZ3000_rcuyhwe3",
                "_TZ3000_996rpfy6", // Tuya ZD06
                "_TZ3000_2mbfxlzr", // Tuya MC500A
                "_TZ3000_n2egfsli", // Tuya 19DZT
                "_TZ3000_yfekcy3n", // Tuya DS04
                "_TZ3000_bpkijo14",
                "_TZ3000_gntwytxo", // Moes ZSS-X-GWM-C
                "_TZ3000_4ugnzsli", // Luminea ZX-5232
                "_TZ3000_timx9ivq", //Woox R7047
                "_TZ3000_t3vvhrmh",
            ];
            if (!device || !noTamperModels.includes(device.manufacturerName)) {
                exps.push(e.tamper());
            }
            const noBatteryLowModels = ["_TZ3000_26fmupbb", "_TZ3000_oxslv1c9", "_TZ3000_osu834un", "_TZ3000_timx9ivq"];
            if (!device || !noBatteryLowModels.includes(device.manufacturerName)) {
                exps.push(e.battery_low());
            }
            return exps;
        },
        meta: {
            battery: {
                // These sensors do send a Battery Percentage Remaining (0x0021)
                // value, but is usually incorrect. For example, a coin battery tested
                // with a load tester may show 80%, but report 2.5V / 1%. This voltage
                // calculation matches what ZHA does by default.
                // https://github.com/Koenkk/zigbee2mqtt/discussions/17337
                // https://github.com/zigpy/zha-device-handlers/blob/c6ed94a52a469e72b32ece2a92d528060c7fd034/zhaquirks/__init__.py#L195-L228
                voltageToPercentage: "3V_1500_2800",
            },
        },
        configure: async (device, coordinatorEndpoint) => {
            try {
                const endpoint = device.getEndpoint(1);
                await reporting.bind(endpoint, coordinatorEndpoint, ["genPowerCfg"]);
                await reporting.batteryPercentageRemaining(endpoint);
                await reporting.batteryVoltage(endpoint);
            }
            catch {
                /* Fails for some*/
            }
            const endpoint = device.getEndpoint(1);
            if (endpoint.binds.some((b) => b.cluster.name === "genPollCtrl")) {
                await endpoint.unbind("genPollCtrl", coordinatorEndpoint);
            }
        },
    },{
        fingerprint: tuya.fingerprint("TS0601", ["_TZE284_vuwtqx0t", "_TZE200_vuwtqx0t"]),
        model: "TS0601_water_valve",
        vendor: "Tuya",
        description: "Ultrasonic water meter valve",
        extend: [tuya.modernExtend.tuyaBase({ dp: true })],
        exposes: [
            e.switch().setAccess("state", ea.STATE_SET),
            e.numeric("water_consumed", ea.STATE).withUnit("L").withDescription("Total water consumption").withValueMin(0).withValueStep(0.001),
            e
                .numeric("reverse_water_consumed", ea.STATE)
                .withUnit("L")
                .withDescription("Total reverse water consumption")
                .withValueMin(0)
                .withValueStep(0.001),
            e.numeric("month_consumption", ea.STATE).withUnit("L").withDescription("month consumption").withValueMin(0).withValueStep(0.001),
            e.numeric("daily_consumption", ea.STATE).withUnit("L").withDescription("daily consumption").withValueMin(0).withValueStep(0.001),
            e.numeric("flow_rate", ea.STATE).withUnit("L/h").withDescription("Instantaneous water flow rate"),
            e.binary("auto_clean", ea.STATE_SET, "ON", "OFF").withDescription("Auto clean"),
            e.temperature(),
            e.battery_voltage(),
            e.text("meter_id", ea.STATE).withDescription("Meter identification number"),
            e.text("faults", ea.STATE).withDescription("Active fault status"),
            e.enum("report_period", ea.STATE_SET, ["1h", "2h", "3h", "4h", "6h", "8h", "12h", "24h"]).withDescription("Report period"),
        ],
        meta: {
            tuyaDatapoints: [
                [1, "water_consumed", tuya.valueConverter.raw],
                [
                    2,
                    "month_consumption",
                    {
                        from: (v) => {
                            const buf = Buffer.isBuffer(v) ? v : Buffer.from(v || []);
                            if (buf.length >= 8) {
                                const value = (buf.readUInt8(4) << 24) + (buf.readUInt8(5) << 16) + (buf.readUInt8(6) << 8) + buf.readUInt8(7);
                                return value;
                            }
                            return 0;
                        },
                    },
                ],
                [
                    3,
                    "daily_consumption",
                    {
                        from: (v) => {
                            const buf = Buffer.isBuffer(v) ? v : Buffer.from(v || []);
                            if (buf.length >= 8) {
                                const value = (buf.readUInt8(4) << 24) + (buf.readUInt8(5) << 16) + (buf.readUInt8(6) << 8) + buf.readUInt8(7);
                                return value;
                            }
                            return 0;
                        },
                    },
                ],
                [
                    4,
                    "report_period",
                    tuya.valueConverterBasic.lookup({
                        "1h": tuya.enum(0),
                        "2h": tuya.enum(1),
                        "3h": tuya.enum(2),
                        "4h": tuya.enum(3),
                        "6h": tuya.enum(4),
                        "8h": tuya.enum(5),
                        "12h": tuya.enum(6),
                        "24h": tuya.enum(7),
                    }),
                ],
                [
                    5,
                    "faults",
                    {
                        from: (value, meta) => {
                            const faults = [];
                            const faultMap = {
                                1: "battery_alarm",
                                2: "magnetism_alarm",
                                4: "cover_alarm",
                                8: "credit_alarm",
                                16: "switch_gaps_alarm",
                                32: "meter_body_alarm",
                                64: "abnormal_water_alarm",
                                128: "arrearage_alarm",
                                256: "overflow_alarm",
                                512: "revflow_alarm",
                                1024: "over_pre_alarm",
                                2048: "empty_pipe_alarm",
                                4096: "transducer_alarm",
                            };
                            if (value === 0) {
                                return "no_alarm";
                            }
                            for (const [bit, name] of Object.entries(faultMap)) {
                                if (value & Number.parseInt(bit, 10)) {
                                    faults.push(name);
                                }
                            }
                            // Return as comma-separated string
                            return faults.join(",");
                        },
                    },
                ],
                [13, "state", tuya.valueConverter.onOffNotStrict],
                [14, "auto_clean", tuya.valueConverter.onOff],
                [16, "meter_id", tuya.valueConverter.raw],
                [
                    18,
                    "reverse_water_consumed",
                    {
                        from: (value, meta) => {
                            const buffer = Buffer.from(value);
                            if (buffer.length >= 4) {
                                return buffer.readUInt32BE(0) / 1000;
                            }
                        },
                    },
                ],
                [
                    21,
                    "flow_rate",
                    {
                        from: (v) => {
                            const buf = Buffer.isBuffer(v) ? v : Buffer.from(v || []);
                            if (buf.length >= 4) {
                                const value = buf.readUInt32BE(0);
                                return value;
                            }
                            return 0;
                        },
                    },
                ],
                [22, "temperature", tuya.valueConverter.divideBy100],
                [26, "voltage", tuya.valueConverter.multiplyBy10],
            ],
        },
        // Optional: Add device-specific options
        options: [
            exposes.options.precision("water_consumed"),
            exposes.options.calibration("water_consumed"),
            exposes.options.precision("month_consumption"),
            exposes.options.calibration("month_consumption"),
            exposes.options.precision("daily_consumption"),
            exposes.options.calibration("daily_consumption"),
            exposes.options.precision("flow_rate"),
            exposes.options.calibration("flow_rate"),
            exposes.options.precision("reverse_water_consumed"),
            exposes.options.calibration("reverse_water_consumed"),
            exposes.options.precision("temperature"),
            exposes.options.calibration("temperature"),
        ],
    },{
        fingerprint: tuya.fingerprint("TS0601", ["_TZE200_jt50ea5d"]),
        model: "TS0601_heat_meter",
        vendor: "Tuya",
        description: "Ultrasonic heat meter",
        extend: [tuya.modernExtend.tuyaBase({ dp: true })],
        exposes: [
            e.numeric("water_consumed", ea.STATE).withUnit("m³").withDescription("Total water consumption").withValueMin(0).withValueStep(0.001),
            e
                .numeric("monthly_water_consumption", ea.STATE)
                .withUnit("m³")
                .withDescription("Monthly water consumption")
                .withValueMin(0)
                .withValueStep(0.001),
            e
                .numeric("daily_water_consumption", ea.STATE)
                .withUnit("m³")
                .withDescription("Daily water consumption")
                .withValueMin(0)
                .withValueStep(0.001),
            e.enum("report_period", ea.STATE_SET, ["1h", "2h", "3h", "4h", "6h", "8h", "12h", "24h", "48h", "72h"]).withDescription("Report period"),
            e.text("fault", ea.STATE).withDescription("Alarm event status"),
            e.binary("prepayment_switch", ea.STATE_SET, "ON", "OFF").withDescription("Cumulative metering switch"),
            e.numeric("cumulative_heat", ea.STATE).withUnit("kWh").withDescription("Cumulative heat").withValueMin(0).withValueStep(0.01),
            e.text("meter_id", ea.STATE).withDescription("Meter identification number"),
            e
                .numeric("instantaneous_flow_rate", ea.STATE)
                .withUnit("m³/h")
                .withDescription("Instantaneous flow rate")
                .withValueMin(0)
                .withValueStep(0.001),
            e
                .numeric("inlet_water_temperature", ea.STATE)
                .withUnit("°C")
                .withDescription("Inlet water temperature")
                .withValueMin(0)
                .withValueStep(0.01),
            e
                .numeric("outlet_water_temperature", ea.STATE)
                .withUnit("°C")
                .withDescription("Outlet water temperature")
                .withValueMin(0)
                .withValueStep(0.01),
            e.battery_voltage(),
        ],
        meta: {
            tuyaDatapoints: [
                // DP 1 - Cumulative Flow
                [1, "water_consumed", tuya.valueConverter.divideBy1000],
                // DP 2 - Monthly Water Consumption
                [2, "monthly_water_consumption", tuya.valueConverter.waterConsumption],
                // DP 3 - Daily Water Consumption
                [3, "daily_water_consumption", tuya.valueConverter.waterConsumption],
                // DP 4 - Report Period Setting
                [
                    4,
                    "report_period",
                    tuya.valueConverterBasic.lookup({
                        "1h": tuya.enum(0),
                        "2h": tuya.enum(1),
                        "3h": tuya.enum(2),
                        "4h": tuya.enum(3),
                        "6h": tuya.enum(4),
                        "8h": tuya.enum(5),
                        "12h": tuya.enum(6),
                        "24h": tuya.enum(7),
                        "48h": tuya.enum(8),
                        "72h": tuya.enum(9),
                    }),
                ],
                // DP 5 - Fault bitmap
                [
                    5,
                    "fault",
                    {
                        from: (value, meta) => {
                            const faults = [];
                            const faultMap = {
                                1: "battery_alarm",
                                2: "magnetism_alarm",
                                4: "cover_alarm",
                                8: "credit_alarm",
                                16: "switch_gaps_alarm",
                                32: "meter_body_alarm",
                                64: "abnormal_water_alarm",
                                128: "arrearage_alarm",
                                256: "overflow_alarm",
                                512: "revflow_alarm",
                                1024: "over_pre_alarm",
                                2048: "empty_pip_alarm",
                                4096: "transduce_alarm",
                            };
                            if (value === 0) {
                                return "OK";
                            }
                            for (const [bit, name] of Object.entries(faultMap)) {
                                if (value & Number.parseInt(bit, 10)) {
                                    faults.push(name);
                                }
                            }
                            return faults.join(", ");
                        },
                    },
                ],
                // DP 7 - Heat metering switch
                [7, "prepayment_switch", tuya.valueConverter.onOff],
                // DP 8 - Cumulative Heat
                [8, "cumulative_heat", tuya.valueConverter.divideBy100],
                // DP 16 - Meter ID
                [16, "meter_id", tuya.valueConverter.raw],
                // DP 19 - Instantaneous Flow Rate
                [
                    19,
                    "instantaneous_flow_rate",
                    {
                        from: (v) => {
                            const buf = Buffer.isBuffer(v) ? v : Buffer.from(v || []);
                            if (buf.length >= 4) {
                                const value = buf.readUInt32BE(0);
                                return value / 1000;
                            }
                            return 0;
                        },
                    },
                ],
                // DP 21 - Inlet Water Temperature
                [21, "inlet_water_temperature", tuya.valueConverter.divideBy100],
                // DP 22 - Outlet Water Temperature
                [22, "outlet_water_temperature", tuya.valueConverter.divideBy100],
                // DP 24 - Power Supply Voltage
                [24, "voltage", tuya.valueConverter.multiplyBy10],
            ],
        },
        options: [
            exposes.options.precision("cumulative_flow"),
            exposes.options.calibration("cumulative_flow"),
            exposes.options.precision("monthly_water_consumption"),
            exposes.options.calibration("monthly_water_consumption"),
            exposes.options.precision("daily_water_consumption"),
            exposes.options.calibration("daily_water_consumption"),
            exposes.options.precision("instantaneous_flow_rate"),
            exposes.options.calibration("instantaneous_flow_rate"),
            exposes.options.precision("cumulative_heat"),
            exposes.options.calibration("cumulative_heat"),
            exposes.options.precision("inlet_water_temperature"),
            exposes.options.calibration("inlet_water_temperature"),
            exposes.options.precision("outlet_water_temperature"),
            exposes.options.calibration("outlet_water_temperature"),
            exposes.options.precision("voltage"),
            exposes.options.calibration("voltage"),
        ],
    },{
        fingerprint: tuya.fingerprint("TS0601", ["_TZE284_ajlu4cud"]),
        model: "TS0601_water_meter",
        vendor: "Tuya",
        description: "Ultrasonic water meter",
        extend: [tuya.modernExtend.tuyaBase({ dp: true })],
        exposes: [
            e.numeric("water_consumed", ea.STATE).withUnit("m³").withDescription("Total water consumption").withValueMin(0).withValueStep(0.001),
            e.numeric("month_consumption", ea.STATE).withUnit("m³").withDescription("Monthly water consumption").withValueMin(0).withValueStep(0.001),
            e.numeric("daily_consumption", ea.STATE).withUnit("m³").withDescription("Daily water consumption").withValueMin(0).withValueStep(0.001),
            e.numeric("flow_rate", ea.STATE).withUnit("m³/h").withDescription("Instantaneous flow rate").withValueMin(0).withValueStep(0.001),
            e
                .numeric("reverse_water_consumed", ea.STATE)
                .withUnit("m³")
                .withDescription("Reverse water consumption")
                .withValueMin(0)
                .withValueStep(0.001),
            e.enum("report_period", ea.STATE_SET, ["1h", "2h", "3h", "4h", "6h", "8h", "12h", "24h"]).withDescription("Report period"),
            e.text("meter_id", ea.STATE).withDescription("Meter identification number"),
            e.temperature(),
            e.battery_voltage(),
            e.text("faults", ea.STATE).withDescription("Active fault status"),
        ],
        meta: {
            tuyaDatapoints: [
                [1, "water_consumed", tuya.valueConverter.divideBy1000],
                [
                    2,
                    "month_consumption",
                    {
                        from: (value, meta) => {
                            const buffer = Buffer.from(value);
                            if (buffer.length >= 8) {
                                try {
                                    const uintValue = buffer.slice(-4).readUInt32BE(0);
                                    return uintValue / 1000;
                                }
                                catch (_error) {
                                    return null;
                                }
                            }
                            return null;
                        },
                    },
                ],
                [
                    3,
                    "daily_consumption",
                    {
                        from: (value, meta) => {
                            const buffer = Buffer.from(value);
                            if (buffer.length >= 8) {
                                try {
                                    const uintValue = buffer.slice(-4).readUInt32BE(0);
                                    return uintValue / 1000;
                                }
                                catch (_error) {
                                    return null;
                                }
                            }
                            return null;
                        },
                    },
                ],
                [
                    21,
                    "flow_rate",
                    {
                        from: (value, meta) => {
                            const buffer = Buffer.from(value);
                            if (buffer.length >= 4) {
                                try {
                                    const uintValue = buffer.slice(-4).readUInt32BE(0);
                                    return uintValue / 1000;
                                }
                                catch (_error) {
                                    return null;
                                }
                            }
                            return null;
                        },
                    },
                ],
                [
                    4,
                    "report_period",
                    tuya.valueConverterBasic.lookup({
                        "1h": 0,
                        "2h": 1,
                        "3h": 2,
                        "4h": 3,
                        "6h": 4,
                        "8h": 5,
                        "12h": 6,
                        "24h": 7,
                    }),
                ],
                [
                    5,
                    "faults",
                    {
                        from: (value, meta) => {
                            const faults = [];
                            const faultMap = {
                                1: "battery_alarm",
                                2: "magnetism_alarm",
                                4: "cover_alarm",
                                8: "credit_alarm",
                                16: "switch_gaps_alarm",
                                32: "meter_body_alarm",
                                64: "abnormal_water_alarm",
                                128: "arrearage_alarm",
                                256: "overflow_alarm",
                                512: "revflow_alarm",
                                1024: "over_pre_alarm",
                                2048: "empty_pipe_alarm",
                                4096: "transducer_alarm",
                            };
                            if (value === 0) {
                                return "no_alarm";
                            }
                            for (const [bit, name] of Object.entries(faultMap)) {
                                if (value & Number.parseInt(bit, 10)) {
                                    faults.push(name);
                                }
                            }
                            // Return as comma-separated string
                            return faults.join(",");
                        },
                    },
                ],
                [16, "meter_id", tuya.valueConverter.raw],
                [
                    18,
                    "reverse_water_consumed",
                    {
                        from: (value, meta) => {
                            const buffer = Buffer.from(value);
                            if (buffer.length >= 4) {
                                try {
                                    const uintValue = buffer.readUInt32BE(0);
                                    return uintValue / 1000;
                                }
                                catch (_error) {
                                    return null;
                                }
                            }
                            return null;
                        },
                    },
                ],
                [22, "temperature", tuya.valueConverter.divideBy100],
                [26, "voltage", tuya.valueConverter.multiplyBy10],
            ],
        },
        options: [
            exposes.options.precision("water_consumed"),
            exposes.options.calibration("water_consumed"),
            exposes.options.precision("month_consumption"),
            exposes.options.calibration("month_consumption"),
            exposes.options.precision("daily_consumption"),
            exposes.options.calibration("daily_consumption"),
            exposes.options.precision("flow_rate"),
            exposes.options.calibration("flow_rate"),
            exposes.options.precision("reverse_water_consumed"),
            exposes.options.calibration("reverse_water_consumed"),
            exposes.options.precision("temperature"),
            exposes.options.calibration("temperature"),
        ],
    },{
        fingerprint: tuya.fingerprint("TS0601", ["_TZE204_zpvusbtv", "_TZE284_zpvusbtv"]),
        model: "ZN2S-RS02E",
        vendor: "Tuya",
        description: "Two gang switch with colored backlight modes",
        extend: [tuya.modernExtend.tuyaBase({ dp: true }), m.deviceEndpoints({ endpoints: { l1: 1, l2: 1 } })],
        exposes: [
            tuya.exposes.switch().withDescription("All switches"),
            tuya.exposes.switch().withEndpoint("l1"),
            tuya.exposes.switch().withEndpoint("l2"),
            e.binary("backlight_switch", ea.STATE_SET, "ON", "OFF").withDescription("Backlight master switch"),
            e.numeric("backlight", ea.STATE_SET).withValueMin(0).withValueMax(100).withUnit("%").withDescription("Backlight brightness percentage"),
            e.enum("indicator_mode", ea.STATE_SET, ["off", "on_off_status", "switch_position"]).withDescription("LED indicator mode"),
            e.power_on_behavior().withAccess(ea.STATE_SET),
            e.binary("child_lock", ea.STATE_SET, "ON", "OFF").withDescription("Child lock"),
            e
                .enum("on_color", ea.STATE_SET, ["red", "blue", "green", "white", "yellow", "magenta", "cyan", "warm_white", "warm_yellow"])
                .withDescription("ON color"),
            e
                .enum("off_color", ea.STATE_SET, ["red", "blue", "green", "white", "yellow", "magenta", "cyan", "warm_white", "warm_yellow"])
                .withDescription("OFF color"),
            e.numeric("countdown_l1", ea.STATE_SET).withUnit("s").withDescription("Countdown for l1").withValueMin(0).withValueMax(86400),
            e.numeric("countdown_l2", ea.STATE_SET).withUnit("s").withDescription("Countdown for l2").withValueMin(0).withValueMax(86400),
        ],
        meta: {
            multiEndpoint: true,
            tuyaDatapoints: [
                [13, "state", tuya.valueConverter.onOff],
                [1, "state_l1", tuya.valueConverter.onOff],
                [2, "state_l2", tuya.valueConverter.onOff],
                [7, "countdown_l1", tuya.valueConverter.countdown],
                [8, "countdown_l2", tuya.valueConverter.countdown],
                [14, "power_on_behavior", tuya.valueConverter.powerOnBehaviorEnum],
                [
                    15,
                    "indicator_mode",
                    tuya.valueConverterBasic.lookup({
                        off: tuya.enum(0),
                        on_off_status: tuya.enum(1),
                        switch_position: tuya.enum(2),
                    }),
                ],
                [16, "backlight_switch", tuya.valueConverter.onOff],
                [101, "child_lock", tuya.valueConverter.onOff],
                [102, "backlight", tuya.valueConverter.raw],
                [
                    103,
                    "on_color",
                    tuya.valueConverterBasic.lookup({
                        red: tuya.enum(0),
                        blue: tuya.enum(1),
                        green: tuya.enum(2),
                        white: tuya.enum(3),
                        yellow: tuya.enum(4),
                        magenta: tuya.enum(5),
                        cyan: tuya.enum(6),
                        warm_white: tuya.enum(7),
                        warm_yellow: tuya.enum(8),
                    }),
                ],
                [
                    104,
                    "off_color",
                    tuya.valueConverterBasic.lookup({
                        red: tuya.enum(0),
                        blue: tuya.enum(1),
                        green: tuya.enum(2),
                        white: tuya.enum(3),
                        yellow: tuya.enum(4),
                        magenta: tuya.enum(5),
                        cyan: tuya.enum(6),
                        warm_white: tuya.enum(7),
                        warm_yellow: tuya.enum(8),
                    }),
                ],
            ],
        },
    },{
        fingerprint: tuya.fingerprint("TS0601", ["_TZE204_rkbxtclc"]),
        model: "TS0601_3gang_rkbxtclc",
        vendor: "Tuya",
        description: "Three gang smart switch with colored backlight modes",
        extend: [tuya.modernExtend.tuyaBase({ dp: true }), m.deviceEndpoints({ endpoints: { l1: 1, l2: 1, l3: 1 } })],
        exposes: [
            tuya.exposes.switch().withDescription("All switches"),
            tuya.exposes.switch().withEndpoint("l1"),
            tuya.exposes.switch().withEndpoint("l2"),
            tuya.exposes.switch().withEndpoint("l3"),
            e.binary("backlight_switch", ea.STATE_SET, "ON", "OFF").withDescription("Backlight master switch"),
            e.numeric("backlight", ea.STATE_SET).withValueMin(0).withValueMax(100).withUnit("%").withDescription("Backlight brightness percentage"),
            e.enum("indicator_mode", ea.STATE_SET, ["off", "on_off_status", "switch_position"]).withDescription("LED indicator mode"),
            e.power_on_behavior().withAccess(ea.STATE_SET),
            e.binary("child_lock", ea.STATE_SET, "ON", "OFF").withDescription("Child lock"),
            e
                .enum("on_color", ea.STATE_SET, ["red", "blue", "green", "white", "yellow", "magenta", "cyan", "warm_white", "warm_yellow"])
                .withDescription("ON color"),
            e
                .enum("off_color", ea.STATE_SET, ["red", "blue", "green", "white", "yellow", "magenta", "cyan", "warm_white", "warm_yellow"])
                .withDescription("OFF color"),
            e.numeric("countdown_l1", ea.STATE_SET).withUnit("s").withDescription("Countdown for l1").withValueMin(0).withValueMax(86400),
            e.numeric("countdown_l2", ea.STATE_SET).withUnit("s").withDescription("Countdown for l2").withValueMin(0).withValueMax(86400),
            e.numeric("countdown_l3", ea.STATE_SET).withUnit("s").withDescription("Countdown for l3").withValueMin(0).withValueMax(86400),
        ],
        meta: {
            multiEndpoint: true,
            tuyaDatapoints: [
                [13, "state", tuya.valueConverter.onOff],
                [1, "state_l1", tuya.valueConverter.onOff],
                [2, "state_l2", tuya.valueConverter.onOff],
                [3, "state_l3", tuya.valueConverter.onOff],
                [7, "countdown_l1", tuya.valueConverter.countdown],
                [8, "countdown_l2", tuya.valueConverter.countdown],
                [9, "countdown_l3", tuya.valueConverter.countdown],
                [14, "power_on_behavior", tuya.valueConverter.powerOnBehaviorEnum],
                [
                    15,
                    "indicator_mode",
                    tuya.valueConverterBasic.lookup({
                        off: tuya.enum(0),
                        on_off_status: tuya.enum(1),
                        switch_position: tuya.enum(2),
                    }),
                ],
                [16, "backlight_switch", tuya.valueConverter.onOff],
                [101, "child_lock", tuya.valueConverter.onOff],
                [102, "backlight", tuya.valueConverter.raw],
                [
                    103,
                    "on_color",
                    tuya.valueConverterBasic.lookup({
                        red: tuya.enum(0),
                        blue: tuya.enum(1),
                        green: tuya.enum(2),
                        white: tuya.enum(3),
                        yellow: tuya.enum(4),
                        magenta: tuya.enum(5),
                        cyan: tuya.enum(6),
                        warm_white: tuya.enum(7),
                        warm_yellow: tuya.enum(8),
                    }),
                ],
                [
                    104,
                    "off_color",
                    tuya.valueConverterBasic.lookup({
                        red: tuya.enum(0),
                        blue: tuya.enum(1),
                        green: tuya.enum(2),
                        white: tuya.enum(3),
                        yellow: tuya.enum(4),
                        magenta: tuya.enum(5),
                        cyan: tuya.enum(6),
                        warm_white: tuya.enum(7),
                        warm_yellow: tuya.enum(8),
                    }),
                ],
            ],
        },
    },{
        fingerprint: tuya.fingerprint("TS0601", ["_TZE204_7ytnacie", "_TZE204_hewlydpz"]),
        model: "TS0601_4gang_7ytnacie",
        vendor: "Tuya",
        description: "Four gang smart switch with colored backlight modes",
        extend: [tuya.modernExtend.tuyaBase({ dp: true })],
        exposes: [
            tuya.exposes.switch().withDescription("All switches"),
            tuya.exposes.switch().withEndpoint("l1"),
            tuya.exposes.switch().withEndpoint("l2"),
            tuya.exposes.switch().withEndpoint("l3"),
            tuya.exposes.switch().withEndpoint("l4"),
            e.binary("backlight_switch", ea.STATE_SET, "ON", "OFF").withDescription("Backlight master switch"),
            e.numeric("backlight", ea.STATE_SET).withValueMin(0).withValueMax(100).withUnit("%").withDescription("Backlight brightness percentage"),
            e.enum("indicator_mode", ea.STATE_SET, ["off", "on_off_status", "switch_position"]).withDescription("LED indicator mode"),
            e.power_on_behavior().withAccess(ea.STATE_SET),
            e.binary("child_lock", ea.STATE_SET, "ON", "OFF").withDescription("Child lock"),
            e
                .enum("on_color", ea.STATE_SET, ["red", "blue", "green", "white", "yellow", "magenta", "cyan", "warm_white", "warm_yellow"])
                .withDescription("ON color"),
            e
                .enum("off_color", ea.STATE_SET, ["red", "blue", "green", "white", "yellow", "magenta", "cyan", "warm_white", "warm_yellow"])
                .withDescription("OFF color"),
            e.numeric("countdown_l1", ea.STATE_SET).withUnit("s").withDescription("Countdown for l1").withValueMin(0).withValueMax(86400),
            e.numeric("countdown_l2", ea.STATE_SET).withUnit("s").withDescription("Countdown for l2").withValueMin(0).withValueMax(86400),
            e.numeric("countdown_l3", ea.STATE_SET).withUnit("s").withDescription("Countdown for l3").withValueMin(0).withValueMax(86400),
            e.numeric("countdown_l4", ea.STATE_SET).withUnit("s").withDescription("Countdown for l4").withValueMin(0).withValueMax(86400),
        ],
        meta: {
            multiEndpoint: true,
            tuyaDatapoints: [
                [13, "state", tuya.valueConverter.onOff],
                [1, "state_l1", tuya.valueConverter.onOff],
                [2, "state_l2", tuya.valueConverter.onOff],
                [3, "state_l3", tuya.valueConverter.onOff],
                [4, "state_l4", tuya.valueConverter.onOff],
                [7, "countdown_l1", tuya.valueConverter.countdown],
                [8, "countdown_l2", tuya.valueConverter.countdown],
                [9, "countdown_l3", tuya.valueConverter.countdown],
                [10, "countdown_l4", tuya.valueConverter.countdown],
                [14, "power_on_behavior", tuya.valueConverter.powerOnBehaviorEnum],
                [
                    15,
                    "indicator_mode",
                    tuya.valueConverterBasic.lookup({
                        off: tuya.enum(0),
                        on_off_status: tuya.enum(1),
                        switch_position: tuya.enum(2),
                    }),
                ],
                [16, "backlight_switch", tuya.valueConverter.onOff],
                [101, "child_lock", tuya.valueConverter.onOff],
                [102, "backlight", tuya.valueConverter.raw],
                [
                    103,
                    "on_color",
                    tuya.valueConverterBasic.lookup({
                        red: tuya.enum(0),
                        blue: tuya.enum(1),
                        green: tuya.enum(2),
                        white: tuya.enum(3),
                        yellow: tuya.enum(4),
                        magenta: tuya.enum(5),
                        cyan: tuya.enum(6),
                        warm_white: tuya.enum(7),
                        warm_yellow: tuya.enum(8),
                    }),
                ],
                [
                    104,
                    "off_color",
                    tuya.valueConverterBasic.lookup({
                        red: tuya.enum(0),
                        blue: tuya.enum(1),
                        green: tuya.enum(2),
                        white: tuya.enum(3),
                        yellow: tuya.enum(4),
                        magenta: tuya.enum(5),
                        cyan: tuya.enum(6),
                        warm_white: tuya.enum(7),
                        warm_yellow: tuya.enum(8),
                    }),
                ],
            ],
        },
    },{
        fingerprint: tuya.fingerprint("TS0203", ["_TZ3210_jowhpxop"]),
        model: "TS0203_1",
        vendor: "Tuya",
        description: "Door sensor with scene switch",
        fromZigbee: [fz.ias_contact_alarm_1, fz.battery, fz.ias_contact_alarm_1_report],
        extend: [tuya.modernExtend.tuyaBase({ dp: true })],
        exposes: [e.action(["single", "double", "hold"]), e.contact(), e.battery_low(), e.tamper(), e.battery(), e.battery_voltage()],
        meta: {
            tuyaDatapoints: [[101, "action", tuya.valueConverterBasic.lookup({ single: 0, double: 1, hold: 2 })]],
        },
        whiteLabel: [tuya.whitelabel("Linkoze", "LKDSZ001", "Door sensor with scene switch", ["_TZ3210_jowhpxop"])],
    },{
        fingerprint: tuya.fingerprint("TS0203", ["_TZ3000_pjb1ua0m"]),
        model: "C3007",
        vendor: "Tuya",
        description: "Pressure pad sensor",
        extend: [
            m.iasZoneAlarm({
                zoneType: "pressure",
                zoneAttributes: ["alarm_1", "battery_low"],
            }),
            m.battery({ voltage: true }),
        ],
    },{
        fingerprint: tuya.fingerprint("TS0021", ["_TZ3210_3ulg9kpo"]),
        model: "LKWSZ211",
        vendor: "Linkoze",
        description: "Scene remote with 2 keys",
        extend: [tuya.modernExtend.tuyaBase({ dp: true })],
        exposes: [
            e.battery(),
            e.action(["button_1_single", "button_1_double", "button_1_hold", "button_2_single", "button_2_double", "button_2_hold"]),
        ],
        meta: {
            tuyaDatapoints: [
                [
                    1,
                    "action",
                    tuya.valueConverterBasic.lookup({
                        button_1_single: tuya.enum(0),
                        button_1_double: tuya.enum(1),
                        button_1_hold: tuya.enum(2),
                    }),
                ],
                [
                    2,
                    "action",
                    tuya.valueConverterBasic.lookup({
                        button_2_single: tuya.enum(0),
                        button_2_double: tuya.enum(1),
                        button_2_hold: tuya.enum(2),
                    }),
                ],
                [10, "battery", tuya.valueConverter.raw],
            ],
        },
    },{
        fingerprint: tuya.fingerprint("TS0601", [
            "_TZE200_bq5c8xfe",
            "_TZE200_bjawzodf",
            "_TZE200_qyflbnbj",
            "_TZE200_44af8vyi",
            "_TZE200_zl1kmjqx",
            "_TZE204_qyflbnbj",
            "_TZE284_qyflbnbj",
        ]),
        model: "TS0601_temperature_humidity_sensor_1",
        vendor: "Tuya",
        description: "Temperature & humidity sensor",
        fromZigbee: [legacy.fromZigbee.tuya_temperature_humidity_sensor],
        toZigbee: [],
        exposes: (device, options) => {
            const exps = [e.temperature(), e.humidity(), e.battery()];
            if (!device ||
                device.manufacturerName === "_TZE200_qyflbnbj" ||
                device.manufacturerName === "_TZE204_qyflbnbj" ||
                device.manufacturerName === "_TZE284_qyflbnbj") {
                exps.push(e.battery_low());
                exps.push(e.enum("battery_level", ea.STATE, ["low", "middle", "high"]).withDescription("Battery level state"));
            }
            return exps;
        },
    },{
        fingerprint: tuya.fingerprint("TS0601", ["_TZE284_gnpflcoq"]),
        model: "TS0601_TZE284_gnpflcoq",
        vendor: "Tuya",
        description: "4-in-1 mmWave presence sensor",
        extend: [tuya.modernExtend.tuyaBase({ dp: true })],
        exposes: [
            e.presence(),
            e.illuminance(),
            e.temperature(),
            e.humidity(),
            e.battery(),
            e.enum("sensitivity", ea.STATE_SET, ["low", "middle", "high"]).withDescription("Radar sensitivity"),
            e.numeric("fading_time", ea.STATE_SET).withValueMin(10).withValueMax(180).withUnit("s").withDescription("Delay before vacant"),
        ],
        meta: {
            tuyaDatapoints: [
                [1, "presence", tuya.valueConverter.trueFalse0],
                [4, "battery", tuya.valueConverter.raw],
                [7, "temperature", tuya.valueConverter.divideBy10],
                [8, "humidity", tuya.valueConverter.raw],
                [9, "sensitivity", tuya.valueConverterBasic.lookup({ low: tuya.enum(0), middle: tuya.enum(1), high: tuya.enum(2) })],
                [11, "illuminance", tuya.valueConverter.raw],
                [12, "fading_time", tuya.valueConverter.raw],
            ],
        },
    },{
        fingerprint: tuya.fingerprint("TS0601", ["_TZE200_mfamvsdb"]),
        model: "F00MB00-04-1",
        vendor: "FORIA",
        description: "4 scenes switch",
        extend: [
            tuya.modernExtend.tuyaMagicPacket(),
            tuya.modernExtend.combineActions([
                tuya.modernExtend.dpAction({ dp: 1, lookup: { scene_1: 0 } }),
                tuya.modernExtend.dpAction({ dp: 2, lookup: { scene_2: 0 } }),
                tuya.modernExtend.dpAction({ dp: 3, lookup: { scene_3: 0 } }),
                tuya.modernExtend.dpAction({ dp: 4, lookup: { scene_4: 0 } }),
            ]),
            tuya.modernExtend.dpBinary({
                name: "vibration",
                dp: 0x6c,
                type: tuya.dataTypes.enum,
                valueOn: ["ON", 1],
                valueOff: ["OFF", 0],
                description: "Enable vibration",
            }),
            tuya.modernExtend.dpBinary({
                name: "approach",
                dp: 0x6b,
                type: tuya.dataTypes.enum,
                valueOn: ["ON", 1],
                valueOff: ["OFF", 0],
                description: "Enable approach detection",
            }),
            tuya.modernExtend.dpBinary({
                name: "illumination",
                dp: 0x6a,
                type: tuya.dataTypes.enum,
                valueOn: ["ON", 1],
                valueOff: ["OFF", 0],
                description: "Enable illumination detection",
            }),
            tuya.modernExtend.dpBinary({
                name: "backlight",
                dp: 0x69,
                type: tuya.dataTypes.enum,
                valueOn: ["ON", 1],
                valueOff: ["OFF", 0],
                description: "Enable backlight",
            }),
        ],
    },{
        fingerprint: tuya.fingerprint("TS0601", ["_TZE200_dhke3p9w", "_TZE284_dhke3p9w"]),
        model: "F00YK04-18-1",
        vendor: "FORIA",
        description: "18 scenes remote",
        extend: [
            tuya.modernExtend.tuyaMagicPacket(),
            tuya.modernExtend.combineActions([
                tuya.modernExtend.dpAction({ dp: 1, lookup: { scene_1: 0 } }),
                tuya.modernExtend.dpAction({ dp: 2, lookup: { scene_2: 0 } }),
                tuya.modernExtend.dpAction({ dp: 3, lookup: { scene_3: 0 } }),
                tuya.modernExtend.dpAction({ dp: 4, lookup: { scene_4: 0 } }),
                tuya.modernExtend.dpAction({ dp: 5, lookup: { scene_5: 0 } }),
                tuya.modernExtend.dpAction({ dp: 6, lookup: { scene_6: 0 } }),
                tuya.modernExtend.dpAction({ dp: 7, lookup: { scene_7: 0 } }),
                tuya.modernExtend.dpAction({ dp: 8, lookup: { scene_8: 0 } }),
                tuya.modernExtend.dpAction({ dp: 9, lookup: { scene_9: 0 } }),
                tuya.modernExtend.dpAction({ dp: 10, lookup: { scene_10: 0 } }),
                tuya.modernExtend.dpAction({ dp: 11, lookup: { scene_11: 0 } }),
                tuya.modernExtend.dpAction({ dp: 12, lookup: { scene_12: 0 } }),
                tuya.modernExtend.dpAction({ dp: 13, lookup: { scene_13: 0 } }),
                tuya.modernExtend.dpAction({ dp: 14, lookup: { scene_14: 0 } }),
                tuya.modernExtend.dpAction({ dp: 15, lookup: { scene_15: 0 } }),
                tuya.modernExtend.dpAction({ dp: 16, lookup: { scene_16: 0 } }),
                tuya.modernExtend.dpAction({ dp: 101, lookup: { scene_17: 0 } }),
                tuya.modernExtend.dpAction({ dp: 102, lookup: { scene_18: 0 } }),
            ]),
        ],
    },{
        fingerprint: tuya.fingerprint("TS0601", [
            "_TZE200_yjjdcqsq",
            "_TZE284_9yapgbuv",
            "_TZE200_9yapgbuv",
            "_TZE200_utkemkbs",
            "_TZE204_utkemkbs",
            "_TZE284_utkemkbs",
            "_TZE204_9yapgbuv",
            "_TZE204_upagmta9",
            "_TZE200_cirvgep4",
            "_TZE204_d7lpruvi",
            "_TZE200_upagmta9",
            "_TZE204_yjjdcqsq",
            "_TZE204_jygvp6fk",
            "_TZE204_cirvgep4",
            "_TZE284_yjjdcqsq",
            "_TZE200_d7lpruvi",
            "_TZE284_hdyjyqjm",
            "_TZE284_d7lpruvi",
            "_TZE284_upagmta9",
            "_TZE204_ksz749x8",
            "_TZE204_1wnh8bqp",
            "_TZE284_1wnh8bqp",
            "_TZE284_ksz749x8",
            "_TZE204_kwi6bbk4",
        ]),
        model: "TS0601_temperature_humidity_sensor_2",
        vendor: "Tuya",
        description: "Temperature and humidity sensor",
        extend: [
            tuya.modernExtend.tuyaBase({
                dp: true,
                queryOnDeviceAnnounce: true,
                queryOnConfigure: true,
                timeStart: "1970",
            }),
        ],
        exposes: [e.temperature(), e.humidity(), tuya.exposes.batteryState(), tuya.exposes.temperatureUnit()],
        meta: {
            tuyaDatapoints: [
                [1, "temperature", tuya.valueConverter.divideBy10],
                [2, "humidity", tuya.valueConverter.raw],
                [3, "battery_state", tuya.valueConverter.batteryState],
                [9, "temperature_unit", tuya.valueConverter.temperatureUnitEnum],
            ],
        },
        whiteLabel: [
            tuya.whitelabel("Tuya", "ZTH01", "Temperature and humidity sensor", ["_TZE200_yjjdcqsq", "_TZE204_yjjdcqsq", "_TZE284_yjjdcqsq"]),
            tuya.whitelabel("Tuya", "SZTH02", "Temperature and humidity sensor", ["_TZE200_utkemkbs", "_TZE204_utkemkbs", "_TZE284_utkemkbs"]),
            tuya.whitelabel("Tuya", "ZTH02", "Temperature and humidity sensor", ["_TZE200_9yapgbuv", "_TZE204_9yapgbuv", "_TZE284_ksz749x8"]),
            tuya.whitelabel("Tuya", "ZTH05", "Temperature and humidity sensor", ["_TZE204_upagmta9", "_TZE200_upagmta9", "_TZE284_upagmta9"]),
            tuya.whitelabel("Tuya", "ZTH08-E", "Temperature and humidity sensor", ["_TZE200_cirvgep4", "_TZE204_cirvgep4"]),
            tuya.whitelabel("Tuya", "ZTH08", "Temperature and humidity sensor", ["_TZE204_d7lpruvi", "_TZE284_d7lpruvi", "_TZE284_hdyjyqjm"]),
            tuya.whitelabel("Tuya", "ZTH13", "Temperature and humidity sensor", ["_TZE204_kwi6bbk4"]),
        ],
    },{
        fingerprint: tuya.fingerprint("TS0601", ["_TZE200_s1xgth2u", "_TZE200_t3xd7l44", "_TZE284_kdqrazmy"]),
        model: "TS0601_temperature_humidity_sensor_3",
        vendor: "Tuya",
        description: "Temperature & humidity sensor",
        extend: [tuya.modernExtend.tuyaBase({ dp: true, forceTimeUpdates: true, queryOnConfigure: true, timeStart: "1970" })],
        exposes: [e.temperature(), e.humidity(), e.battery(), tuya.exposes.temperatureUnit()],
        meta: {
            tuyaDatapoints: [
                [1, "temperature", tuya.valueConverter.divideBy10],
                [2, "humidity", tuya.valueConverter.raw],
                [4, "battery", tuya.valueConverter.raw], // maybe?
                [9, "temperature_unit", tuya.valueConverter.temperatureUnitEnum],
                [19, "temperature_sensitivity", tuya.valueConverter.raw], // maybe? commented this out for now
            ],
        },
        whiteLabel: [tuya.whitelabel("Tuya", "TZE200_t3xd7l44", "Temperature and humidity sensor with clock", ["_TZE200_t3xd7l44"])],
    },{
        fingerprint: tuya.fingerprint("TS0601", ["_TZE284_9ern5sfh"]),
        model: "TS0601_temperature_humidity_sensor_4",
        vendor: "Tuya",
        description: "Temperature & humidity sensor",
        extend: [tuya.modernExtend.tuyaBase({ dp: true, forceTimeUpdates: true, queryOnConfigure: true })],
        exposes: [e.temperature(), e.humidity(), e.battery(), tuya.exposes.temperatureUnit()],
        meta: {
            tuyaDatapoints: [
                [1, "temperature", tuya.valueConverter.divideBy10],
                [2, "humidity", tuya.valueConverter.divideBy10],
                [4, "battery", tuya.valueConverter.raw],
                [9, "temperature_unit", tuya.valueConverter.temperatureUnitEnum],
                [19, "temperature_sensitivity", tuya.valueConverter.raw],
            ],
        },
    },{
        fingerprint: tuya.fingerprint("TS0601", [
            "_TZE200_vvmbj46n",
            "_TZE284_vvmbj46n",
            "_TZE200_w6n8jeuu",
            "_TZE284_cwyqwqbf",
            "_TZE284_qf5mzewi",
            "_TZE2841000000_qf5mzewi", // ONENUO TH05Z - has calibration (DP23/24) instead of DP18
        ]),
        model: "ZTH05Z",
        vendor: "Tuya",
        description: "Temperature and humidity sensor",
        extend: [
            tuya.modernExtend.tuyaBase({
                dp: true,
                // ONENUO TH05Z (_TZE2841000000_qf5mzewi) appears to re-announce
                // often; querying its full state on every announce caused
                // excessive traffic and fast battery drain on that unit, with
                // no evidence it's actually needed there. Other manufacturerNames
                // keep the original always-on behavior.
                queryOnDeviceAnnounce: (device) => device.manufacturerName !== "_TZE2841000000_qf5mzewi",
                queryOnConfigure: true,
                timeStart: "1970",
            }),
        ],
        exposes: (device, options) => {
            const exps = [
                e.temperature(),
                e.humidity(),
                e.enum("temperature_unit", ea.STATE_SET, ["celsius", "fahrenheit"]).withDescription("Temperature unit"),
                e
                    .numeric("max_temperature_alarm", ea.STATE_SET)
                    .withUnit("°C")
                    .withValueMin(-20)
                    .withValueMax(60)
                    .withDescription("Alarm temperature max"),
                e
                    .numeric("min_temperature_alarm", ea.STATE_SET)
                    .withUnit("°C")
                    .withValueMin(-20)
                    .withValueMax(60)
                    .withDescription("Alarm temperature min"),
                e.numeric("max_humidity_alarm", ea.STATE_SET).withUnit("%").withValueMin(0).withValueMax(100).withDescription("Alarm humidity max"),
                e.numeric("min_humidity_alarm", ea.STATE_SET).withUnit("%").withValueMin(0).withValueMax(100).withDescription("Alarm humidity min"),
                e.enum("temperature_alarm", ea.STATE, ["lower_alarm", "upper_alarm", "cancel"]).withDescription("Temperature alarm"),
                e.enum("humidity_alarm", ea.STATE, ["lower_alarm", "upper_alarm", "cancel"]).withDescription("Humidity alarm"),
                e
                    .numeric("temperature_periodic_report", ea.STATE_SET)
                    .withUnit("min")
                    .withValueMin(1)
                    .withValueMax(120)
                    .withDescription("Temp periodic report"),
            ];
            if (!["_TZE284_qf5mzewi", "_TZE2841000000_qf5mzewi"].includes(device.manufacturerName)) {
                // Original ZTH05Z position for this expose - unchanged.
                // Not present on the ONENUO TH05Z (_TZE2841000000_qf5mzewi) batch:
                // this unit never reports DP18, tested empirically.
                exps.push(e
                    .numeric("humidity_periodic_report", ea.STATE_SET)
                    .withUnit("min")
                    .withValueMin(1)
                    .withValueMax(120)
                    .withDescription("Humidity periodic report"));
            }
            if (["_TZE284_qf5mzewi", "_TZE2841000000_qf5mzewi"].includes(device.manufacturerName)) {
                // ONENUO TH05Z (this specific firmware batch): wider sensitivity
                // range than other ZTH05Z batches
                exps.push(e
                    .numeric("temperature_sensitivity", ea.STATE_SET)
                    .withUnit("°C")
                    .withValueMin(0.6)
                    .withValueMax(2)
                    .withValueStep(0.1)
                    .withDescription("Sensitivity of temperature"));
                exps.push(e
                    .numeric("humidity_sensitivity", ea.STATE_SET)
                    .withUnit("%")
                    .withValueMin(6)
                    .withValueMax(20)
                    .withValueStep(1)
                    .withDescription("Sensitivity of humidity"));
            }
            else {
                exps.push(e
                    .numeric("temperature_sensitivity", ea.STATE_SET)
                    .withUnit("°C")
                    .withValueMin(0.3)
                    .withValueMax(1)
                    .withValueStep(0.1)
                    .withDescription("Sensitivity of temperature"));
                exps.push(e
                    .numeric("humidity_sensitivity", ea.STATE_SET)
                    .withUnit("%")
                    .withValueMin(3)
                    .withValueMax(10)
                    .withValueStep(1)
                    .withDescription("Sensitivity of humidity"));
            }
            if (["_TZE284_qf5mzewi", "_TZE2841000000_qf5mzewi"].includes(device.manufacturerName)) {
                // ONENUO TH05Z (this specific firmware batch): has calibration,
                // which the other ZTH05Z batches don't have. Purely additive -
                // doesn't move or replace anything for other manufacturerNames.
                exps.push(tuya.exposes
                    .temperatureCalibration()
                    .withDescription("Calibration offset applied to the measured temperature. Takes effect on the device's next report/wake cycle, not instantly."));
                exps.push(e
                    .numeric("humidity_calibration", ea.STATE_SET)
                    .withUnit("%")
                    .withValueMin(-20)
                    .withValueMax(20)
                    .withValueStep(1)
                    .withDescription("Calibration offset applied to the measured humidity. Takes effect on the device's next report/wake cycle, not instantly."));
            }
            if (device && device.manufacturerName === "_TZE284_cwyqwqbf") {
                exps.push(tuya.exposes.batteryState());
            }
            else {
                exps.push(e.battery());
            }
            return exps;
        },
        meta: {
            tuyaDatapoints: [
                [1, "temperature", tuya.valueConverter.divideBy10],
                [2, "humidity", tuya.valueConverter.raw],
                [3, "battery_state", tuya.valueConverter.batteryState],
                [4, "battery", tuya.valueConverter.raw],
                [9, "temperature_unit", tuya.valueConverter.temperatureUnitEnum],
                [10, "max_temperature_alarm", tuya.valueConverter.divideBy10],
                [11, "min_temperature_alarm", tuya.valueConverter.divideBy10],
                [12, "max_humidity_alarm", tuya.valueConverter.raw],
                [13, "min_humidity_alarm", tuya.valueConverter.raw],
                [
                    14,
                    "temperature_alarm",
                    tuya.valueConverterBasic.lookup({
                        lower_alarm: tuya.enum(0),
                        upper_alarm: tuya.enum(1),
                        cancel: tuya.enum(2),
                    }),
                ],
                [
                    15,
                    "humidity_alarm",
                    tuya.valueConverterBasic.lookup({
                        lower_alarm: tuya.enum(0),
                        upper_alarm: tuya.enum(1),
                        cancel: tuya.enum(2),
                    }),
                ],
                [17, "temperature_periodic_report", tuya.valueConverter.raw],
                [18, "humidity_periodic_report", tuya.valueConverter.raw],
                [19, "temperature_sensitivity", tuya.valueConverter.divideBy10],
                [20, "humidity_sensitivity", tuya.valueConverter.raw],
                // DP23/24: only present on the ONENUO _TZE2841000000_qf5mzewi
                [23, "temperature_calibration", tuya.valueConverter.divideBy10],
                [24, "humidity_calibration", tuya.valueConverter.raw],
            ],
        },
        whiteLabel: [
            tuya.whitelabel("ONENUO", "TH05Z", "Temperature & humidity sensor with clock and humidity display", [
                "_TZE200_vvmbj46n",
                "_TZE284_qf5mzewi",
                "_TZE2841000000_qf5mzewi",
            ]),
            tuya.whitelabel("Tuya", "TZE284_cwyqwqbf", "Temperature & humidity sensor with LCD clock", ["_TZE284_cwyqwqbf"]),
        ],
    },{
        fingerprint: tuya.fingerprint("TS0601", ["_TZE200_nvups4nh"]),
        model: "TS0601_contact_temperature_humidity_sensor",
        vendor: "Tuya",
        description: "Contact, temperature and humidity sensor",
        extend: [tuya.modernExtend.tuyaBase({ dp: true })],
        exposes: [e.contact(), e.temperature(), e.humidity(), e.battery()],
        meta: {
            tuyaDatapoints: [
                [1, "contact", tuya.valueConverter.trueFalseInvert],
                [2, "battery", tuya.valueConverter.raw],
                [7, "temperature", tuya.valueConverter.divideBy10],
                [8, "humidity", tuya.valueConverter.raw],
            ],
        },
        whiteLabel: [tuya.whitelabel("Aubess", "1005005194831629", "Contact, temperature and humidity sensor", ["_TZE200_nvups4nh"])],
    },{
        fingerprint: tuya.fingerprint("TS0601", ["_TZE200_vzqtvljm"]),
        model: "TS0601_illuminance_temperature_humidity_sensor_1",
        vendor: "Tuya",
        description: "Illuminance, temperature & humidity sensor",
        fromZigbee: [legacy.fromZigbee.tuya_illuminance_temperature_humidity_sensor],
        toZigbee: [],
        exposes: [e.temperature(), e.humidity(), e.illuminance(), e.battery()],
    },{
        fingerprint: tuya.fingerprint("TS0601", [
            "_TZE200_8ygsuhe1",
            "_TZE200_yvx5lh6k",
            "_TZE200_ryfmq5rl",
            "_TZE200_c2fmom5z",
            "_TZE200_mja3fuja",
            "_TZE204_c2fmom5z",
            "_TZE204_yvx5lh6k",
        ]),
        model: "TS0601_air_quality_sensor",
        vendor: "Tuya",
        description: "Air quality sensor",
        fromZigbee: [legacy.fromZigbee.tuya_air_quality],
        toZigbee: [],
        exposes: [e.temperature(), e.humidity(), e.co2(), e.voc().withUnit("ppb"), e.formaldehyd().withUnit("µg/m³")],
    },{
        fingerprint: tuya.fingerprint("TS0601", ["_TZE284_8b9zpaav"]),
        model: "TS0601_airbox",
        vendor: "Tuya",
        description: "zigbee air quality sensor",
        extend: [tuya.modernExtend.tuyaBase({ dp: true })],
        exposes: [e.temperature(), e.humidity(), e.co2(), e.voc().withUnit("ppb"), e.formaldehyd().withUnit("µg/m³")],
        meta: {
            tuyaDatapoints: [
                [2, "co2", tuya.valueConverter.raw],
                [18, "temperature", tuya.valueConverter.divideBy10],
                [19, "humidity", tuya.valueConverter.raw],
                [21, "voc", tuya.valueConverter.divideBy100],
                [22, "formaldehyd", tuya.valueConverter.divideBy100],
            ],
        },
    },{
        fingerprint: tuya.fingerprint("TS0601", ["_TZE204_dak2k10o"]),
        model: "TS0601_air_quality_sensor_2",
        vendor: "Tuya",
        description: "Air quality sensor",
        extend: [tuya.modernExtend.tuyaBase({ dp: true })],
        exposes: [e.temperature(), e.humidity(), e.co2(), e.voc().withUnit("ppb"), e.formaldehyd().withUnit("µg/m³")],
        meta: {
            tuyaDatapoints: [
                [2, "co2", tuya.valueConverter.raw],
                [18, "temperature", tuya.valueConverter.divideBy10],
                [19, "humidity", tuya.valueConverter.divideBy10],
                [21, "voc", tuya.valueConverter.raw],
                [22, "formaldehyd", tuya.valueConverter.raw],
            ],
        },
    },{
        fingerprint: tuya.fingerprint("TS0601", ["_TZE204_vw5ufrvc"]),
        model: "TS0601_air_quality_sensor_3",
        vendor: "Tuya",
        description: "5-in-1 air quality sensor (CO2, HCHO, VOC, temperature, humidity)",
        // Temperature and humidity are reported on their own, CO2/VOC/HCHO only after a dataQuery.
        extend: [tuya.modernExtend.tuyaBase({ dp: true, queryOnConfigure: true, queryOnDeviceAnnounce: true })],
        exposes: [e.temperature(), e.humidity(), e.co2(), e.voc().withUnit("ppb"), e.formaldehyd().withUnit("µg/m³")],
        meta: {
            tuyaDatapoints: [
                [2, "co2", tuya.valueConverter.raw],
                [18, "temperature", tuya.valueConverter.divideBy10],
                [19, "humidity", tuya.valueConverter.raw],
                [21, "voc", tuya.valueConverter.raw],
                [22, "formaldehyd", tuya.valueConverter.raw],
            ],
        },
    },{
        fingerprint: tuya.fingerprint("TS0601", ["_TZE284_it9utkro"]),
        model: "PM2.5_airbox",
        vendor: "Tuya",
        description: "PM2.5 air quality sensor",
        extend: [tuya.modernExtend.tuyaBase({ dp: true })],
        exposes: [
            e.pm25().withValueMin(0).withValueMax(999).withValueStep(1),
            e.temperature(),
            e.humidity(),
            e.co2(),
            e.voc().withUnit("ppb"),
            e.formaldehyd().withUnit("µg/m³"),
        ],
        meta: {
            tuyaDatapoints: [
                [2, "co2", tuya.valueConverter.raw],
                [18, "temperature", tuya.valueConverter.divideBy10],
                [19, "humidity", tuya.valueConverter.divideBy10],
                [20, "co2", tuya.valueConverter.raw],
                [21, "voc", tuya.valueConverter.divideBy100],
                [22, "formaldehyd", tuya.valueConverter.divideBy100],
            ],
        },
    },{
        fingerprint: tuya.fingerprint("TS0601", ["_TZE200_rbbx5mfq", "_TZE204_rbbx5mfq"]),
        model: "TS0601_illuminance_temperature_humidity_sensor_2",
        vendor: "Tuya",
        description: "Illuminance sensor",
        extend: [tuya.modernExtend.tuyaBase({ dp: true })],
        exposes: [e.illuminance(), e.temperature(), e.humidity()],
        meta: {
            tuyaDatapoints: [
                [2, "illuminance", tuya.valueConverter.raw],
                [6, "temperature", tuya.valueConverter.divideBy10],
                [7, "humidity", tuya.valueConverter.divideBy10],
            ],
        },
    },{
        fingerprint: tuya.fingerprint("TS0601", ["_TZE200_dwcarsat", "_TZE204_dwcarsat", "_TZE200_blfcpsxz"]),
        model: "TS0601_smart_air_house_keeper",
        vendor: "Tuya",
        description: "Smart air house keeper",
        fromZigbee: [legacy.fromZigbee.tuya_air_quality],
        toZigbee: [],
        exposes: [
            e.temperature(),
            e.humidity(),
            e.co2(),
            e.voc().withUnit("ppb"),
            e.formaldehyd().withUnit("µg/m³"),
            e.pm25().withValueMin(0).withValueMax(999).withValueStep(1),
        ],
    },{
        fingerprint: tuya.fingerprint("TS0601", ["_TZE200_ogkdpgy2", "_TZE200_3ejwxpmu", "_TZE204_3ejwxpmu"]),
        model: "TS0601_temperature_humidity_co2_sensor",
        vendor: "Tuya",
        description: "CO2 sensor",
        fromZigbee: [legacy.fromZigbee.tuya_air_quality],
        toZigbee: [],
        exposes: [e.temperature(), e.humidity(), e.co2()],
    },{
        fingerprint: tuya.fingerprint("TS0601", ["_TZE204_ogkdpgy2"]),
        model: "TS0601_co2_sensor",
        vendor: "Tuya",
        description: "NDIR co2 sensor",
        fromZigbee: [legacy.fromZigbee.tuya_air_quality],
        toZigbee: [],
        exposes: [e.co2()],
    },{
        fingerprint: tuya.fingerprint("TS0601", ["_TZE204_pkpfn9hc"]),
        model: "TS0601_co2_temperature_humidity_sensor",
        vendor: "Tuya",
        description: "CO2/temperature/humidity sensor",
        extend: [tuya.modernExtend.tuyaBase({ dp: true, queryOnConfigure: true, queryOnDeviceAnnounce: true })],
        exposes: [e.co2(), e.temperature(), e.humidity()],
        meta: {
            tuyaDatapoints: [
                [2, "co2", tuya.valueConverter.raw],
                [18, "temperature", tuya.valueConverter.divideBy10],
                [19, "humidity", tuya.valueConverter.raw],
            ],
        },
    },{
        fingerprint: tuya.fingerprint("TS0601", ["_TZE200_7bztmfm1", "_TZE204_7bztmfm1"]),
        model: "DCR-CO",
        vendor: "Tuya",
        description: "Smart air box (carbon monoxide)",
        fromZigbee: [legacy.fromZigbee.tuya_CO],
        toZigbee: [],
        exposes: [e.binary("carbon_monoxide", ea.STATE, "ON", "OFF").withDescription("Indicates if CO (carbon monoxide) is detected"), e.co()],
    },{
        fingerprint: tuya.fingerprint("TS0601", ["_TZE200_ggev5fsl", "_TZE200_u319yc66", "_TZE200_kvpwq8z7", "_TZE204_kvpwq8z7"]),
        model: "TS0601_gas_sensor_1",
        vendor: "Tuya",
        description: "Gas sensor",
        extend: [tuya.modernExtend.tuyaBase({ dp: true })],
        exposes: [e.gas(), tuya.exposes.selfTest(), tuya.exposes.selfTestResult(), tuya.exposes.faultAlarm(), tuya.exposes.silence()],
        meta: {
            tuyaDatapoints: [
                [1, "gas", tuya.valueConverter.trueFalse0],
                [8, "self_test", tuya.valueConverter.raw],
                [9, "self_test_result", tuya.valueConverter.selfTestResult],
                [11, "fault_alarm", tuya.valueConverter.trueFalse1],
                [16, "silence", tuya.valueConverter.raw],
            ],
        },
    },{
        fingerprint: tuya.fingerprint("TS0601", [
            "_TZE200_yojqa8xn",
            "_TZE204_zougpkpy",
            "_TZE204_chbyv06x",
            "_TZE204_yojqa8xn",
            "_TZE284_chbyv06x",
            "_TZE28C1000000_chbyv06x",
        ]),
        model: "TS0601_gas_sensor_2",
        vendor: "Tuya",
        description: "Gas sensor",
        extend: [tuya.modernExtend.tuyaBase({ dp: true })],
        exposes: [
            e.gas(),
            tuya.exposes.gasValue().withUnit("LEL"),
            tuya.exposes.selfTest(),
            tuya.exposes.selfTestResult(),
            tuya.exposes.silence(),
            e
                .enum("alarm_ringtone", ea.STATE_SET, ["melody_1", "melody_2", "melody_3", "melody_4", "melody_5"])
                .withDescription("Ringtone of the alarm"),
            e.numeric("alarm_time", ea.STATE_SET).withValueMin(1).withValueMax(180).withValueStep(1).withUnit("s").withDescription("Alarm time"),
            e.binary("preheat", ea.STATE, true, false).withDescription("Indicates sensor preheat is active"),
        ],
        whiteLabel: [
            tuya.whitelabel("DYGSM", "DY-RQ500A", "Gas sensor", [
                "_TZE204_zougpkpy",
                "_TZE204_chbyv06x",
                "_TZE284_chbyv06x",
                "_TZE28C1000000_chbyv06x",
            ]),
        ],
        meta: {
            tuyaDatapoints: [
                [1, "gas", tuya.valueConverter.trueFalseEnum0],
                [2, "gas_value", tuya.valueConverter.divideBy10],
                [
                    6,
                    "alarm_ringtone",
                    tuya.valueConverterBasic.lookup({
                        melody_1: tuya.enum(0),
                        melody_2: tuya.enum(1),
                        melody_3: tuya.enum(2),
                        melody_4: tuya.enum(3),
                        melody_5: tuya.enum(4),
                    }),
                ],
                [7, "alarm_time", tuya.valueConverter.raw],
                [8, "self_test", tuya.valueConverter.raw],
                [9, "self_test_result", tuya.valueConverter.selfTestResult],
                [10, "preheat", tuya.valueConverter.raw],
                [13, null, null], // alarm_switch; ignore for now since it is unclear what it does
                [16, "silence", tuya.valueConverter.raw],
            ],
        },
    },{
        fingerprint: tuya.fingerprint("TS0601", ["_TZE200_nus5kk3n"]),
        model: "TS0601_gas_sensor_3",
        vendor: "Tuya",
        description: "Gas sensor",
        extend: [tuya.modernExtend.tuyaBase({ dp: true })],
        exposes: [e.gas(), tuya.exposes.selfTest(), tuya.exposes.selfTestResult(), tuya.exposes.faultAlarm(), tuya.exposes.silence()],
        meta: {
            tuyaDatapoints: [
                [1, "gas", tuya.valueConverter.trueFalse0],
                [9, "self_test_result", tuya.valueConverter.selfTestResult],
                [11, "fault_alarm", tuya.valueConverter.trueFalse1],
            ],
        },
    },{
        fingerprint: tuya.fingerprint("TS0601", ["_TZE200_mby4kbtq", "_TZE204_mby4kbtq", "_TZE204_uo8qcagc", "_TZE284_uo8qcagc"]),
        model: "TS0601_gas_sensor_4", // _TZE200_mby4kbtq looks like TS0601_gas_sensor_2
        vendor: "Tuya",
        description: "Gas sensor",
        extend: [tuya.modernExtend.tuyaBase({ dp: true })],
        exposes: [
            e.gas(),
            tuya.exposes.gasValue().withUnit("LEL"),
            e.binary("preheat", ea.STATE, true, false).withDescription("Indicates sensor preheat is active"),
            tuya.exposes.faultAlarm(),
            e.binary("alarm_switch", ea.STATE_SET, true, false),
            tuya.exposes.silence(),
        ],
        meta: {
            tuyaDatapoints: [
                [1, "gas", tuya.valueConverter.trueFalse0],
                [2, "gas_value", tuya.valueConverter.divideBy10],
                [10, "preheat", tuya.valueConverter.raw],
                [11, "fault_alarm", tuya.valueConverter.trueFalse1],
                [13, "alarm_switch", tuya.valueConverter.raw],
                [16, "silence", tuya.valueConverter.raw],
            ],
        },
    },{
        fingerprint: tuya.fingerprint("TS0601", ["_TZE204_0corc0ph"]),
        model: "X7633",
        vendor: "Xenon Smart",
        description: "Natural gas detector",
        whiteLabel: [tuya.whitelabel("Zorro Alert", "JT-ZL2010Z", "Combustible gas detector", ["_TZE204_0corc0ph"])],
        extend: [tuya.modernExtend.tuyaBase({ dp: true })],
        exposes: [
            e.gas(),
            e.binary("preheat", ea.STATE, true, false).withDescription("Indicates sensor preheat is active"),
            tuya.exposes.faultAlarm(),
            e.binary("fault", ea.STATE, true, false).withDescription("Indicates whether a general fault was detected"),
            e.binary("serious_fault", ea.STATE, true, false).withDescription("Indicates whether a serious fault was detected"),
            e.binary("sensor_fault", ea.STATE, true, false).withDescription("Indicates whether a sensor fault was detected"),
            e.binary("probe_fault", ea.STATE, true, false).withDescription("Indicates whether a probe fault was detected"),
            e.binary("power_fault", ea.STATE, true, false).withDescription("Indicates whether a power fault was detected"),
            e
                .binary("end_of_life", ea.STATE, true, false)
                .withDescription("Indicates whether the sensor has reached its end of life and should be replaced"),
        ],
        meta: {
            tuyaDatapoints: [
                [1, "gas", tuya.valueConverter.trueFalseEnum0],
                [10, "preheat", tuya.valueConverter.raw],
                [
                    11,
                    null,
                    {
                        // Fault bitmap; fault_alarm is true when any bit is set
                        from: (v) => ({
                            fault_alarm: v !== 0,
                            fault: (v & 1) !== 0,
                            serious_fault: (v & 2) !== 0,
                            sensor_fault: (v & 4) !== 0,
                            probe_fault: (v & 8) !== 0,
                            power_fault: (v & 16) !== 0,
                        }),
                    },
                ],
                [12, "end_of_life", tuya.valueConverter.trueFalseInvert], // lifecycle
            ],
        },
    },{
        fingerprint: tuya.fingerprint("TS0601", ["_TZE204_mqij5jas"]),
        model: "JKD-839Z",
        vendor: "Jikaida",
        description: "Gas sensor",
        extend: [tuya.modernExtend.tuyaBase({ dp: true, queryOnConfigure: true, queryOnDeviceAnnounce: true })],
        exposes: [e.gas(), tuya.exposes.gasValue(), tuya.exposes.selfTestResult(), tuya.exposes.silence()],
        meta: {
            tuyaDatapoints: [
                [1, "gas", tuya.valueConverter.trueFalse0],
                [2, "gas_value", tuya.valueConverter.raw],
                [9, "self_test_result", tuya.valueConverter.selfTestResult],
                [16, "silence", tuya.valueConverter.raw],
            ],
        },
    },{
        fingerprint: tuya.fingerprint("TS0601", ["_TZE200_ioxkjvuz"]),
        model: "GA01",
        vendor: "Meian",
        description: "Gas sensor",
        extend: [tuya.modernExtend.tuyaBase({ dp: true })],
        exposes: [
            e.gas(),
            tuya.exposes.selfTestResult(),
            e.binary("preheat", ea.STATE, true, false).withDescription("Indicates sensor preheat is active"),
        ],
        meta: {
            tuyaDatapoints: [
                [1, "gas", tuya.valueConverter.trueFalse0],
                [9, "self_test_result", tuya.valueConverter.selfTestResult],
                [16, "preheat", tuya.valueConverter.raw],
            ],
        },
    },{
        fingerprint: tuya.fingerprint("TS0601", ["_TZE204_v6iczj35"]),
        model: "ZB-DG03",
        vendor: "Spacetronik",
        description: "LPG gas sensor",
        extend: [tuya.modernExtend.tuyaBase({ dp: true, forceTimeUpdates: true, queryOnConfigure: true })],
        exposes: [
            e.gas(),
            e.binary("preheat", ea.STATE, true, false).withDescription("Sensor preheat active"),
            e
                .enum("fault", ea.STATE, ["none", "fault", "serious_fault", "sensor_fault", "probe_fault", "power_fault"])
                .withDescription("Fault status of the device (none = no fault)"),
            e.binary("lifecycle", ea.STATE, true, false).withDescription("Sensor lifetime limit"),
        ],
        meta: {
            tuyaDatapoints: [
                [1, "gas", tuya.valueConverter.trueFalseEnum0],
                [10, "preheat", tuya.valueConverter.trueFalse1],
                [
                    11,
                    "fault",
                    tuya.valueConverterBasic.lookup({
                        none: 0,
                        fault: 1,
                        serious_fault: 2,
                        sensor_fault: 3,
                        probe_fault: 4,
                        power_fault: 5,
                    }),
                ],
                [12, "lifecycle", tuya.valueConverter.trueFalse0],
            ],
        },
    },{
        fingerprint: tuya.fingerprint("TS0601", ["_TZE204_hiith90n"]),
        model: "R3 Smart Switch",
        vendor: "Tuya",
        description: "Circuit Breaker/Switch",
        extend: [tuya.modernExtend.tuyaBase({ dp: true })],
        exposes: [e.switch()],
        meta: {
            tuyaDatapoints: [[16, "state", tuya.valueConverter.onOff]],
        },
    },{
        // Senoro window sensor variant with 3-state opening on DP101.
        fingerprint: tuya.fingerprint("TS0601", ["_TZE284_6teua268"]),
        model: "Senoro.Win v2",
        vendor: "Senoro",
        description: "Window sensor with 3-state opening (DP101), optional alarm, battery",
        extend: [tuya.modernExtend.tuyaBase({ dp: true })],
        exposes: [
            e.enum("opening_state", ea.STATE, ["open", "closed", "tilted"]).withDescription("Opening state"),
            e.binary("alarm_state", ea.STATE_SET, true, false).withDescription("Alarm state"),
            e.binary("setup_mode", ea.STATE_SET, true, false).withDescription("Exit Setup Mode"),
            e.binary("alarm_siren", ea.STATE_SET, true, false).withDescription("Alarm siren"),
            e
                .numeric("alarm_siren_duration", ea.STATE_SET)
                .withDescription("Alarm siren duration")
                .withValueMin(5)
                .withValueMax(180)
                .withValueStep(1),
            e.numeric("vibration", ea.STATE).withDescription("Value of vibration."),
            e.numeric("vibration_limit", ea.STATE_SET).withDescription("Vibration limit").withValueMin(0).withValueMax(100).withValueStep(1),
            e.binary("vibration_siren", ea.STATE_SET, true, false).withDescription("Vibration siren"),
            e
                .numeric("vibration_siren_duration", ea.STATE_SET)
                .withDescription("Vibration siren duration")
                .withValueMin(5)
                .withValueMax(180)
                .withValueStep(1),
            e.binary("close_signal", ea.STATE_SET, true, false).withDescription("Close signal"),
            e.numeric("transmission_power", ea.STATE_SET).withDescription("Transmission power").withValueMin(11).withValueMax(19).withValueStep(1),
            e.binary("magnetic_status", ea.STATE, true, false).withDescription("Magnetic status"),
            e.battery(),
        ],
        meta: {
            tuyaDatapoints: [
                [
                    101,
                    "opening_state",
                    tuya.valueConverterBasic.lookup({
                        open: 0,
                        closed: 1,
                        tilted: 2,
                    }),
                ],
                [16, "alarm_state", tuya.valueConverter.raw],
                [107, "setup_mode", tuya.valueConverter.raw],
                [103, "alarm_siren", tuya.valueConverter.raw],
                [109, "alarm_siren_duration", tuya.valueConverter.raw],
                [102, "vibration", tuya.valueConverter.raw],
                [106, "vibration_limit", tuya.valueConverter.raw],
                [110, "vibration_siren_duration", tuya.valueConverter.raw],
                [108, "vibration_siren", tuya.valueConverter.raw],
                [104, "close_signal", tuya.valueConverter.raw],
                [105, "transmission_power", tuya.valueConverter.raw],
                [111, "magnetic_status", tuya.valueConverter.raw],
                [2, "battery", tuya.valueConverter.raw],
            ],
        },
    },{
        zigbeeModel: ["AY301Z"],
        fingerprint: [
            ...tuya.fingerprint("TS0001", [
                "_TZ3000_hktqahrq",
                "_TZ3000_q6a3tepg",
                "_TZ3000_skueekg3",
                "_TZ3000_npzfdcof",
                "_TZ3000_5ng23zjs",
                "_TZ3000_rmjr4ufz",
                "_TZ3000_v7gnj3ad",
                "_TZ3000_3a9beq8a",
                "_TZ3000_ark8nv4y",
                "_TZ3000_mx3vgyea",
                "_TZ3000_fdxihpp7",
                "_TZ3000_qsp2pwtf",
                "_TZ3000_kycczpw8",
                "_TZ3000_46t1rvdu",
                "_TZ3000_bhcpnvud",
                "_TZ3000_i9oy2rdq",
            ]),
            ...tuya.fingerprint("TS000F", [
                "_TZ3000_hktqahrq",
                "_TZ3000_m9af2l6g",
                "_TZ3000_mx3vgyea",
                "_TZ3000_skueekg3",
                "_TZ3000_dlhhrhs8",
                "_TZ3000_fdxihpp7",
            ]),
        ],
        model: "WHD02",
        vendor: "Tuya",
        whiteLabel: [
            { vendor: "Tuya", model: "iHSW02" },
            {
                vendor: "AOYAN",
                model: "AY301Z",
                description: "Wall switch module",
                fingerprint: [{ modelID: "AY301Z" }, { manufacturerName: "AOYAN" }],
            },
            tuya.whitelabel("Tuya", "QS-zigbee-S08-16A-RF", "Wall switch module", ["_TZ3000_dlhhrhs8"]),
        ],
        description: "Wall switch module",
        extend: [
            tuya.modernExtend.tuyaBase(),
            tuya.modernExtend.tuyaOnOff({
                switchType: true,
                onOffCountdown: true,
                inchingSwitch: (m, modelID) => m === "_TZ3000_skueekg3" && modelID === "TS0001",
            }),
            tuya.clusters.addTuyaCommonPrivateCluster(),
        ],
        configure: async (device, coordinatorEndpoint) => {
            await tuya.configureMagicPacket(device, coordinatorEndpoint);
            const endpoint = device.getEndpoint(1);
            await reporting.bind(endpoint, coordinatorEndpoint, ["genOnOff"]);
            await reporting.onOff(endpoint);
        },
    },{
        zigbeeModel: ["AY301Z-2CH"],
        fingerprint: [{ modelID: "AY301Z-2CH", manufacturerName: "AOYAN" }],
        model: "AY301Z-2CH",
        vendor: "AOYAN",
        description: "2 gang wall switch module",
        extend: [
            tuya.modernExtend.tuyaBase(),
            m.deviceEndpoints({ endpoints: { l1: 1, l2: 2 } }),
            tuya.modernExtend.tuyaOnOff({
                switchType: true,
                onOffCountdown: true,
                endpoints: ["l1", "l2"],
            }),
        ],
        configure: async (device, coordinatorEndpoint) => {
            await tuya.configureMagicPacket(device, coordinatorEndpoint);
            for (const endpoint of [device.getEndpoint(1), device.getEndpoint(2)]) {
                await reporting.bind(endpoint, coordinatorEndpoint, ["genOnOff"]);
                await reporting.onOff(endpoint);
            }
        },
    },{
        fingerprint: tuya.fingerprint("TS011F", [
            "_TZ3000_mvn6jl7x",
            "_TZ3000_raviyuvk",
            "_TYZB01_hlla45kx",
            "_TZ3000_92qd4sqa",
            "_TZ3000_zwaadvus",
            "_TZ3000_k6fvknrr",
            "_TZ3000_6s5dc9lx",
            "_TZ3000_helyqdvs",
            "_TZ3000_rgpqqmbj",
            "_TZ3000_8nyaanzb",
            "_TZ3000_iy2c3n6p",
            "_TZ3000_46vasa5h",
            "_TZ3000_qlmnxmac",
            "_TZ3000_sgb0xhwn",
            "_TZ3210_ph1joc22",
            "_TZ3210_sgb0xhwn",
        ]),
        model: "TS011F_2_gang_wall",
        vendor: "Tuya",
        description: "2 gang wall outlet",
        ota: true,
        extend: [
            tuya.modernExtend.tuyaBase(),
            tuya.modernExtend.tuyaOnOff({
                backlightModeLowMediumHigh: true,
                childLock: true,
                endpoints: ["l1", "l2"],
            }),
        ],
        whiteLabel: [
            tuya.whitelabel("ClickSmart+", "CMA30036", "2 gang socket outlet", ["_TYZB01_hlla45kx"]),
            tuya.whitelabel("Rylike", "RY-WS02Z", "2 gang socket outlet AU", [
                "_TZ3000_rgpqqmbj",
                "_TZ3000_8nyaanzb",
                "_TZ3000_iy2c3n6p",
                "_TZ3000_46vasa5h",
                "_TZ3000_46vasa5h",
            ]),
            tuya.whitelabel("Nova Digital", "NT-S2", "2 gang socket outlet BR", ["_TZ3000_sgb0xhwn", "_TZ3210_sgb0xhwn"]),
            tuya.whitelabel("Nova Digital", "QZ-S2Q", "2 gang socket outlet BR with non-switchable USB", ["_TZ3210_ph1joc22"]),
        ],
        endpoint: (device) => {
            return { l1: 1, l2: 2 };
        },
        meta: { multiEndpoint: true, multiEndpointSkip: ["power_on_behavior"] },
        configure: tuya.configureMagicPacket,
    },{
        fingerprint: tuya.fingerprint("TS011F", ["_TZ3000_6ycqll7a"]),
        model: "TS011F-GPO",
        vendor: "EyZEE",
        description: "Zigbee double power outlet",
        extend: [
            tuya.modernExtend.tuyaOnOff({
                endpoints: ["left", "right"],
                powerOutageMemory: true,
                indicatorMode: true,
                childLock: true,
            }),
        ],
        fromZigbee: [tuya.fz.datapoints],
        meta: {
            multiEndpoint: true,
            tuyaDatapoints: [
                [1, "state_left", tuya.valueConverter.onOff],
                [2, "state_right", tuya.valueConverter.onOff],
            ],
        },
        endpoint: () => ({ right: 1, left: 2 }),
        configure: async (device, coordinatorEndpoint) => {
            await tuya.configureMagicPacket(device, coordinatorEndpoint);
            device.save();
        },
    },{
        fingerprint: tuya.fingerprint("TS011F", ["_TZ3210_z1kba38n"]),
        model: "SA-T2",
        vendor: "Nova Digital",
        description: "Safira smart socket - 2 gang",
        extend: [
            tuya.modernExtend.tuyaBase(),
            m.deviceEndpoints({ endpoints: { l1: 1, l2: 2 } }),
            tuya.modernExtend.tuyaOnOff({
                powerOutageMemory: true,
                childLock: true,
                onOffCountdown: true,
                endpoints: ["l1", "l2"],
            }),
            {
                // Two hardware revisions share this fingerprint. Only the one that has seMetering (0x0702)
                // on endpoint 1 supports indicator_mode, the other answers UNSUPPORTED_ATTRIBUTE.
                // The metering revision always reports 0 for voltage/current/power, so no metering is exposed.
                isModernExtend: true,
                fromZigbee: [tuya.fz.indicator_mode],
                toZigbee: [tuya.tz.backlight_indicator_mode_1],
                exposes: [
                    (device) => (0, utils_1.isDummyDevice)(device) || device.getEndpoint(1)?.inputClusters.includes(0x0702) ? [tuya.exposes.indicatorMode()] : [],
                ],
            },
        ],
        meta: { multiEndpoint: true },
    },{
        fingerprint: [
            ...tuya.fingerprint("TS011F", ["_TZ3000_rk2yzt0u", "_TZ3000_o4cjetlm"]),
            ...tuya.fingerprint("TS0001", [
                "_TZ3000_o4cjetlm",
                "_TZ3000_iedbgyxt",
                "_TZ3000_h3noz0a5",
                "_TYZB01_4tlksk8a",
                "_TZ3000_5ucujjts",
                "_TZ3000_h8ngtlxy",
                "_TZ3000_w0ypwa1f",
                "_TZ3000_wpueorev",
                "_TZ3000_cmcjbqup",
            ]),
            ...tuya.fingerprint("TS0011", ["_TYZB01_rifa0wlb"]),
        ],
        model: "ZN231392",
        vendor: "Tuya",
        description: "Smart water/gas valve",
        extend: [tuya.modernExtend.tuyaBase(), tuya.modernExtend.tuyaOnOff({ indicatorMode: true })],
        configure: async (device, coordinatorEndpoint) => {
            await tuya.configureMagicPacket(device, coordinatorEndpoint);
            const endpoint = device.getEndpoint(1);
            await endpoint.read("genOnOff", ["onOff", "moesStartUpOnOff"]);
        },
    },{
        zigbeeModel: ["CK-BL702-AL-01(7009_Z102LG03-1)", "CK-BL702-AL-01(7009_Z102LG04-1)", "CK-BL702-AL-01(7009_Z102LG04-2)"],
        model: "CK-BL702-AL-01",
        vendor: "Tuya",
        description: "Zigbee LED bulb",
        toZigbee: [tz.power_on_behavior],
        fromZigbee: [fz.power_on_behavior],
        extend: [
            tuya.modernExtend.tuyaLight({
                colorTemp: { range: [142, 500] },
                color: true,
            }),
        ],
        exposes: [e.power_on_behavior(["off", "on", "toggle", "previous"])],
        meta: {
            moveToLevelWithOnOffDisable: true,
            noOffTransitionWhenOff: true,
        },
    },{
        zigbeeModel: ["CK-BL702-AL-01(7008_Z102LG01-1)", "CK-BL702-AL-02(7008)-1"],
        model: "CK-BL702-AL-01(7008_Z102LG01-1)",
        vendor: "Tuya",
        description: "Zigbee LED bulb",
        toZigbee: [tz.power_on_behavior],
        fromZigbee: [fz.power_on_behavior],
        extend: [
            tuya.modernExtend.tuyaBase(),
            tuya.modernExtend.tuyaLight({
                colorTemp: { range: [142, 500] },
                color: true,
            }),
        ],
        exposes: [e.power_on_behavior(["off", "on", "toggle", "previous"])],
        meta: {
            moveToLevelWithOnOffDisable: true,
            noOffTransitionWhenOff: true,
        },
    },{
        zigbeeModel: ["SM0001"],
        model: "SM0001",
        vendor: "Tuya",
        description: "Switch",
        extend: [tuya.modernExtend.tuyaBase(), tuya.modernExtend.tuyaOnOff()],
        configure: async (device, coordinatorEndpoint) => {
            await tuya.configureMagicPacket(device, coordinatorEndpoint);
            await reporting.bind(device.getEndpoint(1), coordinatorEndpoint, ["genOnOff"]);
        },
        whiteLabel: [tuya.whitelabel("Zemismart", "ZM-H7", "Hand wave wall smart switch", ["_TZ3000_jcqs2mrv"])],
    },{
        zigbeeModel: ["TS0505"],
        model: "TS0505",
        vendor: "Tuya",
        description: " GU10 zbeacon Zigbee LED bulb",
        extend: [
            m.light({
                colorTemp: { range: [153, 500] },
                color: { modes: ["xy", "hs"] },
            }),
        ],
    },{
        fingerprint: tuya.fingerprint("TS0505B", ["_TZ3210_cnicaghm"]),
        model: "GKZ-LB431RGBCW-E26",
        vendor: "Hejhome",
        description: "Z26 RGB+CCT light bulb",
        extend: [
            tuya.modernExtend.tuyaLight({ colorTemp: { range: [153, 500] }, color: true }),
            // This firmware leaves the network after roughly 10 minutes without Basic-cluster keep-alive reads.
            // GOQUAL documents the same workaround at https://homey.app/en-us/app/com.hejhome.iot/Hejhome/.
            m.poll({
                key: "hejhome_z26_app_version_keepalive",
                defaultIntervalSeconds: 120,
                poll: async (device) => {
                    await device.getEndpoint(1).read("genBasic", ["appVersion"]);
                },
            }),
        ],
        meta: { applyRedFix: true },
        configure: (device) => {
            device.getEndpoint(1).saveClusterAttributeKeyValue("lightingColorCtrl", { colorCapabilities: 29 });
        },
    },{
        zigbeeModel: ["TS0505B"],
        model: "TS0505B_1",
        vendor: "Tuya",
        description: "Zigbee RGB+CCT light",
        whiteLabel: [
            { vendor: "Mercator Ikuü", model: "SMD4106W-RGB-ZB" },
            { vendor: "Tuya", model: "A5C-21F7-01" },
            { vendor: "Mercator Ikuü", model: "S9E27LED9W-RGB-Z" },
            { vendor: "Hatsy", model: "SDL-312Z" },
            {
                vendor: "Aldi",
                model: "L122CB63H11A9.0W",
                description: "LIGHTWAY smart home LED-lamp - bulb",
            },
            {
                vendor: "Lidl",
                model: "14153706L",
                description: "Livarno smart LED ceiling light",
            },
            {
                vendor: "Zemismart",
                model: "LXZB-ZB-09A",
                description: "Zemismart LED Surface Mounted Downlight 9W RGBW",
            },
            {
                vendor: "Feconn",
                model: "FE-GU10-5W",
                description: "Zigbee GU10 5W smart bulb",
            },
            { vendor: "Nedis", model: "ZBLC1E14" },
            { vendor: "Emos", model: "GoSmart ZQZ516R" },
            { vendor: "Emos", model: "GoSmart ZQZ322R" },
            tuya.whitelabel("Aldi", "L122FF63H11A5.0W", "LIGHTWAY smart home LED-lamp - spot", ["_TZ3000_j0gtlepx"]),
            tuya.whitelabel("Aldi", "L122AA63H11A6.5W", "LIGHTWAY smart home LED-lamp - candle", ["_TZ3000_iivsrikg"]),
            tuya.whitelabel("Aldi", "C422AC11D41H140.0W", "MEGOS LED panel RGB+CCT 40W 3600lm 62 x 62 cm", ["_TZ3000_v1srfw9x"]),
            tuya.whitelabel("Aldi", "C422AC14D41H140.0W", "MEGOS LED panel RGB+CCT 40W 3600lm 30 x 120 cm", ["_TZ3000_gb5gaeca"]),
            tuya.whitelabel("Lidl", "14156506L", "Livarno Lux smart LED mood light", ["_TZ3210_r0xgkft5"]),
            tuya.whitelabel("Lidl", "HG08010", "Livarno Home outdoor spotlight", ["_TZ3210_umi6vbsz"]),
            tuya.whitelabel("Lidl", "HG08008", "Livarno Home LED ceiling light", ["_TZ3210_p9ao60da"]),
            tuya.whitelabel("Lidl", "14158704L", "Livarno Home LED floor lamp, RGBW", ["_TZ3210_z1vlyufu"]),
            tuya.whitelabel("Lidl", "14158804L", "Livarno Home LED desk lamp RGBW", ["_TZ3210_hxtfthp5"]),
            tuya.whitelabel("Lidl", "HG07834A/HG09155A/HG08131A", "Livarno Home GU10 spot RGB+CCT", ["_TZ3000_quqaeew6"]),
            tuya.whitelabel("Lidl", "HG07834B/HG09155B/HG08131B", "Livarno Home E14 candle RGB+CCT", ["_TZ3000_th6zqqy6"]),
            tuya.whitelabel("Lidl", "HG07834B", "Livarno Home E14 candle RGB+CCT", ["_TZ3000_wr6g6olr"]),
            tuya.whitelabel("Lidl", "HG08131C", "Livarno Home outdoor E27 bulb in set with flare", ["_TZ3000_q50zhdsc"]),
            tuya.whitelabel("Lidl", "HG07834C/HG09155C/HG08131C", "Livarno Home E27 bulb RGB+CCT", ["_TZ3000_qd7hej8u"]),
            tuya.whitelabel("Lidl", "HG08383B", "Livarno outdoor LED light chain", ["_TZ3000_bwlvyjwk"]),
            tuya.whitelabel("Lidl", "HG08383A", "Livarno outdoor LED light chain", ["_TZ3000_taspddvq"]),
            tuya.whitelabel("Garza Smart", "Garza-Standard-A60", "Standard A60 bulb", ["_TZ3210_sln7ah6r"]),
            tuya.whitelabel("UR Lighting", "TH008L10RGBCCT", "10W RGB+CCT downlight", ["_TZ3210_dn5higyl", "_TZ3210_hicxa0rh"]),
            tuya.whitelabel("Lidl", "HG08007", "Livarno Home outdoor LED band", ["_TZ3210_zbabx9wh"]),
            tuya.whitelabel("Lidl", "399629_2110", "Livarno Lux Ceiling Panel RGB+CCT", ["_TZ3210_c0s1xloa", "_TZ3210_x13bu7za"]),
            tuya.whitelabel("Nous", "P3Z", "E27 RGB light bulb", ["_TZ3210_cieijuw1"]),
            tuya.whitelabel("Nous", "P4Z", "E14 RGB candle bulb", ["_TZ3210_htdm5hvw"]),
            tuya.whitelabel("Nous", "P8Z", "GU10 RGB spot bulb", ["_TZ3210_r3wubmyh"]),
            tuya.whitelabel("Moes", "ZLD-RCW_1", "RGB+CCT Zigbee LED controller", ["_TZ3000_7hcgjxpc"]),
            tuya.whitelabel("Moes", "ZB-TD5-RCW-GU10", "RGB+CCT 4.7W GU10 LED bulb", ["_TZ3210_rcggc0ys", "_TZ3210_ljoasixl"]),
            tuya.whitelabel("Moes", "ZB-TDA9-RCW-E27-MS", "RGB+CCT 9W E27 LED bulb", ["_TZ3210_wxa85bwk"]),
            tuya.whitelabel("Moes", "ZB-TDA14-RCW-E27-MS", "RGB+CCT 14W E27 LED bulb", ["_TZ3210_dkul5xix"]),
            tuya.whitelabel("Moes", "ZB-LZD10-RCW", "10W RGB+CCT Smart Downlight", [
                "_TZ3210_s9lumfhn",
                "_TZ3210_jjqdqxfq",
                "_TZ3210_dwzfzfjc",
                "_TZ3210_wbsgmojq",
            ]),
            tuya.whitelabel("Moes", "ZB-TDC6-RCW-E14", "RGB+CCT 5W E14 LED bulb", ["_TZ3210_ifga63rg"]),
            tuya.whitelabel("Moes", "ZB-TDD6-RCW-4", "RGB+CCT 6W Smart Downlight", ["_TZ3210_b8jdosxo"]),
            tuya.whitelabel("Moes", "ZB-TD6-RCW-GX53-MS", "ZigBee Smart LED Lamp GX53 Light Bulb 6W Color Changing Dimmable Music Sync", [
                "_TZ3210_qigbovcq",
            ]),
            tuya.whitelabel("MiBoxer", "E3-ZR", "3 in 1 LED Controller", ["_TZB210_wy1pyu1q", "_TZB210_yatkpuha"]),
            tuya.whitelabel("MiBoxer", "SZ5", "5 in 1 LED Controller", ["_TZB210_w9hcix2r"]),
            tuya.whitelabel("MiBoxer", "FUT037Z+", "RGB led controller", ["_TZB210_417ikxay", "_TZB210_wxazcmsh", "_TZB210_u3ri0968"]),
            tuya.whitelabel("MiBoxer", "FUT039Z", "RGB+CCT LED controller", ["_TZ3210_jicmoite", "_TZB210_rs0ufzwg"]),
            tuya.whitelabel("MiBoxer", "FUT066Z", "RGB+CCT LED Downlight", ["_TZ3210_zrvxvydd"]),
            tuya.whitelabel("MiBoxer", "FUT068ZR", "RGB+CCT LED Downlight", ["_TZB210_endmggws"]),
            tuya.whitelabel("MiBoxer", "FUT103ZR", "GU10 RGB+CCT", ["_TZB210_6eed09b9"]),
            tuya.whitelabel("MiBoxer", "FUT105ZR", "RGB+CCT LED bulb", ["_TZB210_uoiqhjqe"]),
            tuya.whitelabel("MiBoxer", "FUT106ZR", "GU10 RGB+CCT", ["_TZB210_rwy5hexp", "_TZB210_lnnkh3f9"]),
            tuya.whitelabel("Tuya", "TS0505B_1_1", "Zigbee 3.0 18W led light bulb E27 RGBCW", [
                "_TZ3210_jd3z4yig",
                "_TZ3210_r5afgmkl",
                "_TZ3210_mja6r5ix",
            ]),
            tuya.whitelabel("MiBoxer", "FUTC11ZR", "Outdoor light", ["_TZB210_zmppwawa"]),
            tuya.whitelabel("TechToy", "_TZ3210_iw0zkcu8", "Smart bulb RGB 9W E27", ["_TZ3210_iw0zkcu8"]),
            tuya.whitelabel("LUUMR", "10010128", "Smart LED, GU10, 4,7W, RGBW, CCT, Tuya, WLAN, mat", ["_TZ3210_sw9uxoea"]),
            tuya.whitelabel("ECODO", "BU-GU10-Zigbee", "Smart GU10 6W RGB+CCT LED bulb", ["_TZ3210_cqqb61yo"]),
            tuya.whitelabel("KOJIMA", "GX53-RGB-WW-CW-7W-ZGB", "Smart RGB LED Lamp GX53 7W", ["_TZ3210_b3kiq1i0"]),
            tuya.whitelabel("Ledisons", "LDN22-RGBWW5", "RGB+CCT LED Downlight", ["_TZ3210_o4vasvef"]),
            tuya.whitelabel("ECODO", "PSL-24V/RGBCW/ECD", "All in one 240 W power supply for RGBCW or RGBCCT LED strip", ["_TZ3210_8etggm4u"]),
        ],
        extend: [
            tuya.modernExtend.tuyaLight({
                colorTemp: { range: [153, 500] },
                color: true,
            }),
        ],
        // https://github.com/Koenkk/zigbee2mqtt/issues/30584
        meta: {
            applyRedFix: true, // https://github.com/Koenkk/zigbee-herdsman-converters/issues/11467
            moveToLevelWithOnOffDisable: (e) => e.getDevice().manufacturerName === "_TZB210_uoiqhjqe" ||
                e.getDevice().manufacturerName === "_TZB210_417ikxay" ||
                e.getDevice().manufacturerName === "_TZB210_qzsxaqqe" ||
                e.getDevice().manufacturerName === "_TZB210_u3ri0968" || // https://github.com/Koenkk/zigbee2mqtt/issues/31733
                e.getDevice().manufacturerName === "_TZB210_rs0ufzwg" || // https://github.com/Koenkk/zigbee2mqtt/issues/31872
                e.getDevice().manufacturerName === "_TZ3210_mja6r5ix" || // https://github.com/Koenkk/zigbee2mqtt/issues/32428
                e.getDevice().manufacturerName === "_TZB210_yatkpuha" ||
                e.getDevice().manufacturerName === "_TZB210_wy1pyu1q", // https://github.com/Koenkk/zigbee2mqtt/issues/33830
        },
        toZigbee: [tzLocal.TS0505B_1_transitionFixesOnOffBrightness],
        configure: (device, coordinatorEndpoint) => {
            device.getEndpoint(1).saveClusterAttributeKeyValue("lightingColorCtrl", {
                colorCapabilities: 29,
            });
        },
    },{
        // https://github.com/Koenkk/zigbee2mqtt/issues/32729
        fingerprint: tuya.fingerprint("TS0505B", ["_TZ3210_it1u8ahz", "_TZB210_azjhlyvy"]),
        model: "TS0505B_2",
        vendor: "Tuya",
        description: "Zigbee GU10/E14 5W smart bulb",
        whiteLabel: [tuya.whitelabel("MiBoxer", "FUTC04ZR", "6W RGB+CCT LED garden light (Zigbee 3.0 + 2.4G)", ["_TZB210_azjhlyvy"])],
        extend: [tuya.modernExtend.tuyaLight({ colorTemp: { range: [153, 500] }, color: { modes: ["hs"], applyRedFix: true } })],
        configure: (device, coordinatorEndpoint) => {
            device.getEndpoint(1).saveClusterAttributeKeyValue("lightingColorCtrl", { colorCapabilities: 29 });
        },
    },{
        // https://github.com/Koenkk/zigbee2mqtt/issues/18301
        fingerprint: tuya.fingerprint("TS0505B", ["_TZB210_3zfp8mki"]),
        model: "WZ5_dim_2",
        vendor: "Skydance",
        description: "Zigbee & RF 5 in 1 LED controller (DIM mode)",
        extend: [tuya.modernExtend.tuyaLight({ colorTemp: { range: [153, 500] }, color: { modes: ["hs"] } })],
        // Has separate colour and white channels, genLevelCtrl only controls the white one
        toZigbee: [tz.on_off, tzLocal.led_control],
        configure: (device, coordinatorEndpoint) => {
            device.getEndpoint(1).saveClusterAttributeKeyValue("lightingColorCtrl", { colorCapabilities: 29 });
        },
    },{
        fingerprint: tuya.fingerprint("TS0505B", ["_TZB210_gj0ccsar", "_TZ3210_jaap6jeb"]),
        model: "TS0505B_3",
        vendor: "Tuya",
        description: "Zigbee RGB+CCT light",
        whiteLabel: [
            tuya.whitelabel("QA", "QADZC5", "5 in 1 LED controller", ["_TZB210_gj0ccsar"]),
            tuya.whitelabel("LEDEPLY", "SG45-E26", "Zigbee A15 5W Smart Bulbs", ["_TZ3210_jaap6jeb"]),
        ],
        extend: [
            m.light({
                colorTemp: { range: [153, 500] },
                color: { modes: ["hs"], applyRedFix: true, enhancedHue: false },
            }),
        ],
        configure: (device, coordinatorEndpoint) => {
            device.getEndpoint(1).saveClusterAttributeKeyValue("lightingColorCtrl", {
                colorCapabilities: 29,
            });
        },
    },{
        fingerprint: tuya.fingerprint("TS0505B", ["_TZ3210_bfwvfyx1"]),
        model: "CK-BL702-AL-01_1",
        vendor: "eWeLink",
        description: "Zigbee 3.0 15W led light bulb E27 RGBCW",
        toZigbee: [tuya.tz.do_not_disturb],
        extend: [
            m.light({
                colorTemp: { range: [25, 1000], startup: true },
                effect: true,
                powerOnBehavior: true,
                moveToLevelWithOnOffDisable: true,
                color: { modes: ["hs", "xy"], enhancedHue: false },
            }),
        ],
        exposes: [tuya.exposes.doNotDisturb()],
        configure: (device, coordinatorEndpoint) => {
            device.getEndpoint(1).saveClusterAttributeKeyValue("lightingColorCtrl", { colorCapabilities: 29 });
        },
    },{
        zigbeeModel: ["CK-TLSR8258-L5PI-01(7009)"],
        model: "CK-TLSR8258-L5PI-01(7009)",
        vendor: "eWeLink",
        description: "Zigbee 3.0 18W led light bulb E27 RGBCW",
        extend: [
            m.light({
                colorTemp: { range: [153, 370] },
                effect: true,
                powerOnBehavior: true,
                color: { modes: ["xy", "hs"] },
            }),
        ],
    },{
        zigbeeModel: ["TS0503B"],
        model: "TS0503B",
        vendor: "Tuya",
        description: "Zigbee RGB light",
        whiteLabel: [{ vendor: "BTF-Lighting", model: "C03Z" }, tuya.whitelabel("MiBoxer", "FUT037Z", "RGB led controller", ["_TZ3210_778drfdt"])],
        extend: [tuya.modernExtend.tuyaLight({ color: true })],
    },{
        zigbeeModel: ["TS0504B"],
        model: "TS0504B",
        vendor: "Tuya",
        description: "Zigbee RGBW light",
        toZigbee: [tzLocal.TS0504B_color],
        extend: [tuya.modernExtend.tuyaLight({ colorTemp: { range: [454, 500], startup: false }, color: true })],
    },{
        zigbeeModel: ["TS0501A"],
        model: "TS0501A",
        description: "Zigbee light",
        vendor: "Tuya",
        extend: [tuyaLight()],
        whiteLabel: [
            tuya.whitelabel("Lidl", "HG06463A", "Livarno Lux E27 ST64 filament bulb", ["_TZ3000_j2w1dw29"]),
            tuya.whitelabel("Lidl", "HG06463B", "Livarno Lux E27 G95 filament bulb", ["_TZ3000_nosnx7im"]),
            tuya.whitelabel("Lidl", "HG06462A", "Livarno Lux E27 A60 filament bulb", ["_TZ3000_7dcddnye", "_TZ3000_nbnmw9nc"]),
        ],
    },{
        fingerprint: tuya.fingerprint("TS0501B", ["_TZB210_rkgngb5o"]),
        model: "TS0501B_dimmer",
        description: "Zigbee dimmer",
        vendor: "Tuya",
        extend: [tuyaLight({ colorTemp: { range: [153, 500] }, configureReporting: true, effect: false })],
        whiteLabel: [tuya.whitelabel("Tuya", "L1(ZW)", "Light dimmer 0-10V", ["_TZB210_rkgngb5o"])],
    },{
        fingerprint: tuya.fingerprint("TS0501B", ["_TZB210_g01ie5wu"]),
        model: "TS0501B_dimmer_2",
        description: "Zigbee dimmer",
        vendor: "Tuya",
        extend: [tuyaLight({ minBrightness: "command", effect: false })],
    },{
        fingerprint: tuya.fingerprint("TS0501B", ["_TZ3210_cmnwaylf"]),
        model: "ECD-ZB-REPEATER",
        description: "Zigbee repeater",
        vendor: "ECODO",
        extend: [
            tuya.modernExtend.tuyaLight({
                homeassistant: { entityCategory: "config", icon: "mdi:led-on", name: "Indicator LED" },
            }),
        ],
    },{
        zigbeeModel: ["TS0501B"],
        model: "TS0501B",
        description: "Zigbee light",
        vendor: "Tuya",
        extend: [
            tuya.modernExtend.tuyaLight({
                doNotDisturb: true,
            }),
        ],
        whiteLabel: [
            tuya.whitelabel("MiBoxer", "FUT036Z", "Single color LED controller", ["_TZ3210_dxroobu3", "_TZ3210_dbilpfqk"]),
            tuya.whitelabel("Mercator Ikuü", "SMFL20W-ZB", "Ridley Floodlight", ["_TZ3000_juq7i1fr"]),
        ],
        meta: {
            moveToLevelWithOnOffDisable: (e) => e.getDevice().manufacturerName === "_TZ3218_ofguu6mz",
        },
    },{
        fingerprint: tuya.fingerprint("TS0202", ["_TYZB01_vwqnz1sn"]),
        model: "TS0202_3",
        vendor: "Tuya",
        description: "Motion detector with illuminance",
        fromZigbee: [fz.ias_occupancy_alarm_1, fz.battery, fz.ias_occupancy_alarm_1_report],
        toZigbee: [],
        extend: [m.illuminance(), tuya.modernExtend.tuyaBase()],
        exposes: [e.occupancy(), e.battery_low(), e.battery(), e.tamper()],
    },{
        fingerprint: tuya.fingerprint("TS0202", ["_TZ3210_cwamkvua"]),
        model: "TS0202_2",
        vendor: "Tuya",
        description: "Motion sensor with scene switch",
        extend: [tuya.modernExtend.tuyaBase({ dp: true })],
        fromZigbee: [fz.ias_occupancy_alarm_1, fz.battery],
        configure: async (device, coordinatorEndpoint) => {
            const endpoint = device.getEndpoint(1);
            await reporting.batteryPercentageRemaining(endpoint);
            await reporting.batteryVoltage(endpoint);
        },
        exposes: [
            e.battery(),
            e.battery_voltage(),
            e.occupancy(),
            e.action(["single", "double", "hold"]),
            e.enum("light", ea.STATE, ["dark", "bright"]),
        ],
        meta: {
            tuyaDatapoints: [
                [102, "light", tuya.valueConverterBasic.lookup({ dark: false, bright: true })],
                [101, "action", tuya.valueConverterBasic.lookup({ single: 0, double: 1, hold: 2 })],
            ],
        },
        whiteLabel: [{ vendor: "Linkoze", model: "LKMSZ001" }],
    },{
        fingerprint: tuya.fingerprint("TS0202", ["_TYZB01_jytabjkb", "_TZ3000_lltemgsf", "_TYZB01_5nr7ncpl", "_TZ3000_mg4dy6z6", "_TZ3000_bsvqrxru"]),
        model: "TS0202_1",
        vendor: "Tuya",
        description: "Motion sensor",
        // Requires alarm_1_with_timeout https://github.com/Koenkk/zigbee2mqtt/issues/2818#issuecomment-776119586
        fromZigbee: [fz.ias_occupancy_alarm_1_with_timeout, fz.battery],
        toZigbee: [],
        exposes: [e.occupancy(), e.battery_low(), e.battery(), e.battery_voltage()],
        configure: async (device, coordinatorEndpoint) => {
            const endpoint = device.getEndpoint(1);
            await reporting.bind(endpoint, coordinatorEndpoint, ["genPowerCfg"]);
            await reporting.batteryPercentageRemaining(endpoint);
        },
    },{
        fingerprint: tuya.fingerprint("WHD02", ["_TZ3000_hktqahrq"]),
        zigbeeModel: ["TS0202"],
        model: "TS0202",
        vendor: "Tuya",
        description: "Motion sensor",
        whiteLabel: [
            { vendor: "Mercator Ikuü", model: "SMA02P" },
            { vendor: "Tuya", model: "TY-ZPR06" },
            { vendor: "Tesla Smart", model: "TS0202" },
            tuya.whitelabel("MiBoxer", "PIR1-ZB", "PIR sensor", ["_TZ3040_wqmtjsyk"]),
            tuya.whitelabel("Tuya", "ZMS01", "Motion sensor", ["_TZ3000_otvn3lne"]),
            tuya.whitelabel("Nous", "E2", "Motion sensor", ["_TZ3000_h4wnrtck"]),
            tuya.whitelabel("Tuya", "809WZT", "Motion sensor", ["_TZ3040_bb6xaihh"]),
            tuya.whitelabel("Niceboy", "ORBIS Motion Sensor", "Motion sensor", ["_TZ3000_qomxlryd"]),
            tuya.whitelabel("Luminea", "ZX-5311", "Motion sensor", ["_TZ3000_jmrgyl7o"]),
            tuya.whitelabel("Tuya", "HW500A", "Motion sensor", ["_TZ3000_bsvqrxru"]),
            tuya.whitelabel("Nedis", "ZBSM10WT", "Motion sensor", ["_TZ3000_nss8amz9"]),
        ],
        fromZigbee: [fz.ias_occupancy_alarm_1, fz.battery, fz.ias_occupancy_alarm_1_report],
        toZigbee: [],
        exposes: (device, options) => {
            const exps = [e.occupancy(), e.battery_low(), e.battery(), e.battery_voltage()];
            if (!device || !["_TZ3000_bsvqrxru", "_TZ3000_nss8amz9"].includes(device.manufacturerName)) {
                exps.push(e.tamper());
            }
            return exps;
        },
        configure: async (device, coordinatorEndpoint) => {
            const endpoint = device.getEndpoint(1);
            await reporting.bind(endpoint, coordinatorEndpoint, ["genPowerCfg"]);
            try {
                await reporting.batteryPercentageRemaining(endpoint);
                await reporting.batteryVoltage(endpoint);
            }
            catch {
                /* Fails for some https://github.com/Koenkk/zigbee2mqtt/issues/13708 */
            }
        },
    },{
        fingerprint: tuya.fingerprint("TS0202", ["_TZ3000_lf56vpxj", "_TZ3040_o4mkahkc"]),
        model: "ZP01",
        vendor: "Tuya",
        description: "Motion sensor",
        fromZigbee: [fz.ias_occupancy_alarm_1, fz.battery, fz.ias_occupancy_alarm_1_report, fzLocal.ZM35HQ_attr],
        toZigbee: [tzLocal.ZM35HQ_attr],
        exposes: [
            e.occupancy(),
            e.battery_low(),
            e.battery(),
            e.battery_voltage(),
            e.tamper(),
            e.enum("sensitivity", ea.ALL, ["low", "medium", "high"]).withDescription("PIR sensor sensitivity"),
            e.enum("keep_time", ea.ALL, [30, 60, 120]).withDescription("PIR keep time in seconds"),
        ],
        configure: async (device, coordinatorEndpoint) => {
            const endpoint = device.getEndpoint(1);
            await reporting.bind(endpoint, coordinatorEndpoint, ["genPowerCfg"]);
            try {
                await reporting.batteryPercentageRemaining(endpoint);
                await reporting.batteryVoltage(endpoint);
            }
            catch {
                /* Fails for some https://github.com/Koenkk/zigbee2mqtt/issues/13708 */
            }
        },
    },{
        fingerprint: tuya.fingerprint("TS0202", ["_TZ3040_fwxuzcf4", "_TZ3040_msl6wxk9"]),
        model: "ZM-35H-Q",
        vendor: "Tuya",
        description: "Motion sensor",
        fromZigbee: [fz.ias_occupancy_alarm_1, fz.battery, fzLocal.ZM35HQ_attr, legacy.fromZigbee.ZM35HQ_battery],
        toZigbee: [tzLocal.ZM35HQ_attr],
        extend: [m.quirkCheckinInterval(15000)],
        exposes: [
            e.occupancy(),
            e.battery_low(),
            e.battery(),
            e.enum("sensitivity", ea.ALL, ["low", "medium", "high"]).withDescription("PIR sensor sensitivity"),
            e.enum("keep_time", ea.ALL, [30, 60, 120]).withDescription("PIR keep time in seconds"),
        ],
        configure: tuya.configureMagicPacket,
        whiteLabel: [tuya.whitelabel("Aubess", "40ZH-O", "Motion sensor", ["_TZ3040_msl6wxk9"])],
    },{
        fingerprint: tuya.fingerprint("TS0202", ["_TZ3000_mcxw5ehu", "_TZ3000_6ygjfyll", "_TZ3040_6ygjfyll", "_TZ3000_msl6wxk9"]),
        model: "IH012-RT01",
        vendor: "Tuya",
        description: "Motion sensor",
        fromZigbee: [fzLocal.ZM35HQ_attr, fz.battery],
        toZigbee: [tzLocal.ZM35HQ_attr],
        extend: [
            m.quirkCheckinInterval(15000),
            // Occupancy reporting interval is 60s, so allow for one dropped update plus a small safety margin of 5s
            m.iasZoneAlarm({
                zoneType: "occupancy",
                zoneAttributes: ["alarm_1", "battery_low"],
            }),
        ],
        exposes: [
            e.battery(),
            e.battery_voltage(),
            e.enum("sensitivity", ea.ALL, ["low", "medium", "high"]).withDescription("PIR sensor sensitivity"),
            e.enum("keep_time", ea.ALL, [30, 60, 120]).withDescription("PIR keep time in seconds"),
        ],
        configure: async (device, coordinatorEndpoint) => {
            const endpoint = device.getEndpoint(1);
            await reporting.bind(endpoint, coordinatorEndpoint, ["genPowerCfg"]);
            await reporting.batteryPercentageRemaining(endpoint);
            await reporting.batteryVoltage(endpoint);
        },
        whiteLabel: [tuya.whitelabel("Tuya", "ZMS-102", "Motion sensor", ["_TZ3000_msl6wxk9"])],
    },{
        fingerprint: tuya.fingerprint("TS0202", ["_TZ3000_o4mkahkc"]),
        model: "IH012-RT02",
        vendor: "Tuya",
        description: "Motion sensor",
        fromZigbee: [fz.ias_occupancy_alarm_1, fzLocal.ZM35HQ_attr, fz.battery],
        toZigbee: [tzLocal.ZM35HQ_attr],
        extend: [m.quirkCheckinInterval(15000)],
        exposes: [
            e.occupancy(),
            e.battery_low(),
            e.tamper(),
            e.battery(),
            e.battery_voltage(),
            e.enum("sensitivity", ea.ALL, ["low", "medium", "high"]).withDescription("PIR sensor sensitivity"),
            e.enum("keep_time", ea.ALL, [30, 60, 120]).withDescription("PIR keep time in seconds"),
        ],
        configure: async (device, coordinatorEndpoint) => {
            const endpoint = device.getEndpoint(1);
            await reporting.bind(endpoint, coordinatorEndpoint, ["genPowerCfg"]);
            await reporting.batteryPercentageRemaining(endpoint);
            await reporting.batteryVoltage(endpoint);
        },
    },{
        fingerprint: [
            ...tuya.fingerprint("TS0207", [
                "_TZ3000_m0vaazab",
                "_TZ3000_ufttklsz",
                "_TZ3000_nkkl7uzv",
                "_TZ3000_misw04hq",
                "_TZ3000_nlsszmzl",
                "_TZ3000_gszjt2xx",
                "_TZ3000_wlquqiiz",
                "_TZ3000_5k5vh43t",
                "_TZ3000_kxlmv9ag",
                "_TZ3000_wmlc9p9z",
                "_TZ3000_shopg9ss",
                "_TZ3000_n0lphcok",
                "_TZ3000_r80pzsb9",
                "_TZ3000_sgpbz53b",
            ]),
            ...tuya.fingerprint("TS0001", ["_TZ3000_n0lphcok", "_TZ3000_wn65ixz9", "_TZ3000_trdx8uxs", "_TZ3000_gdsvhfao"]),
        ],
        model: "TS0207_repeater",
        vendor: "Tuya",
        description: "Repeater",
        fromZigbee: [fz.linkquality_from_basic],
        toZigbee: [],
        whiteLabel: [
            tuya.whitelabel("Tuya", "TS0001_repeater", "Zigbee signal repeater", [
                "_TZ3000_n0lphcok",
                "_TZ3000_wn65ixz9",
                "_TZ3000_trdx8uxs",
                "_TZ3000_gdsvhfao",
            ]),
        ],
        exposes: [],
    },{
        zigbeeModel: ["TS0207", "FNB54-WTS08ML1.0", "AY222Z", "HS222Z"],
        model: "TS0207_water_leak_detector",
        vendor: "Tuya",
        description: "Water leak detector",
        fromZigbee: [fz.ias_water_leak_alarm_1, fz.battery],
        whiteLabel: [
            { vendor: "CR Smart Home", model: "TS0207" },
            {
                vendor: "AOYAN",
                model: "AY222Z",
                description: "Water leak detector",
                fingerprint: [
                    { modelID: "AY222Z", manufacturerName: "AOYAN" },
                    { modelID: "AY222Z", manufacturerName: "AOYAN  " },
                ],
            },
            {
                vendor: "HYSYIOT",
                model: "HS222Z",
                description: "Water leak detector",
                fingerprint: [
                    { modelID: "HS222Z", manufacturerName: "HYSYIOT" },
                    { modelID: "TS0207", manufacturerName: "HYSYIOT" },
                ],
            },
            tuya.whitelabel("Meian", "SW02", "Water leak sensor", ["_TZ3000_kyb656no"]),
            tuya.whitelabel("Aubess", "IH-K665", "Water leak sensor", ["_TZ3000_kstbkt6a"]),
            tuya.whitelabel("HOBEIAN", "ZG-222ZA", "Water leak sensor", ["_TZ3000_k4ej3ww2", "_TZ3000_abaplimj"]),
            tuya.whitelabel("Tuya", "_TZ3000_mqiev3jk", "Solar powered rain sensor", ["_TZ3000_mqiev3jk"]),
            tuya.whitelabel("Tuya", "TS0207_water_leak_detector_1", "Zigbee water flood sensor + 1m probe cable", [
                "_TZ3000_ocjlo4ea",
                "_TZ3000_upgcbody",
            ]),
            tuya.whitelabel("Tuya", "TS0207_water_leak_detector_3", "Zigbee water leak sensor", ["_TYZB01_sqmd19i1"]),
            tuya.whitelabel("Moes", "ZSS-QY-WL-C-MS", "Zigbee water leak sensor", ["_TZ3000_t6jriawg"]),
            tuya.whitelabel("Tuya", "899WZ", "Water leak detector with 80DB Alarm", ["_TZ3000_mugyhz0q"]),
            tuya.whitelabel("Niceboy", "ORBIS Water Sensor", "Water leak sensor", ["_TZ3000_awvmkayh"]),
            tuya.whitelabel("Nous", "E4", "Water Leakage Sensor)", ["_TZ3000_0s9gukzt"]),
            tuya.whitelabel("Mowe", "MW815R", "Rain sensor", ["_TZ3000_syetgitm"]),
        ],
        toZigbee: [],
        configure: async (device, coordinatorEndpoint) => {
            const endpoint = device.getEndpoint(1);
            await reporting.bind(endpoint, coordinatorEndpoint, ["genPowerCfg"]);
            await reporting.batteryPercentageRemaining(endpoint);
        },
        exposes: (device, options) => {
            const exps = [e.water_leak(), e.battery_low(), e.battery()];
            const noTamperModels = [
                // manufacturerName for models without a tamper sensor
                "_TZ3000_mugyhz0q", // Tuya 899WZ
                "_TZ3000_k4ej3ww2", // Aubess IH-K665
                "_TZ3000_kstbkt6a", // Aubess IH-K665
                "_TZ3000_upgcbody", // Zigbee water leak sensor
                "_TYZB01_ttvdudvx", // Zigbee water leak sensor
            ];
            if (!device || !noTamperModels.includes(device.manufacturerName)) {
                exps.push(e.tamper());
            }
            return exps;
        },
    },{
        fingerprint: tuya.fingerprint("TS0207", ["_TZ3210_tgvtvdoc", "_TZ3210_p68kms0l"]),
        model: "RB-SRAIN01",
        vendor: "Tuya",
        description: "Solar rain sensor",
        fromZigbee: [tuya.fz.datapoints],
        extend: [m.iasZoneAlarm({ zoneType: "rain", zoneAttributes: ["alarm_1"] }), m.battery({ percentageReporting: true })],
        exposes: [
            e.illuminance_raw().withUnit("mV"),
            e.numeric("illuminance_average_20min", ea.STATE).withUnit("mV").withDescription("Illuminance average for the last 20 minutes"),
            e.numeric("illuminance_maximum_today", ea.STATE).withUnit("mV").withDescription("Illuminance maximum for the last 24 hours"),
            e.binary("cleaning_reminder", ea.STATE, true, false).withDescription("Cleaning reminder"),
            e.numeric("rain_intensity", ea.STATE).withUnit("mV").withDescription("Rainfall intensity"),
        ],
        meta: {
            tuyaDatapoints: [
                [4, "battery", tuya.valueConverter.raw],
                [101, "illuminance_raw", tuya.valueConverter.raw],
                [102, "illuminance_average_20min", tuya.valueConverter.raw],
                [103, "illuminance_maximum_today", tuya.valueConverter.raw],
                [104, "cleaning_reminder", tuya.valueConverter.trueFalse1],
                [105, "rain_intensity", tuya.valueConverter.raw],
            ],
        },
    },{
        fingerprint: tuya.fingerprint("TS0101", ["_TYZB01_ijihzffk", "_TZ3210_tfxwxklq", "_TZ3210_2dfy6tol"]),
        model: "TS0101",
        vendor: "Tuya",
        description: "Zigbee Socket",
        whiteLabel: [
            { vendor: "Larkkey", model: "PS080" },
            { vendor: "Mercator Ikuü", model: "SPBS01G" },
            tuya.whitelabel("Mercator Ikuü", "SISW01", "Inline Switch", ["_TZ3210_2dfy6tol"]),
        ],
        extend: [tuya.modernExtend.tuyaBase(), tuya.modernExtend.tuyaOnOff()],
        configure: async (device, coordinatorEndpoint) => {
            const endpoint = device.getEndpoint(1);
            await reporting.bind(endpoint, coordinatorEndpoint, ["genOnOff"]);
            await reporting.onOff(endpoint);
        },
    },{
        fingerprint: tuya.fingerprint("TS0108", ["_TYZB01_7yidyqxd"]),
        model: "TS0108",
        vendor: "Tuya",
        description: "Socket with 2 USB",
        whiteLabel: [{ vendor: "Larkkey", model: "PS580" }],
        extend: [tuya.modernExtend.tuyaBase(), tuya.modernExtend.tuyaOnOff()],
        exposes: [e.switch().withEndpoint("l1"), e.switch().withEndpoint("l2")],
        endpoint: (device) => {
            return { l1: 1, l2: 7 };
        },
        meta: { multiEndpoint: true, disableDefaultResponse: true },
        configure: async (device, coordinatorEndpoint) => {
            await tuya.configureMagicPacket(device, coordinatorEndpoint);
            await reporting.bind(device.getEndpoint(1), coordinatorEndpoint, ["genOnOff"]);
            await reporting.bind(device.getEndpoint(7), coordinatorEndpoint, ["genOnOff"]);
        },
    },{
        fingerprint: tuya.fingerprint("TS0601", [
            "_TZE200_myd45weu",
            "_TZE200_ga1maeof",
            "_TZE200_2se8efxh",
            "_TZE204_myd45weu",
            "_TZE284_myd45weu",
            "_TZE284_oitavov2",
            "_TZE284_2nhqasjh",
            "_TZE284_2se8efxh",
            "_TZE200_9cqcpkgb",
        ]),
        model: "TS0601_soil",
        vendor: "Tuya",
        description: "Soil sensor",
        ota: true,
        extend: [tuya.modernExtend.tuyaBase({ dp: true })],
        exposes: [e.temperature(), e.soil_moisture(), tuya.exposes.temperatureUnit(), e.battery(), tuya.exposes.batteryState()],
        meta: {
            tuyaDatapoints: [
                [3, "soil_moisture", tuya.valueConverter.raw],
                [5, "temperature", tuya.valueConverter.raw],
                [9, "temperature_unit", tuya.valueConverter.temperatureUnit],
                [14, "battery_state", tuya.valueConverter.batteryState],
                [15, "battery", tuya.valueConverter.raw],
            ],
        },
    },{
        fingerprint: tuya.fingerprint("TS0601", ["_TZE284_g2e6cpnw", "_TZE284_sgabhwa6"]),
        model: "TS0601_soil_2",
        vendor: "Tuya",
        description: "Soil sensor",
        extend: [tuya.modernExtend.tuyaBase({ dp: true })],
        exposes: [
            e.soil_moisture(),
            e.numeric("temperature", ea.STATE).withUnit("°C").withValueMin(-10).withValueMax(60).withDescription("Soil temperature"),
            e.numeric("temperature_f", ea.STATE).withUnit("°F").withValueMin(14).withValueMax(140).withDescription("Soil temperature"),
            e
                .numeric("temperature_sensitivity", ea.STATE_SET)
                .withUnit("°C")
                .withValueMin(0.3)
                .withValueMax(1)
                .withValueStep(0.1)
                .withDescription("Temperature sensitivity"),
            e.numeric("humidity_sensitivity", ea.STATE_SET).withUnit("%").withValueMin(1).withValueMax(5).withDescription("Humidity sensitivity"),
            e.enum("temperature_alarm", ea.STATE, ["lower_alarm", "upper_alarm", "cancel"]).withDescription("Temperature alarm state"),
            e.enum("humidity_alarm", ea.STATE, ["lower_alarm", "upper_alarm", "cancel"]).withDescription("Humidity alarm state"),
            e
                .numeric("max_temperature_alarm", ea.STATE_SET)
                .withUnit("°C")
                .withValueMin(0)
                .withValueMax(60)
                .withDescription("Upper temperature limit"),
            e
                .numeric("min_temperature_alarm", ea.STATE_SET)
                .withUnit("°C")
                .withValueMin(0)
                .withValueMax(60)
                .withDescription("Lower temperature limit"),
            e.numeric("max_humidity_alarm", ea.STATE_SET).withUnit("%").withValueMin(0).withValueMax(100).withDescription("Upper humidity limit"),
            e.numeric("min_humidity_alarm", ea.STATE_SET).withUnit("%").withValueMin(0).withValueMax(100).withDescription("Lower humidity limit"),
            e.numeric("schedule_periodic", ea.STATE_SET).withUnit("min").withValueMin(5).withValueMax(60).withDescription("Report sensitivity"),
            e.battery(),
            tuya.exposes.batteryState(),
        ],
        meta: {
            tuyaDatapoints: [
                [3, "soil_moisture", tuya.valueConverter.raw],
                [5, "temperature", tuya.valueConverter.divideBy10],
                // [9, "temp_unit_convert", tuya.valueConverter.temperatureUnitEnum],
                [14, "battery_state", tuya.valueConverter.batteryState],
                [15, "battery", tuya.valueConverter.raw],
                [101, "temperature_alarm", tuya.valueConverter.temperature_humidity_alarm],
                [102, "humidity_alarm", tuya.valueConverter.temperature_humidity_alarm],
                [103, "max_temperature_alarm", tuya.valueConverter.divideBy10],
                [104, "min_temperature_alarm", tuya.valueConverter.divideBy10],
                [105, "max_humidity_alarm", tuya.valueConverter.raw],
                [106, "min_humidity_alarm", tuya.valueConverter.raw],
                [107, "temperature_sensitivity", tuya.valueConverter.divideBy10],
                [108, "humidity_sensitivity", tuya.valueConverter.raw],
                [109, "schedule_periodic", tuya.valueConverter.raw], // detection_interval_time
                [110, "temperature_f", tuya.valueConverter.divideBy10],
                // [111, "temperature_sensitivity_f", tuya.valueConverter.divideBy10],
                // [112, "max_temperature_alarm_f", tuya.valueConverter.divideBy10],
                // [113, "min_temperature_alarm_f", tuya.valueConverter.divideBy10],
            ],
        },
    },{
        fingerprint: tuya.fingerprint("TS0601", [
            "_TZE284_aao3yzhs",
            "_TZE284_nhgdf6qr",
            "_TZE2841000000_nhgdf6qr",
            "_TZE284_ap9owrsa",
            "_TZE284_33bwcga2",
            "_TZE284_wckqztdq",
            "_TZE284_3urschql",
            "_TZE284_tgrzpqf4",
            "_TZE2841000000_tgrzpqf4",
        ]),
        model: "TS0601_soil_3",
        vendor: "Tuya",
        description: "Soil sensor",
        extend: [tuya.modernExtend.tuyaBase({ dp: true })],
        exposes: (device) => [
            e.temperature(),
            e.soil_moisture(),
            ...(device?.manufacturerName === "_TZE284_3urschql"
                ? [e.enum("brightness_level", ea.STATE, ["lower", "low", "normal", "high", "higher"]).withDescription("Brightness level")]
                : []),
            tuya.exposes.temperatureUnit(),
            e.battery(),
            tuya.exposes.batteryState(),
        ],
        meta: {
            tuyaDatapoints: [
                [
                    2,
                    "brightness_level",
                    tuya.valueConverterBasic.lookup({
                        lower: tuya.enum(0),
                        low: tuya.enum(1),
                        normal: tuya.enum(2),
                        high: tuya.enum(3),
                        higher: tuya.enum(4),
                    }),
                ],
                [3, "soil_moisture", tuya.valueConverter.raw],
                [5, "temperature", tuya.valueConverter.divideBy10],
                [9, "temperature_unit", tuya.valueConverter.temperatureUnit],
                [14, "battery_state", tuya.valueConverter.batteryState],
                // https://github.com/Koenkk/zigbee-herdsman-converters/pull/8449
                // [15, "battery", tuya.valueConverterBasic.scale(6, 60, 0, 100)], //device reports back false scaling
                // https://github.com/Koenkk/zigbee2mqtt/issues/26215#issuecomment-3466490289
                [15, "battery", tuya.valueConverter.raw],
            ],
        },
        whiteLabel: [
            tuya.whitelabel("GIEX", "GX04", "Soil Moisture Sensor", ["_TZE284_nhgdf6qr"]),
            tuya.whitelabel("GIEX", "GX06", "Soil Moisture Sensor", ["_TZE284_3urschql"]),
        ],
    },{
        fingerprint: tuya.fingerprint("TS0601", ["_TZE284_noixx2uz"]),
        model: "AR331",
        vendor: "Tuya",
        description: "Thermostatic radiator valve",
        extend: [tuya.modernExtend.tuyaBase({ dp: true, timeStart: "1970" })],
        exposes: [
            e.battery().withUnit("%"),
            e.child_lock(),
            e
                .climate()
                .withPreset(["auto", "manual", "leave"])
                .withSetpoint("current_heating_setpoint", 5, 40, 0.5, ea.STATE_SET)
                .withLocalTemperature(ea.STATE)
                .withSystemMode(["heat"], ea.STATE)
                .withRunningState(["idle", "heat"], ea.STATE),
            ...tuya.exposes.scheduleAllDays(ea.STATE_SET, "HH:MM/C HH:MM/C HH:MM/C HH:MM/C"),
        ],
        meta: {
            tuyaDatapoints: [
                [2, "preset", tuya.valueConverterBasic.lookup({ auto: tuya.enum(0), manual: tuya.enum(1), leave: tuya.enum(2) })],
                [3, "running_state", tuya.valueConverterBasic.lookup({ idle: tuya.enum(0), heat: tuya.enum(1) })],
                [
                    4,
                    "current_heating_setpoint",
                    {
                        from: (value) => value / 10,
                        to: (value, meta) => {
                            const currentPreset = meta.state.preset;
                            let newValue = value;
                            if (newValue < 5)
                                newValue = 5;
                            if (currentPreset === "leave" && newValue > 15)
                                newValue = 15;
                            return Math.round(newValue * 10);
                        },
                    },
                ],
                [
                    5,
                    "local_temperature",
                    {
                        from: (value) => (value > 32767 ? value - 65536 : value) / 10,
                        to: (value) => Math.round(value * 10),
                    },
                ],
                [6, "battery", tuya.valueConverter.raw],
                [7, "child_lock", tuya.valueConverterBasic.lookup({ LOCK: false, UNLOCK: true })],
                [28, "schedule_monday", trv603ScheduleConverter(1)],
                [29, "schedule_tuesday", trv603ScheduleConverter(2)],
                [30, "schedule_wednesday", trv603ScheduleConverter(3)],
                [31, "schedule_thursday", trv603ScheduleConverter(4)],
                [32, "schedule_friday", trv603ScheduleConverter(5)],
                [33, "schedule_saturday", trv603ScheduleConverter(6)],
                [34, "schedule_sunday", trv603ScheduleConverter(7)],
            ],
        },
    },{
        fingerprint: tuya.fingerprint("TS0601", ["_TZE284_4cgmagba"]),
        model: "BHT-209-GCZB",
        vendor: "Beca",
        description: "Battery Zigbee thermostat with dry contact for boiler control",
        extend: [tuya.modernExtend.tuyaBase({ dp: true, forceTimeUpdates: true, timeStart: "1970" })],
        exposes: [
            e.binary("state", ea.STATE_SET, "ON", "OFF").withDescription("Turn the thermostat on/off"),
            e.child_lock(),
            e
                .climate()
                .withLocalTemperature(ea.STATE)
                .withSetpoint("current_heating_setpoint", 5, 45, 0.5, ea.STATE_SET)
                .withLocalTemperatureCalibration(-9, 9, 1, ea.STATE_SET)
                .withSystemMode(["heat"], ea.STATE)
                .withRunningState(["idle", "heat"], ea.STATE),
            e.max_temperature_limit().withUnit("°C").withValueMin(35).withValueMax(45).withValueStep(1),
            e
                .deadzone_temperature()
                .withValueMin(1)
                .withValueMax(5)
                .withValueStep(1)
                .withDescription("The delta between local_temperature and current_heating_setpoint to trigger heating"),
            e.binary("heating_mode", ea.STATE_SET, "ON", "OFF").withDescription("ON = heating, OFF = cooling. Must stay ON for boiler control"),
        ],
        meta: {
            tuyaDatapoints: [
                [1, "state", tuya.valueConverter.onOff],
                [16, "current_heating_setpoint", tuya.valueConverter.divideBy10],
                [18, "deadzone_temperature", tuya.valueConverter.raw],
                [24, "local_temperature", tuya.valueConverter.divideBy10],
                [27, "local_temperature_calibration", tuya.valueConverter.raw],
                [34, "max_temperature_limit", tuya.valueConverter.raw],
                [36, "running_state", tuya.valueConverterBasic.lookup({ idle: 1, heat: 0 })],
                [40, "child_lock", tuya.valueConverter.lockUnlock],
                [104, "heating_mode", tuya.valueConverterBasic.lookup({ ON: true, OFF: false })],
            ],
        },
    },{
        // AR331 Pro: 6 presets (auto/manual/holiday/eco/comfort/standby), 8-slot daily schedules,
        // boost heating, frost protection, summer mode, override temperature, open-window detection.
        fingerprint: tuya.fingerprint("TS0601", ["_TZE284_nbv4tdaz"]),
        model: "AR331Pro",
        vendor: "Tuya",
        description: "Thermostatic radiator valve",
        fromZigbee: [fzLocal.ar331ProDp114Corrector],
        extend: [tuya.modernExtend.tuyaBase({ dp: true, timeStart: "1970" })],
        exposes: [
            e.battery().withUnit("%"),
            e.binary("battery_status", ea.STATE, true, false).withDescription("Battery low warning"),
            e.binary("preheat", ea.STATE, "ON", "OFF").withDescription("Preheat/boost active (read-only status; use boost_heating to control)"),
            e.child_lock(),
            e
                .climate()
                .withPreset(["auto", "manual", "holiday", "comfort", "eco", "standby"])
                .withSetpoint("current_heating_setpoint", 5, 40, 0.5, ea.STATE_SET)
                .withLocalTemperature(ea.STATE)
                .withLocalTemperatureCalibration(-7, 7, 0.5, ea.STATE_SET)
                .withRunningState(["idle", "heat"], ea.STATE),
            e
                .binary("summer_mode", ea.STATE_SET, "ON", "OFF")
                .withDescription("Summer mode: disables heating, valve stays closed. Frost protection temperature remains active as safety net."),
            e
                .enum("heating_cooling_mode", ea.STATE_SET, ["heat", "cool"])
                .withDescription("Heating or cooling mode. In cooling mode valve is closed, works as temperature and window/door sensor."),
            e.eco_temperature().withValueMin(5).withValueMax(20).withValueStep(0.5),
            e.comfort_temperature().withValueMin(5).withValueMax(40).withValueStep(0.5),
            e.text("holiday_time", ea.STATE_SET).withDescription("Holiday start and end in format YYYY/MM/DD HH:MM | YYYY/MM/DD HH:MM"),
            e
                .numeric("frost_protection_temperature", ea.STATE_SET)
                .withUnit("°C")
                .withDescription("Frost protection: valve opens below this temperature")
                .withValueMin(0)
                .withValueMax(15)
                .withValueStep(0.5),
            e.binary("boost_heating", ea.STATE_SET, "ON", "OFF").withDescription("Boost heating: the device will enter boost heating mode."),
            e
                .numeric("boost_time", ea.STATE_SET)
                .withUnit("min")
                .withDescription("Boost duration in minutes")
                .withValueMin(0)
                .withValueMax(1440)
                .withValueStep(30),
            e.binary("window_detection", ea.STATE_SET, "ON", "OFF").withDescription("Enable open-window detection"),
            e.binary("window_open", ea.STATE, "open", "closed").withDescription("Window is currently detected as"),
            e
                .numeric("window_temp", ea.STATE_SET)
                .withUnit("°C")
                .withDescription("Window detection: temperature drop threshold")
                .withValueMin(5)
                .withValueMax(40)
                .withValueStep(0.5),
            e
                .numeric("window_delay", ea.STATE_SET)
                .withUnit("min")
                .withDescription("Window detection: delay before triggering (minutes)")
                .withValueMin(0)
                .withValueMax(1440)
                .withValueStep(1),
            e
                .numeric("window_close_delay", ea.STATE_SET)
                .withUnit("min")
                .withDescription("Window detection: minimum open time before valve closes (minutes)")
                .withValueMin(0)
                .withValueMax(1440)
                .withValueStep(1),
            e.binary("valve_state", ea.STATE, "open", "close").withDescription("Current valve state (read-only)"),
            e.numeric("fault_code", ea.STATE).withDescription("Fault code bitmap (bit 0: program_fault, bit 1: low_battery, bit 2: sensor_fault)"),
            e.enum("screen_orientation", ea.STATE_SET, ["up", "right", "down", "left"]).withDescription("Display orientation"),
            e
                .numeric("display_brightness", ea.STATE_SET)
                .withDescription("Display brightness (1–7)")
                .withValueMin(1)
                .withValueMax(7)
                .withValueStep(1),
            e.binary("override_active", ea.STATE_SET, "ON", "OFF").withDescription("Temporary manual override active"),
            e
                .numeric("override_temperature", ea.STATE_SET)
                .withUnit("°C")
                .withDescription("Temporary manual override temperature")
                .withValueMin(5)
                .withValueMax(40)
                .withValueStep(0.5),
            ...tuya.exposes.scheduleAllDays(ea.STATE_SET, "00:00/16.0 06:00/20.5 09:00/18.0 12:00/21.0 14:00/18.0 17:00/21.0 22:00/16.0 23:00/16.0"),
        ],
        meta: {
            tuyaDatapoints: [
                [1, "preheat", tuya.valueConverter.onOff],
                [
                    2,
                    "preset",
                    tuya.valueConverterBasic.lookup({
                        auto: tuya.enum(0),
                        manual: tuya.enum(1),
                        holiday: tuya.enum(2),
                        eco: tuya.enum(3),
                        comfort: tuya.enum(4),
                        standby: tuya.enum(5),
                    }),
                ],
                // work_state: index 0 = opened = heating, index 1 = closed = idle
                [3, "running_state", tuya.valueConverterBasic.lookup({ heat: tuya.enum(0), idle: tuya.enum(1) })],
                [
                    4,
                    "current_heating_setpoint",
                    {
                        from: (v) => v / 10,
                        to: (v, meta) => {
                            const preset = meta.state?.preset;
                            let val = v;
                            if (val < 5)
                                val = 5;
                            if (val > 40)
                                val = 40;
                            if (preset === "holiday" && val > 15)
                                val = 15;
                            if (preset === "eco" && val > 18)
                                val = 18;
                            if (preset === "comfort" && val < 18.5)
                                val = 18.5;
                            return Math.round(val * 10);
                        },
                    },
                ],
                [5, "local_temperature", { from: (v) => (v > 32767 ? v - 65536 : v) / 10 }],
                [6, "battery", tuya.valueConverter.raw],
                [7, "child_lock", tuya.valueConverterBasic.lookup({ LOCK: false, UNLOCK: true })],
                // DP 9/10: upper/lower_temp stored by device but not enforced — not mapped
                [14, "window_detection", tuya.valueConverter.onOff],
                [15, "window_open", tuya.valueConverterBasic.lookup({ open: tuya.enum(0), closed: tuya.enum(1) })],
                [16, "window_temp", tuya.valueConverter.divideBy10],
                [18, "display_brightness", tuya.valueConverter.raw],
                // DP 19 factory_reset: not triggerable via Zigbee DP — not mapped
                [35, "fault_code", tuya.valueConverter.raw],
                // DP 47: same sign/wrap logic as divideBy10
                [47, "local_temperature_calibration", tuya.valueConverter.divideBy10],
                [49, "valve_state", tuya.valueConverterBasic.lookup({ open: tuya.enum(0), close: tuya.enum(1) })],
                [101, "boost_heating", tuya.valueConverter.onOff],
                // DP 102 boost_timestamp is in seconds (step = 1800); exposed as minutes
                [102, "boost_time", { from: (v) => Math.round(v / 60), to: (v) => Math.round(v) * 60 }],
                [103, "eco_temperature", tuya.valueConverter.divideBy10],
                [104, "comfort_temperature", tuya.valueConverter.divideBy10],
                // DP 105 window_timestamp: delay in seconds, exposed as minutes
                [105, "window_delay", { from: (v) => Math.round(v / 60), to: (v) => Math.round(v) * 60 }],
                [106, "holiday_time", ar331ProHolidayTimeConverter],
                [107, "frost_protection_temperature", tuya.valueConverter.divideBy10],
                // DP 108 window_stoptime: min open duration in seconds, exposed as minutes
                [108, "window_close_delay", { from: (v) => Math.round(v / 60), to: (v) => Math.round(v) * 60 }],
                [109, "heating_cooling_mode", tuya.valueConverterBasic.lookup({ heat: false, cool: true })],
                [110, "battery_status", tuya.valueConverter.raw],
                // DP 111: screen orientation as plain uint32 (degrees), NOT a Tuya enum
                [111, "screen_orientation", tuya.valueConverterBasic.lookup({ up: 0, right: 90, down: 180, left: 270 })],
                // DP 112 pro_mode intentionally not mapped (schedule type; error-prone over Zigbee)
                [113, "summer_mode", tuya.valueConverter.onOff],
                // DP 114: device echoes twice (uint32 BE datatype=2, then 2-byte LE raw datatype=0).
                // Signed int16 underflow when knob turned below 5°C. Clamped here; fzLocal corrector writes back.
                [
                    114,
                    "override_temperature",
                    {
                        from: (v) => {
                            let raw;
                            if (Buffer.isBuffer(v)) {
                                if (v.length < 2)
                                    return null;
                                raw = v.readUInt16LE(0);
                            }
                            else {
                                raw = v;
                            }
                            if (raw > 32767)
                                raw -= 65536;
                            return Math.max(5, Math.min(40, raw / 10));
                        },
                        to: (v) => Math.round(v * 10),
                    },
                ],
                // DP 115 override_active: device ignores external writes — to clear, cycle preset
                [115, "override_active", tuya.valueConverter.onOff],
                // Weekly schedule: 8 timeslots per day, 33-byte raw payload
                // Uses thermostatScheduleDayMultiDPWithDayNumber — identical byte layout [dayNum, HH, MM, TH, TL] × 8
                [28, "schedule_monday", tuya.valueConverter.thermostatScheduleDayMultiDPWithDayNumber(1, 8)],
                [29, "schedule_tuesday", tuya.valueConverter.thermostatScheduleDayMultiDPWithDayNumber(2, 8)],
                [30, "schedule_wednesday", tuya.valueConverter.thermostatScheduleDayMultiDPWithDayNumber(3, 8)],
                [31, "schedule_thursday", tuya.valueConverter.thermostatScheduleDayMultiDPWithDayNumber(4, 8)],
                [32, "schedule_friday", tuya.valueConverter.thermostatScheduleDayMultiDPWithDayNumber(5, 8)],
                [33, "schedule_saturday", tuya.valueConverter.thermostatScheduleDayMultiDPWithDayNumber(6, 8)],
                [34, "schedule_sunday", tuya.valueConverter.thermostatScheduleDayMultiDPWithDayNumber(7, 8)],
            ],
        },
    }];

"use strict";
const {NS,Tze2846ocnqlhnfrequencyConverter,Tze2846ocnqlhnlcdBrightnessConverter,__createBinding,__importStar,__setModuleDefault,am43OpeningMode,am43Position,ar331ProHolidayTimeConverter,bac001SystemMode,bindSlotTS0601SmartSceneKnob,constants_1,convLocal,dpBinary,dpEnumLookup,dpNumeric,dualRailPosition,e,ea,eaycbmThresholds,exposes,ez,fz,fzLocal,fzZosung,getButtonFromGroupId,globalStore,groupIdOffset,hhst001DeadzoneScale,hhst001Schedule,legacy,libColor,logger_1,m,me201wzComputedPercent,me201wzFilterGlitches,me201wzFiltered,me201wzLevel,me201wzLiquidDepthMax,me201wzSetting,me201wzWithInstallationHeight,modeCurtain,modeLight,modeScene,moesZm108mManufacturerName,ms032zColorOrder,ms032zEffects,ms032zLedChips,node_util_1,reporting,sdm01V2Only,sdm01Variant,setupSpm01v25Polling,sixGangIndicatorColorExpose,sixGangIndicatorDatapoints,sixGangIndicatorEndpoints,sixGangIndicatorPayload,sixGangIndicatorToValueConverter,sixGangIndicatorValueConverter,sp107eLedChips,spm01v25Thresholds,spm02Thresholds,statusReady,statusUnassigned,statusWaiting,storeLocal,t3eAction,te,thermosphereScheduleDatapoints,thermosphereScheduleDays,trv603ScheduleConverter,ts0601Cover1TiltManufacturers,ts0601Wsek35umChildrenLockConverter,ts0601Wsek35umModeSetpointConverter,ts130fCoverSwitchType,ts130fCoverSwitchTypeExpose,ts130fPositionKey,tuya,tuyaBase,tuyaLight,tuyaMagicPacket,tuyaWeatherForecast,tvc,tz,tzLocal,tzZosung,utils,utils_1,zcl_1,zht002ProgrammingModeConverter,zigbee_herdsman_1,zosung} = require("./tuya-common.js");
exports.definitions = [{
        fingerprint: [{ modelID: "Arteco", manufacturerName: "A89G12C" }],
        model: "ZS-SF00",
        vendor: "Arteco",
        description: "Soil fertility sensor",
        extend: [tuya.modernExtend.tuyaBase({ dp: true })],
        exposes: [
            e.enum("water_warning", ea.STATE, ["none", "alarm"]).withDescription("Water shortage warning"),
            e.enum("soil_fertility_warning", ea.STATE, ["none", "alarm"]).withDescription("Soil fertility warning"),
            e.battery(),
            e.soil_moisture(),
            e
                .numeric("soil_fertility", ea.STATE)
                .withUnit("μS/cm")
                .withValueMin(0)
                .withValueMax(5000)
                .withDescription("Soil fertility value,between 0-5000"),
            e.temperature(),
            e.humidity(),
            e.illuminance(),
            tuya.exposes.soilSampling(),
            tuya.exposes.soilCalibration(),
            tuya.exposes.humidityCalibration(),
            e
                .numeric("illuminance_calibration", ea.STATE_SET)
                .withValueMin(-15)
                .withValueMax(1000)
                .withValueStep(1)
                .withUnit("lux")
                .withDescription("Illuminance calibration"),
            tuya.exposes.temperatureCalibration(),
            tuya.exposes.soilWarning(),
            e
                .numeric("soil_fertility_warning_setting", ea.STATE_SET)
                .withValueMin(100)
                .withValueMax(5000)
                .withValueStep(1)
                .withUnit("μS/cm")
                .withDescription("When the soil fertility value is lower than what threshold should a warning be issued"),
        ],
        meta: {
            tuyaDatapoints: [
                [3, "soil_moisture", tuya.valueConverter.raw],
                [5, "temperature", tuya.valueConverter.divideBy10],
                [14, "battery", tuya.valueConverter.raw],
                [101, "humidity", tuya.valueConverter.raw],
                [102, "illuminance", tuya.valueConverter.raw],
                [103, "soil_sampling", tuya.valueConverter.raw],
                [104, "soil_calibration", tuya.valueConverter.raw],
                [105, "humidity_calibration", tuya.valueConverter.raw],
                [106, "illuminance_calibration", tuya.valueConverter.raw],
                [107, "temperature_calibration", tuya.valueConverter.divideBy10],
                [110, "soil_warning", tuya.valueConverter.raw],
                [111, "water_warning", tuya.valueConverterBasic.lookup({ none: tuya.enum(0), alarm: tuya.enum(1) })],
                [112, "soil_fertility", tuya.valueConverter.raw],
                [114, "soil_fertility_warning_setting", tuya.valueConverter.raw],
                [115, "soil_fertility_warning", tuya.valueConverterBasic.lookup({ none: tuya.enum(0), alarm: tuya.enum(1) })],
            ],
        },
    },{
        fingerprint: tuya.fingerprint("TS0601", ["_TZE284_8se38w3c", "_TZE2841000000_8se38w3c"]),
        model: "TZ-ZT01_GA4",
        vendor: "Tuya",
        description: "Temperature & humidity Sensor with external probe",
        extend: [tuya.modernExtend.tuyaBase({ dp: true })],
        exposes: [
            e.temperature(),
            e.numeric("temperature_probe", ea.STATE).withUnit("°C").withDescription("Probe temperature"),
            e.humidity(),
            tuya.exposes.batteryState(),
        ],
        meta: {
            tuyaDatapoints: [
                [1, "temperature", tuya.valueConverter.divideBy10],
                [2, "humidity", tuya.valueConverter.raw],
                [3, "battery_state", tuya.valueConverter.batteryState],
                [38, "temperature_probe", tuya.valueConverter.divideBy10],
            ],
        },
    },{
        fingerprint: tuya.fingerprint("TS0601", ["_TZE200_qcasmfan"]),
        model: "GSKS-ZB",
        vendor: "GISE",
        description: "Smoke sensor",
        extend: [tuya.modernExtend.tuyaBase({ dp: true })],
        exposes: [e.battery(), e.tamper(), e.smoke()],
        meta: {
            tuyaDatapoints: [
                [1, "smoke", tuya.valueConverter.trueFalse0],
                [4, "tamper", tuya.valueConverter.raw],
                [15, "battery", tuya.valueConverter.raw],
            ],
        },
    },{
        fingerprint: tuya.fingerprint("TS0601", ["_TZE204_byzdayie"]),
        model: "DDS238-1-Z1",
        vendor: "TOMZN",
        description: "Single phase DIN-rail energy meter with switch function",
        extend: [tuya.modernExtend.tuyaBase({ dp: true })],
        exposes: [tuya.exposes.switch(), e.current(), e.power(), e.voltage(), e.energy()],
        meta: {
            tuyaDatapoints: [
                [1, "state", tuya.valueConverter.onOff],
                [17, "energy", tuya.valueConverter.divideBy100],
                [18, "current", tuya.valueConverter.divideBy1000],
                [19, "power", tuya.valueConverter.divideBy10],
                [20, "voltage", tuya.valueConverter.divideBy10],
            ],
        },
    },{
        fingerprint: tuya.fingerprint("TS0601", ["_TZE200_fphxkxue"]),
        model: "ZVL-PRO",
        vendor: "Nova Digital",
        description: "Water walve",
        extend: [tuya.modernExtend.tuyaBase({ dp: true })],
        exposes: [
            e.switch().setAccess("state", ea.STATE_SET),
            e.battery(),
            e.numeric("countdown", ea.STATE_SET).withUnit("s").withValueMin(0).withValueMax(86400).withDescription("Countdown time in seconds"),
            e.enum("work_state", ea.STATE, ["auto", "manual", "idle"]).withDescription("Current state of operation"),
            e.numeric("water_once", ea.STATE).withUnit("L").withDescription("Consumption from the last watering"),
        ],
        meta: {
            tuyaDatapoints: [
                [1, "state", tuya.valueConverter.onOff],
                [7, "battery", tuya.valueConverter.raw],
                [11, "countdown", tuya.valueConverter.raw],
                [12, "work_state", tuya.valueConverter.raw],
                [5, "water_once", tuya.valueConverter.raw],
                [4, "fault", tuya.valueConverter.raw],
            ],
        },
    },{
        fingerprint: tuya.fingerprint("TS0601", ["_TZE204_wc2w9t1s"]),
        model: "BOT-R9V-ZB",
        vendor: "Beok",
        description: "Wall-mount thermostat",
        extend: [tuya.modernExtend.tuyaBase({ dp: true, timeStart: "1970" })],
        exposes: [
            e
                .climate()
                .withSetpoint("current_heating_setpoint", 5, 60, 0.5, ea.STATE_SET)
                .withLocalTemperature(ea.STATE)
                .withLocalTemperatureCalibration(-9.9, 9.9, 0.1, ea.STATE_SET)
                .withSystemMode(["off", "heat"], ea.STATE_SET)
                .withRunningState(["idle", "heat"], ea.STATE)
                .withPreset(["auto", "manual", "eco"]),
            e.child_lock(),
            e.battery(),
            e.enum("valve_state", ea.STATE, ["open", "close"]).withDescription("Valve state (open/close)"),
            e.binary("frost", ea.STATE_SET, "ON", "OFF").withDescription("Frost protection mode"),
            e
                .numeric("deadzone_temperature", ea.STATE_SET)
                .withUnit("°C")
                .withValueMin(0)
                .withValueMax(5)
                .withValueStep(0.5)
                .withDescription("Temperature deadzone (hysteresis)"),
            e
                .numeric("min_temperature_limit", ea.STATE_SET)
                .withUnit("°C")
                .withValueMin(5)
                .withValueMax(30)
                .withValueStep(0.5)
                .withDescription("Minimum temperature limit"),
            e
                .numeric("max_temperature_limit", ea.STATE_SET)
                .withUnit("°C")
                .withValueMin(15)
                .withValueMax(60)
                .withValueStep(0.5)
                .withDescription("Maximum temperature limit"),
            e
                .numeric("eco_temperature", ea.STATE_SET)
                .withUnit("°C")
                .withValueMin(5)
                .withValueMax(30)
                .withValueStep(0.5)
                .withDescription("Eco mode temperature"),
            ...tuya.exposes.scheduleAllDays(ea.STATE_SET, "HH:MM/C HH:MM/C HH:MM/C HH:MM/C HH:MM/C HH:MM/C"),
        ],
        meta: {
            tuyaDatapoints: [
                [1, "system_mode", tuya.valueConverterBasic.lookup({ heat: true, off: false })],
                [
                    2,
                    "preset",
                    tuya.valueConverterBasic.lookup({
                        auto: tuya.enum(0),
                        manual: tuya.enum(1),
                        eco: tuya.enum(2),
                    }),
                ],
                [10, "frost", tuya.valueConverter.onOff],
                [16, "current_heating_setpoint", tuya.valueConverter.divideBy10],
                [18, "min_temperature_limit", tuya.valueConverter.divideBy10],
                [19, "max_temperature_limit", tuya.valueConverter.divideBy10],
                [24, "local_temperature", tuya.valueConverter.divideBy10],
                [
                    36,
                    null,
                    {
                        from: (v) => {
                            return {
                                valve_state: v === "open" || v === true || v === 1 ? "open" : "close",
                                running_state: v === "open" || v === true || v === 1 ? "heat" : "idle",
                            };
                        },
                    },
                ],
                [40, "child_lock", tuya.valueConverter.lockUnlock],
                [65, "schedule_monday", tuya.valueConverter.thermostatScheduleDayMultiDPWithDayNumber(1, 6)],
                [66, "schedule_tuesday", tuya.valueConverter.thermostatScheduleDayMultiDPWithDayNumber(2, 6)],
                [67, "schedule_wednesday", tuya.valueConverter.thermostatScheduleDayMultiDPWithDayNumber(3, 6)],
                [68, "schedule_thursday", tuya.valueConverter.thermostatScheduleDayMultiDPWithDayNumber(4, 6)],
                [69, "schedule_friday", tuya.valueConverter.thermostatScheduleDayMultiDPWithDayNumber(5, 6)],
                [70, "schedule_saturday", tuya.valueConverter.thermostatScheduleDayMultiDPWithDayNumber(6, 6)],
                [71, "schedule_sunday", tuya.valueConverter.thermostatScheduleDayMultiDPWithDayNumber(7, 6)],
                [107, "battery", tuya.valueConverter.raw],
                [109, "local_temperature_calibration", tuya.valueConverter.divideBy10],
                [112, "deadzone_temperature", tuya.valueConverter.divideBy10],
                [116, "eco_temperature", tuya.valueConverter.divideBy10],
            ],
        },
    },{
        fingerprint: tuya.fingerprint("TS0601", ["_TZE284_roujjevx"]),
        model: "TS0601_smart_temperature_switch",
        vendor: "Tuya",
        description: "Smart temperature switch with manual and automatic modes: heating & cooling",
        extend: [
            tuya.modernExtend.tuyaBase({
                dp: true,
                timeStart: "1970",
                queryOnDeviceAnnounce: true,
                queryOnConfigure: true,
            }),
        ],
        exposes: [
            e
                .numeric("temperature_c", ea.STATE)
                .withUnit("℃")
                .withDescription("Measured temperature in ℃. Device reports it only when it set ℃ unit.")
                .withCategory("diagnostic"),
            e.numeric("temperature_f", ea.STATE).withUnit("℉").withDescription("Measured temperature in ℉").withCategory("diagnostic"),
            e.switch().withDescription("Turn on/off device connected to output"),
            e
                .binary("autowork", ea.ALL, "ON", "OFF")
                .withDescription("Turn on automatic mode to control constant temperature")
                .withCategory("config"),
            e
                .enum("work_mode", ea.ALL, ["heating", "cooling"])
                .withDescription(`
                Heating: switch is turned ON until temperature will increase to setpoint (then will turn OFF). When temperature will go down below set temperature range, switch will turn ON again.
                Cooling: switch is turned ON until temperature will decrease to setpoint (then will turn OFF). When temperature will go up above set temperature range, switch will turn ON again.
            `)
                .withCategory("config"),
            tuya.exposes.temperatureUnit().withAccess(ea.ALL).withCategory("config"),
            e
                .numeric("temperature_c_setpoint", ea.ALL)
                .withUnit("℃")
                .withDescription("Temperature ℃ set point")
                .withCategory("config")
                .withValueMin(-20)
                .withValueMax(102)
                .withValueStep(0.5),
            e
                .numeric("temperature_f_setpoint", ea.ALL)
                .withUnit("℉")
                .withDescription("Temperature ℉ set point")
                .withCategory("config")
                .withValueMin(-4)
                .withValueMax(221)
                .withValueStep(0.5),
            e
                .numeric("temperature_range", ea.ALL)
                .withDescription("The delta between temperature setpoint and measured temperature to trigger heating or cooling")
                .withCategory("config")
                .withValueMin(1)
                .withValueMax(9)
                .withValueStep(0.5),
            tuya.exposes
                .temperatureCalibration()
                .withUnit("℉")
                .withDescription("Temperature calibration always in ℉")
                .withCategory("config")
                .withValueMin(-9)
                .withValueMax(9)
                .withValueStep(1),
            e.binary("cooling_delay_switch", ea.ALL, "ON", "OFF").withDescription("Turn on cooling mode delay").withCategory("config"),
            e
                .numeric("cooling_delay", ea.ALL)
                .withUnit("m")
                .withDescription("Delay to turn on - only for cooling mode")
                .withCategory("config")
                .withValueMin(0)
                .withValueMax(10)
                .withValueStep(1),
            tuya.exposes
                .countdown()
                .withAccess(ea.ALL)
                .withDescription("Countdown to turn device on/off after a certain time")
                .withCategory("config")
                .withValueMax(86400), // 24h
            e
                .list("schedules", ea.SET, exposes
                .composite("schedule", "schedule", ea.SET)
                .withFeature(e.binary("enabled", ea.SET, true, false).withDescription("Enable schedule"))
                .withFeature(e.enum("work_mode", ea.SET, ["heating", "cooling"]))
                .withFeature(e.numeric("temperature_f", ea.SET).withUnit("℉").withDescription("Target temperature in ℉"))
                .withFeature(exposes
                .composite("start", "start", ea.SET)
                .withFeature(e.numeric("hour", ea.SET).withValueMin(0).withValueMax(23).withValueStep(1))
                .withFeature(e.numeric("minute", ea.SET).withValueMin(0).withValueMax(59).withValueStep(1)))
                .withFeature(exposes
                .composite("end", "end", ea.SET)
                .withFeature(e.numeric("hour", ea.SET).withValueMin(0).withValueMax(23).withValueStep(1))
                .withFeature(e.numeric("minute", ea.SET).withValueMin(0).withValueMax(59).withValueStep(1)))
                .withFeature(exposes
                .composite("week_days", "week_days", ea.SET)
                .withFeature(e.binary("sunday", ea.SET, true, false))
                .withFeature(e.binary("monday", ea.SET, true, false))
                .withFeature(e.binary("tuesday", ea.SET, true, false))
                .withFeature(e.binary("wednesday", ea.SET, true, false))
                .withFeature(e.binary("thursday", ea.SET, true, false))
                .withFeature(e.binary("friday", ea.SET, true, false))
                .withFeature(e.binary("saturday", ea.SET, true, false))))
                .withDescription("Schedules for automatic mode work at certain week day and time")
                .withCategory("config")
                .withLengthMax(3),
        ],
        meta: {
            tuyaDatapoints: [
                [2, "state", tuya.valueConverter.onOffNotStrict],
                [4, "countdown", tuya.valueConverter.countdown],
                [7, "schedules", tuya.valueConverter.thermostatSchedule],
                [8, "work_mode", tuya.valueConverterBasic.lookup({ heating: tuya.enum(0), cooling: tuya.enum(2) })],
                [9, "autowork", tuya.valueConverter.onOffNotStrict],
                [20, "temperature_unit", tuya.valueConverter.temperatureUnitEnum],
                [21, "temperature_f_setpoint", tuya.valueConverter.divideBy10],
                [22, "temperature_c_setpoint", tuya.valueConverter.divideBy10],
                [27, "temperature_c", tuya.valueConverter.divideBy10],
                [28, "temperature_f", tuya.valueConverter.divideBy10],
                [29, "temperature_range", tuya.valueConverter.divideBy10],
                [30, "temperature_calibration", tuya.valueConverter.raw],
                // 50: Fault - not mapped
                [55, "cooling_delay", tuya.valueConverter.raw],
                [56, "cooling_delay_switch", tuya.valueConverter.onOffNotStrict],
            ],
        },
    },{
        fingerprint: tuya.fingerprint("TS0601", ["_TZE284_vceqncho", "_TZE284_who1jxwd"]),
        model: "ZIS-01P",
        vendor: "Novato",
        description: "Dual-tech presence sensor (PIR + radar)",
        extend: [tuya.modernExtend.tuyaBase({ dp: true })],
        exposes: [
            e.occupancy(),
            e.illuminance(),
            e.battery(),
            e
                .numeric("presence_distance", ea.STATE_SET)
                .withDescription("Maximum detection distance (1=~2m, 2=~4m, 3=~6m)")
                .withValueMin(1)
                .withValueMax(3)
                .withValueStep(1),
            e
                .numeric("presence_sensitivity", ea.STATE_SET)
                .withDescription("Radar presence detection sensitivity (1=Low, 2=Medium, 3=High)")
                .withValueMin(1)
                .withValueMax(3)
                .withValueStep(1),
            e.binary("radar_switch", ea.STATE_SET, "ON", "OFF").withDescription("Enable or disable radar detection"),
            e
                .numeric("pir_sensitivity", ea.STATE_SET)
                .withDescription("PIR motion sensor sensitivity (1=Low, 2=Medium, 3=High)")
                .withValueMin(1)
                .withValueMax(3)
                .withValueStep(1),
            e
                .numeric("delay_time", ea.STATE_SET)
                .withUnit("s")
                .withDescription("Time delay before reporting no presence (factory default: 30 s)")
                .withValueMin(10)
                .withValueMax(9600)
                .withValueStep(1),
            e.binary("led_switch", ea.STATE_SET, "ON", "OFF").withDescription("Enable or disable LED indicator"),
            e
                .numeric("radar_threshold", ea.STATE_SET)
                .withCategory("config")
                .withDescription("Radar detection threshold, advanced calibration (factory default: 15; manufacturer-recommended range: 10-15)")
                .withValueMin(5)
                .withValueMax(255)
                .withValueStep(1),
            e
                .numeric("pir_threshold", ea.STATE_SET)
                .withCategory("config")
                .withDescription("PIR detection threshold, advanced calibration (factory default: 20)")
                .withValueMin(1)
                .withValueMax(250)
                .withValueStep(1),
        ],
        meta: {
            tuyaDatapoints: [
                [1, "occupancy", tuya.valueConverter.trueFalse1],
                [101, "radar_delay", tuya.valueConverter.raw],
                [102, "presence_distance", tuya.valueConverter.raw],
                [103, "presence_sensitivity", tuya.valueConverter.raw],
                [104, "radar_switch", tuya.valueConverter.onOff],
                [105, "pir_sensitivity", tuya.valueConverter.raw],
                [106, "delay_time", tuya.valueConverter.raw],
                [107, "led_switch", tuya.valueConverter.onOff],
                [108, "illuminance", tuya.valueConverter.raw],
                [109, "battery", tuya.valueConverter.raw],
                [160, "pir_threshold", tuya.valueConverter.raw],
                [161, "pir_trigger_pulses", tuya.valueConverter.raw],
                [162, "pir_trigger_time", tuya.valueConverter.raw],
                [163, "pir_lock_time", tuya.valueConverter.raw],
                [164, "radar_threshold", tuya.valueConverter.raw],
                [165, "radar_distance_door_test", tuya.valueConverter.raw],
            ],
        },
    },{
        fingerprint: tuya.fingerprint("Excellux", ["DHT0001", "DHTA001"]),
        model: "DHT0001",
        vendor: "Excellux",
        whiteLabel: [{ vendor: "Excellux", model: "DHTA001", fingerprint: tuya.fingerprint("Excellux", ["DHTA001"]) }],
        extend: [tuya.modernExtend.tuyaBase({ dp: true })],
        description: "Temperature and humidity sensor",
        exposes: [
            e
                .enum("temperature_warning", ea.STATE, ["none", "low", "high"])
                .withDescription("Temperature warning. Low: temperature is lower than v0 and v1. High: temperature is higher than v0 and v1"),
            e
                .enum("humidity_warning", ea.STATE, ["none", "low", "high"])
                .withDescription("Humidity warning. Low: humidity is lower than v0 and v1. High: humidity is higher than v0 and v1"),
            e.battery(),
            e.temperature(),
            e.humidity(),
            e
                .numeric("sampling_interval", ea.STATE_SET)
                .withValueMin(5)
                .withValueMax(1200)
                .withValueStep(5)
                .withUnit("s")
                .withDescription("Sampling interval"),
            e
                .numeric("temperature_calibration", ea.STATE_SET)
                .withValueMin(-2)
                .withValueMax(2)
                .withValueStep(0.01)
                .withUnit("°C")
                .withDescription("Temperature calibration"),
            e
                .numeric("temperature_v0_set", ea.STATE_SET)
                .withValueMin(-40)
                .withValueMax(85)
                .withValueStep(0.01)
                .withUnit("°C")
                .withDescription("Temperature v0 threshold setting"),
            e
                .numeric("temperature_v1_set", ea.STATE_SET)
                .withValueMin(-40)
                .withValueMax(85)
                .withValueStep(0.01)
                .withUnit("°C")
                .withDescription("Temperature v1 threshold setting"),
            e
                .numeric("humidity_calibration", ea.STATE_SET)
                .withValueMin(-10)
                .withValueMax(10)
                .withValueStep(0.01)
                .withUnit("%")
                .withDescription("Humidity calibration"),
            e
                .numeric("humidity_v0_set", ea.STATE_SET)
                .withValueMin(0)
                .withValueMax(100)
                .withValueStep(0.01)
                .withUnit("%")
                .withDescription("Humidity v0 threshold setting"),
            e
                .numeric("humidity_v1_set", ea.STATE_SET)
                .withValueMin(0)
                .withValueMax(100)
                .withValueStep(0.01)
                .withUnit("%")
                .withDescription("Humidity v1 threshold setting"),
        ],
        meta: {
            tuyaDatapoints: [
                [4, "battery", tuya.valueConverter.raw],
                [5, "temperature", tuya.valueConverter.divideBy100],
                [101, "sampling_interval", tuya.valueConverter.raw],
                [114, "temperature_calibration", tuya.valueConverter.divideBy100],
                [115, "temperature_v0_set", tuya.valueConverter.divideBy100],
                [116, "temperature_v1_set", tuya.valueConverter.divideBy100],
                [117, "temperature_warning", tuya.valueConverterBasic.lookup({ none: tuya.enum(0), low: tuya.enum(1), high: tuya.enum(2) })],
                [118, "humidity", tuya.valueConverter.divideBy100],
                [119, "humidity_calibration", tuya.valueConverter.divideBy100],
                [120, "humidity_v0_set", tuya.valueConverter.divideBy100],
                [121, "humidity_v1_set", tuya.valueConverter.divideBy100],
                [122, "humidity_warning", tuya.valueConverterBasic.lookup({ none: tuya.enum(0), low: tuya.enum(1), high: tuya.enum(2) })],
            ],
        },
    },{
        fingerprint: tuya.fingerprint("Excellux", ["NTCHT01", "NTCHT02", "NTCHT03"]),
        model: "ZG-105NTH",
        vendor: "Excellux",
        extend: [tuya.modernExtend.tuyaBase({ dp: true })],
        description: "Temperature and humidity sensor with probe",
        whiteLabel: [
            tuya.whitelabel("Excellux", "ZG-106NTH", "Temperature and humidity sensor with probe", ["NTCHT02"]),
            tuya.whitelabel("Excellux", "EZ-L01NTH", "Probe Temperature && Temperature && Humidity with LCD", ["NTCHT03"]),
        ],
        exposes: [
            e
                .enum("probe_temperature_warning", ea.STATE, ["none", "low", "high"])
                .withDescription("Probe temperature sensor warning. Low: temperature is lower than v0 and v1. High: temperature is higher than v0 and v1"),
            e
                .enum("temperature_warning", ea.STATE, ["none", "low", "high"])
                .withDescription("Temperature warning. Low: temperature is lower than v0 and v1. High: temperature is higher than v0 and v1"),
            e
                .enum("humidity_warning", ea.STATE, ["none", "low", "high"])
                .withDescription("Humidity warning. Low: humidity is lower than v0 and v1. High: humidity is higher than v0 and v1"),
            e.battery(),
            e
                .numeric("probe_temperature", ea.STATE)
                .withValueMin(-40)
                .withValueMax(120)
                .withValueStep(0.1)
                .withUnit("°C")
                .withDescription("Probe temperature sensor"),
            e.temperature(),
            e.humidity(),
            e
                .numeric("sampling_interval", ea.STATE_SET)
                .withValueMin(5)
                .withValueMax(1200)
                .withValueStep(5)
                .withUnit("s")
                .withDescription("Sampling interval"),
            e
                .numeric("probe_temperature_calibration", ea.STATE_SET)
                .withValueMin(-2)
                .withValueMax(2)
                .withValueStep(0.1)
                .withUnit("°C")
                .withDescription("Probe temperature sensor calibration"),
            e
                .numeric("probe_temperature_v0_set", ea.STATE_SET)
                .withValueMin(-40)
                .withValueMax(125)
                .withValueStep(0.1)
                .withUnit("°C")
                .withDescription("Probe temperature sensor v0 threshold setting"),
            e
                .numeric("probe_temperature_v1_set", ea.STATE_SET)
                .withValueMin(-40)
                .withValueMax(125)
                .withValueStep(0.1)
                .withUnit("°C")
                .withDescription("Probe temperature sensor v1 threshold setting"),
            e
                .numeric("temperature_calibration", ea.STATE_SET)
                .withValueMin(-2)
                .withValueMax(2)
                .withValueStep(0.01)
                .withUnit("°C")
                .withDescription("Temperature calibration"),
            e
                .numeric("temperature_v0_set", ea.STATE_SET)
                .withValueMin(-40)
                .withValueMax(85)
                .withValueStep(0.01)
                .withUnit("°C")
                .withDescription("Temperature v0 threshold setting"),
            e
                .numeric("temperature_v1_set", ea.STATE_SET)
                .withValueMin(-40)
                .withValueMax(85)
                .withValueStep(0.01)
                .withUnit("°C")
                .withDescription("Temperature v1 threshold setting"),
            e
                .numeric("humidity_calibration", ea.STATE_SET)
                .withValueMin(-10)
                .withValueMax(10)
                .withValueStep(0.01)
                .withUnit("%")
                .withDescription("Humidity calibration"),
            e
                .numeric("humidity_v0_set", ea.STATE_SET)
                .withValueMin(0)
                .withValueMax(100)
                .withValueStep(0.01)
                .withUnit("%")
                .withDescription("Humidity v0 threshold setting"),
            e
                .numeric("humidity_v1_set", ea.STATE_SET)
                .withValueMin(0)
                .withValueMax(100)
                .withValueStep(0.01)
                .withUnit("%")
                .withDescription("Humidity v1 threshold setting"),
        ],
        meta: {
            tuyaDatapoints: [
                [1, "probe_temperature", tuya.valueConverter.divideBy10],
                [4, "battery", tuya.valueConverter.raw],
                [5, "temperature", tuya.valueConverter.divideBy100],
                [101, "sampling_interval", tuya.valueConverter.raw],
                [108, "probe_temperature_calibration", tuya.valueConverter.divideBy10],
                [109, "probe_temperature_v0_set", tuya.valueConverter.divideBy10],
                [110, "probe_temperature_v1_set", tuya.valueConverter.divideBy10],
                [112, "probe_temperature_warning", tuya.valueConverterBasic.lookup({ none: tuya.enum(0), low: tuya.enum(1), high: tuya.enum(2) })],
                [114, "temperature_calibration", tuya.valueConverter.divideBy100],
                [115, "temperature_v0_set", tuya.valueConverter.divideBy100],
                [116, "temperature_v1_set", tuya.valueConverter.divideBy100],
                [117, "temperature_warning", tuya.valueConverterBasic.lookup({ none: tuya.enum(0), low: tuya.enum(1), high: tuya.enum(2) })],
                [118, "humidity", tuya.valueConverter.divideBy100],
                [119, "humidity_calibration", tuya.valueConverter.divideBy100],
                [120, "humidity_v0_set", tuya.valueConverter.divideBy100],
                [121, "humidity_v1_set", tuya.valueConverter.divideBy100],
                [122, "humidity_warning", tuya.valueConverterBasic.lookup({ none: tuya.enum(0), low: tuya.enum(1), high: tuya.enum(2) })],
            ],
        },
    },{
        fingerprint: tuya.fingerprint("Excellux", ["PIRIV01"]),
        model: "ZG-104PLV",
        vendor: "Excellux",
        extend: [tuya.modernExtend.tuyaBase({ dp: true })],
        description: "PIR motion sensor, vibration sensor, and light sensor",
        exposes: [
            e.occupancy().withDescription("Presence state, true: motion detected, false: no motion"),
            e.binary("vibration", ea.STATE, true, false).withDescription("Vibration state, true: vibration detected, false: no vibration"),
            e.enum("illuminance_warning", ea.STATE, ["none", "low", "high"]).withDescription("Illuminance warning level"),
            e.battery(),
            e.illuminance(),
            e
                .numeric("vibration_count", ea.STATE)
                .withValueMin(0)
                .withValueMax(500)
                .withValueStep(1)
                .withUnit("times")
                .withDescription("Vibration count detected by the vibration sensor"),
            e
                .numeric("sampling_interval", ea.STATE_SET)
                .withValueMin(5)
                .withValueMax(1200)
                .withValueStep(5)
                .withUnit("s")
                .withDescription("Sampling illuminance interval"),
            e
                .numeric("vibration_sensitivity", ea.STATE_SET)
                .withValueMin(0)
                .withValueMax(50)
                .withValueStep(1)
                .withDescription("Vibration sensitivity"),
            e
                .numeric("illuminance_v0", ea.STATE_SET)
                .withValueMin(0)
                .withValueMax(10000)
                .withValueStep(1)
                .withUnit("lux")
                .withDescription("Illuminance v0 threshold setting"),
            e
                .numeric("illuminance_v1", ea.STATE_SET)
                .withValueMin(0)
                .withValueMax(10000)
                .withValueStep(1)
                .withUnit("lux")
                .withDescription("Illuminance v1 threshold setting"),
            e
                .numeric("illuminance_calibration", ea.STATE_SET)
                .withValueMin(-1000)
                .withValueMax(1000)
                .withValueStep(1)
                .withUnit("lux")
                .withDescription("Illuminance calibration"),
        ],
        meta: {
            tuyaDatapoints: [
                [4, "battery", tuya.valueConverter.raw],
                [1, "occupancy", tuya.valueConverter.trueFalse1],
                [3, "vibration", tuya.valueConverter.raw],
                [6, "vibration_sensitivity", tuya.valueConverter.raw],
                [20, "illuminance", tuya.valueConverter.raw],
                [50, "vibration_count", tuya.valueConverter.raw],
                [101, "sampling_interval", tuya.valueConverter.raw],
                [104, "illuminance_v0", tuya.valueConverter.raw],
                [105, "illuminance_v1", tuya.valueConverter.raw],
                [106, "illuminance_calibration", tuya.valueConverter.raw],
                [107, "illuminance_warning", tuya.valueConverterBasic.lookup({ none: tuya.enum(0), low: tuya.enum(1), high: tuya.enum(2) })],
            ],
        },
    },{
        fingerprint: tuya.fingerprint("Excellux", ["CAT0001"]),
        model: "ZG-102MV",
        vendor: "Excellux",
        extend: [tuya.modernExtend.tuyaBase({ dp: true })],
        description: "Contact sensor and vibration sensor",
        exposes: [
            e.contact(),
            e.binary("vibration", ea.STATE, true, false).withDescription("Vibration state, true: vibration detected, false: no vibration"),
            e.battery(),
            e
                .numeric("vibration_sensitivity", ea.STATE_SET)
                .withValueMin(0)
                .withValueMax(50)
                .withValueStep(1)
                .withDescription("Vibration sensitivity"),
        ],
        meta: {
            tuyaDatapoints: [
                [4, "battery", tuya.valueConverter.raw],
                [7, "contact", tuya.valueConverter.trueFalseInvert],
                [3, "vibration", tuya.valueConverter.raw],
                [6, "vibration_sensitivity", tuya.valueConverter.raw],
            ],
        },
    },{
        fingerprint: tuya.fingerprint("Excellux", ["DSS0010"]),
        model: "ZG-101K",
        vendor: "Excellux",
        extend: [tuya.modernExtend.tuyaBase({ dp: true })],
        description: "Scene switch",
        fromZigbee: [
            fz.command_step,
            fz.command_on,
            fz.command_off,
            fz.command_move_to_color_temp,
            fz.command_move_to_level,
            tuya.fz.multi_action,
            tuya.fz.operation_mode,
        ],
        exposes: [
            e.battery(),
            e.action([
                "single",
                "double",
                "hold",
                "brightness_move_to_level",
                "color_temperature_move",
                "brightness_step_up",
                "brightness_step_down",
                "on",
                "off",
            ]),
            e
                .enum("operation_mode", ea.ALL, ["command", "event"])
                .withDescription('Operation mode: "command" - for group control, "event" - for clicks'),
        ],
        meta: {
            tuyaDatapoints: [[4, "battery", tuya.valueConverter.raw]],
        },
        configure: async (device, coordinatorEndpoint) => {
            const endpoint = device.getEndpoint(1);
            await tuya.configureMagicPacket(device, coordinatorEndpoint);
            await endpoint.write("genOnOff", { tuyaOperationMode: 1 });
            await endpoint.read("genOnOff", ["tuyaOperationMode"]);
            await endpoint.read("genPowerCfg", ["batteryVoltage", "batteryPercentageRemaining"]);
            await reporting.bind(endpoint, coordinatorEndpoint, ["genPowerCfg"]);
            await reporting.bind(endpoint, coordinatorEndpoint, ["genOnOff"]);
            await reporting.batteryPercentageRemaining(endpoint);
        },
    },{
        fingerprint: tuya.fingerprint("Excellux", ["VABRATE"]),
        model: "ZG-103V",
        vendor: "Excellux",
        extend: [tuya.modernExtend.tuyaBase({ dp: true })],
        description: "Vibration sensor",
        exposes: [
            e.binary("vibration", ea.STATE, true, false).withDescription("Vibration state"),
            e.battery(),
            e
                .numeric("vibration_sensitivity", ea.STATE_SET)
                .withValueMin(0)
                .withValueMax(50)
                .withValueStep(1)
                .withDescription("Vibration sensitivity"),
        ],
        meta: {
            tuyaDatapoints: [
                [4, "battery", tuya.valueConverter.raw],
                [3, "vibration", tuya.valueConverter.raw],
                [6, "vibration_sensitivity", tuya.valueConverter.raw],
            ],
        },
    },{
        fingerprint: tuya.fingerprint("TS0601", ["_TZE284_hdml1aav", "_TZE2841000000_hdml1aav"]),
        model: "ZS-300TF",
        vendor: "Excellux",
        description: "Soil fertility sensor",
        extend: [tuya.modernExtend.tuyaBase({ dp: true })],
        exposes: [
            e.enum("water_warning", ea.STATE, ["none", "alarm"]).withDescription("Water shortage warning"),
            e.enum("soil_fertility_warning", ea.STATE, ["none", "low", "high"]).withDescription("Soil fertility warning"),
            e.numeric("battery", ea.STATE).withValueMin(1).withValueMax(100).withValueStep(1).withUnit("%").withDescription("Battery percentage"),
            e.soil_moisture(),
            e
                .numeric("soil_fertility", ea.STATE)
                .withUnit("μS/cm")
                .withValueMin(0)
                .withValueMax(5000)
                .withDescription("Soil fertility value,between 0-5000"),
            e.temperature(),
            e.humidity(),
            e.illuminance(),
            e
                .numeric("report_period", ea.STATE_SET)
                .withValueMin(5)
                .withValueMax(1200)
                .withValueStep(5)
                .withUnit("S")
                .withDescription("sensor reporting period"),
            tuya.exposes.soilCalibration(),
            tuya.exposes.humidityCalibration(),
            e
                .numeric("illuminance_calibration", ea.STATE_SET)
                .withValueMin(-15)
                .withValueMax(1000)
                .withValueStep(1)
                .withUnit("lux")
                .withDescription("Illuminance calibration"),
            tuya.exposes.temperatureCalibration(),
            tuya.exposes.soilWarning(),
            e
                .numeric("soil_fertility_calibration", ea.STATE_SET)
                .withValueMin(-1000)
                .withValueMax(1000)
                .withValueStep(5)
                .withUnit("μS/cm")
                .withDescription("Soil Fertility Calibration"),
            e
                .numeric("soil_fertility_set_v0", ea.STATE_SET)
                .withValueMin(0)
                .withValueMax(5000)
                .withValueStep(1)
                .withUnit("μS/cm")
                .withDescription("When the soil fertility value is lower than what threshold should a warning be issued"),
            e
                .numeric("soil_fertility_set_v1", ea.STATE_SET)
                .withValueMin(0)
                .withValueMax(5000)
                .withValueStep(1)
                .withUnit("μS/cm")
                .withDescription("When the soil fertility value is lower than what threshold should a warning be issued"),
        ],
        meta: {
            tuyaDatapoints: [
                [3, "soil_moisture", tuya.valueConverter.raw],
                [5, "temperature", tuya.valueConverter.divideBy10],
                [15, "battery", tuya.valueConverter.raw],
                [101, "humidity", tuya.valueConverter.raw],
                [102, "illuminance", tuya.valueConverter.raw],
                [103, "report_period", tuya.valueConverter.raw],
                [104, "soil_calibration", tuya.valueConverter.raw],
                [105, "humidity_calibration", tuya.valueConverter.raw],
                [106, "illuminance_calibration", tuya.valueConverter.raw],
                [107, "temperature_calibration", tuya.valueConverter.divideBy10],
                [110, "soil_warning", tuya.valueConverter.raw],
                [111, "water_warning", tuya.valueConverterBasic.lookup({ none: tuya.enum(0), alarm: tuya.enum(1) })],
                [112, "soil_fertility", tuya.valueConverter.raw],
                [113, "soil_fertility_calibration", tuya.valueConverter.raw],
                [114, "soil_fertility_set_v0", tuya.valueConverter.raw],
                [115, "soil_fertility_set_v1", tuya.valueConverter.raw],
                [116, "soil_fertility_warning", tuya.valueConverterBasic.lookup({ none: tuya.enum(0), low: tuya.enum(1), high: tuya.enum(2) })],
            ],
        },
    },{
        fingerprint: tuya.fingerprint("TS0601", ["_TZD200_7sa1ogeny", "_TZE200_7sa1ogeny", "_TZD200_sa1ogeny", "_TZE200_sa1ogeny"]),
        zigbeeModel: ["HS300TF"],
        model: "HS300TF",
        vendor: "HYSYIOT",
        description: "Solar soil moisture, temperature, humidity, illuminance and fertility sensor",
        extend: [tuya.modernExtend.tuyaBase({ dp: true })],
        exposes: [
            e.enum("water_warning", ea.STATE, ["none", "alarm"]).withDescription("Water shortage warning"),
            e.enum("soil_fertility_warning", ea.STATE, ["none", "low", "high"]).withDescription("Soil fertility warning"),
            e.battery(),
            e.soil_moisture(),
            e.numeric("soil_fertility", ea.STATE).withUnit("μS/cm").withValueMin(0).withValueMax(5000).withDescription("Soil fertility value"),
            e.temperature(),
            tuya.exposes.temperatureUnit(),
            e.humidity(),
            e.illuminance(),
            e
                .numeric("report_period", ea.STATE_SET)
                .withValueMin(5)
                .withValueMax(1200)
                .withValueStep(5)
                .withUnit("s")
                .withDescription("Sensor reporting period"),
            tuya.exposes.soilCalibration(),
            tuya.exposes.humidityCalibration(),
            e
                .numeric("illuminance_calibration", ea.STATE_SET)
                .withValueMin(-15)
                .withValueMax(1000)
                .withValueStep(1)
                .withUnit("lux")
                .withDescription("Illuminance calibration"),
            tuya.exposes.temperatureCalibration(),
            tuya.exposes.soilWarning(),
            e
                .numeric("soil_fertility_calibration", ea.STATE_SET)
                .withValueMin(-1000)
                .withValueMax(1000)
                .withValueStep(5)
                .withUnit("μS/cm")
                .withDescription("Soil fertility calibration"),
            e
                .numeric("soil_fertility_set_v0", ea.STATE_SET)
                .withValueMin(0)
                .withValueMax(5000)
                .withValueStep(1)
                .withUnit("μS/cm")
                .withDescription("Soil fertility low warning threshold"),
            e
                .numeric("soil_fertility_set_v1", ea.STATE_SET)
                .withValueMin(0)
                .withValueMax(5000)
                .withValueStep(1)
                .withUnit("μS/cm")
                .withDescription("Soil fertility high warning threshold"),
        ],
        meta: {
            tuyaDatapoints: [
                [3, "soil_moisture", tuya.valueConverter.raw],
                [5, "temperature", tuya.valueConverter.divideBy10],
                [9, "temperature_unit", tuya.valueConverter.temperatureUnitEnum],
                [15, "battery", tuya.valueConverter.raw],
                [101, "humidity", tuya.valueConverter.raw],
                [102, "illuminance", tuya.valueConverter.raw],
                [103, "report_period", tuya.valueConverter.raw],
                [104, "soil_calibration", tuya.valueConverter.raw],
                [105, "humidity_calibration", tuya.valueConverter.raw],
                [106, "illuminance_calibration", tuya.valueConverter.raw],
                [107, "temperature_calibration", tuya.valueConverter.divideBy10],
                [110, "soil_warning", tuya.valueConverter.raw],
                [111, "water_warning", tuya.valueConverterBasic.lookup({ none: tuya.enum(0), alarm: tuya.enum(1) })],
                [112, "soil_fertility", tuya.valueConverter.raw],
                [113, "soil_fertility_calibration", tuya.valueConverter.raw],
                [114, "soil_fertility_set_v0", tuya.valueConverter.raw],
                [115, "soil_fertility_set_v1", tuya.valueConverter.raw],
                [116, "soil_fertility_warning", tuya.valueConverterBasic.lookup({ none: tuya.enum(0), low: tuya.enum(1), high: tuya.enum(2) })],
            ],
        },
    },{
        fingerprint: tuya.fingerprint("TS0601", ["_TZE204_qaxkdgyt"]),
        model: "JKD-816COM-Z",
        vendor: "Tuya",
        description: "Carbon monoxide & gas sensor",
        extend: [tuya.modernExtend.tuyaBase({ dp: true })],
        exposes: [
            e.carbon_monoxide(),
            e.co().withUnit("ppm"),
            e.gas(),
            tuya.exposes.gasValue().withUnit("LEL"),
            e.binary("silence", ea.STATE_SET, true, false).withDescription("Mute the alarm buzzer"),
            e.enum("self_test", ea.STATE, ["checking", "check_success", "check_failure", "others"]),
            e
                .enum("fault", ea.STATE, ["none", "fault", "serious_fault", "sensor_fault", "probe_fault", "power_fault"])
                .withDescription("Fault status of the device (none = no fault)"),
        ],
        meta: {
            tuyaDatapoints: [
                [1, "gas", tuya.valueConverter.raw],
                [2, "gas_value", tuya.valueConverter.raw],
                [18, "carbon_monoxide", tuya.valueConverter.raw],
                [19, "co", tuya.valueConverter.raw],
                [16, "silence", tuya.valueConverter.raw],
                [
                    9,
                    "self_test",
                    tuya.valueConverterBasic.lookup({
                        checking: tuya.enum(0),
                        check_success: tuya.enum(1),
                        check_failure: tuya.enum(2),
                        others: tuya.enum(3),
                    }),
                ],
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
            ],
        },
    },{
        fingerprint: tuya.fingerprint("TS0601", ["_TZE200_seq9cm6u"]),
        model: "TS0601_bed_presence_sensor",
        vendor: "Tuya",
        description: "Pressure Sensing Strap/Bed Occupancy Sensor",
        extend: [tuya.modernExtend.tuyaBase({ dp: true })],
        exposes: [
            e.occupancy(),
            e.battery(),
            e.illuminance(),
            exposes.enum("sensitivity", ea.ALL, ["low", "middle", "high"]).withDescription("Sensitivity"),
            exposes
                .numeric("interval_time", ea.ALL)
                .withUnit("min")
                .withValueMin(5)
                .withValueMax(720)
                .withValueStep(5)
                .withDescription("Sampling interval"),
            exposes
                .numeric("presence_delay", ea.ALL)
                .withUnit("s")
                .withValueMin(0)
                .withValueMax(3600)
                .withValueStep(1)
                .withDescription("Delay to report no presence"),
            exposes
                .numeric("presence_time", ea.ALL)
                .withUnit("s")
                .withValueMin(0)
                .withValueMax(3600)
                .withValueStep(1)
                .withDescription("Delay to report presence"),
            exposes
                .enum("work_state", ea.STATE, ["presence", "none", "presence_5min", "presence_30min", "none_5min", "none_30min"])
                .withDescription("Summary of the state of the device"),
        ],
        meta: {
            tuyaDatapoints: [
                [1, "occupancy", tuya.valueConverter.trueFalse0],
                [4, "battery", tuya.valueConverter.raw],
                [
                    9,
                    "sensitivity",
                    tuya.valueConverterBasic.lookup({
                        low: tuya.enum(0),
                        middle: tuya.enum(1),
                        high: tuya.enum(2),
                    }),
                ],
                [12, "illuminance", tuya.valueConverter.raw],
                [101, "interval_time", tuya.valueConverter.raw],
                [102, "presence_delay", tuya.valueConverter.raw],
                [103, "presence_time", tuya.valueConverter.raw],
                [
                    104,
                    "work_state",
                    tuya.valueConverterBasic.lookup({
                        presence: tuya.enum(0),
                        none: tuya.enum(1),
                        presence_5min: tuya.enum(2),
                        presence_30min: tuya.enum(3),
                        none_5min: tuya.enum(4),
                        none_30min: tuya.enum(5),
                    }),
                ],
            ],
        },
    },{
        fingerprint: tuya.fingerprint("TS0601", ["_TZE200_hbnfokum"]),
        model: "TS0601_water_valve_1",
        vendor: "Tuya",
        description: "Water valve",
        extend: [tuya.modernExtend.tuyaBase({ dp: true })],
        exposes: [
            e.switch(),
            e
                .numeric("position", ea.STATE_SET)
                .withUnit("%")
                .withValueMin(0)
                .withValueMax(100)
                .withValueStep(10)
                .withDescription("Target valve position"),
            e
                .numeric("position_current", ea.STATE)
                .withUnit("%")
                .withValueMin(0)
                .withValueMax(100)
                .withValueStep(10)
                .withDescription("Current valve position (feedback, steps of 10%)"),
        ],
        meta: {
            tuyaDatapoints: [
                [1, "state", tuya.valueConverter.onOff],
                [101, "position", tuya.valueConverter.raw],
                [102, "position_current", tuya.valueConverter.raw],
            ],
        },
    },{
        fingerprint: tuya.fingerprint("Excellux", ["C6B7KM9"]),
        model: "ZG-301A",
        vendor: "Excellux",
        description: "PIR Motion Sensor Light with Night Light Function",
        extend: [tuya.modernExtend.tuyaBase({ dp: true })],
        exposes: [
            e
                .switch("Light trigger switch")
                .setAccess("state", ea.STATE_SET)
                .withDescription("Button/switch style control from HA: ON triggers light-on behavior, OFF sends light-off command."),
            e.enum("presence_state", ea.STATE, ["NONE", "PRESENCE"]).withDescription("NONE: no presence, PRESENCE: presence"),
            e.numeric("battery_value", ea.STATE).withDescription("Battery value in %"),
            e.illuminance(),
            e
                .numeric("bright_value", ea.STATE_SET)
                .withDescription("When the light brightness is activated after the lights are turned on")
                .withValueMin(5)
                .withValueMax(100)
                .withValueStep(1),
            e
                .numeric("presence_time", ea.STATE_SET)
                .withDescription("How long to wait before turning on the lights after detecting a person and meeting the light conditions")
                .withValueMin(0)
                .withValueMax(60)
                .withUnit("s")
                .withValueStep(1),
            e
                .numeric("presence_delay", ea.STATE_SET)
                .withDescription("How long after no one is detected will the lights turn off")
                .withValueMin(5)
                .withValueMax(1800)
                .withUnit("s")
                .withValueStep(1),
            e
                .numeric("illuminance_trig", ea.STATE_SET)
                .withDescription("Detection is only allowed when the illuminance is less than the current value.")
                .withValueMin(0)
                .withValueMax(10000)
                .withUnit("lx")
                .withValueStep(1),
            e
                .numeric("detection_cycle", ea.STATE_SET)
                .withDescription("How often is the battery level and illuminance detected")
                .withValueMin(10)
                .withValueMax(1200)
                .withValueStep(5)
                .withUnit("s"),
        ],
        meta: {
            tuyaDatapoints: [
                [1, "presence_state", tuya.valueConverterBasic.lookup({ NONE: tuya.enum(0), PRESENCE: tuya.enum(1) })],
                [13, "state", tuya.valueConverter.onOff],
                [14, "battery_value", tuya.valueConverter.raw],
                [20, "illuminance", tuya.valueConverter.raw],
                [100, "bright_value", tuya.valueConverter.raw],
                [101, "illuminance_trig", tuya.valueConverter.raw],
                [102, "presence_time", tuya.valueConverter.raw],
                [103, "presence_delay", tuya.valueConverter.raw],
                [104, "detection_cycle", tuya.valueConverter.raw],
            ],
        },
    },{
        fingerprint: tuya.fingerprint("TS0601", ["_TZE284_4vbj3fxh"]),
        model: "L2-T-F-MF",
        vendor: "Tuya",
        description: "Smart Zigbee fan coil thermostat",
        extend: [tuya.modernExtend.tuyaBase({ dp: true, timeStart: "1970" })],
        exposes: [
            e
                .climate()
                .withLocalTemperature(ea.STATE)
                .withSystemMode(["off", "cool", "heat", "fan_only"], ea.STATE_SET)
                .withFanMode(["low", "medium", "high", "auto"], ea.STATE_SET)
                .withSetpoint("current_heating_setpoint", 5, 45, 0.5, ea.STATE_SET),
            e
                .numeric("local_temperature_calibration", ea.STATE_SET)
                .withUnit("°C")
                .withValueMin(-9)
                .withValueMax(9)
                .withValueStep(1)
                .withDescription("Temperature compensation setting"),
            e.numeric("screen_brightness", ea.STATE_SET).withValueMin(1).withValueMax(9).withValueStep(1).withDescription("Display brightness level"),
            e
                .numeric("deadzone_temperature", ea.STATE_SET)
                .withUnit("°C")
                .withValueMin(0.5)
                .withValueMax(5)
                .withValueStep(0.5)
                .withDescription("Temperature deadzone"),
            e
                .numeric("min_temperature_limit", ea.STATE_SET)
                .withUnit("°C")
                .withValueMin(5)
                .withValueMax(15)
                .withValueStep(1)
                .withDescription("Minimum temperature limit"),
            e
                .numeric("max_temperature_limit", ea.STATE_SET)
                .withUnit("°C")
                .withValueMin(16)
                .withValueMax(45)
                .withValueStep(1)
                .withDescription("Maximun temperature limit"),
            e.enum("child_lock", ea.STATE_SET, ["locked", "unlocked"]).withDescription("Child lock"),
            e
                .numeric("eco_temperature_heating", ea.STATE_SET)
                .withUnit("°C")
                .withValueMin(20)
                .withValueMax(30)
                .withValueStep(1)
                .withDescription("Eco heating temperature"),
            e
                .numeric("eco_temperature_cooling", ea.STATE_SET)
                .withUnit("°C")
                .withValueMin(20)
                .withValueMax(30)
                .withValueStep(1)
                .withDescription("Eco cooling temperature"),
        ],
        meta: {
            tuyaDatapoints: [
                [
                    1,
                    "state",
                    {
                        from: (v, meta) => {
                            // when the thermstat is returned to ON, we setup to fan_only, but would be better
                            // to remain in the mode it was (and it is, even while off)
                            meta.state.system_mode = v === true ? (meta.state.system_mode_device ?? "fan_only") : "off";
                            delete meta.state.state;
                            return null;
                        },
                    },
                ],
                [
                    2,
                    "system_mode",
                    {
                        to: async (v, meta) => {
                            const ep = meta.device.endpoints[0];
                            if (v === "off") {
                                // mode off we redirect to datapoint 1, and that is
                                await tuya.sendDataPointBool(ep, 1, false, "dataRequest", 1);
                                return;
                            }
                            // any other mode, we force ON state
                            await tuya.sendDataPointBool(ep, 1, true, "dataRequest", 1);
                            if (v === "cool")
                                await tuya.sendDataPointEnum(ep, 2, 0, "dataRequest", 1);
                            if (v === "heat")
                                await tuya.sendDataPointEnum(ep, 2, 1, "dataRequest", 1);
                            if (v === "fan_only")
                                await tuya.sendDataPointEnum(ep, 2, 2, "dataRequest", 1);
                        },
                        from: (v, meta) => {
                            const modes = ["cool", "heat", "fan_only"];
                            meta.state.system_mode_device = modes[v];
                            return modes[v];
                        },
                    },
                ],
                [16, "local_temperature", tuya.valueConverter.divideBy10],
                [18, "min_temperature_limit", tuya.valueConverter.divideBy10],
                [34, "max_temperature_limit", tuya.valueConverter.divideBy10],
                [
                    39,
                    "child_lock",
                    tuya.valueConverterBasic.lookup({
                        unlocked: false,
                        locked: true,
                    }),
                ],
                [
                    49,
                    "fan_mode",
                    tuya.valueConverterBasic.lookup({
                        auto: tuya.enum(0),
                        high: tuya.enum(1),
                        medium: tuya.enum(2),
                        low: tuya.enum(3),
                    }),
                ],
                [50, "current_heating_setpoint", tuya.valueConverter.divideBy10],
                [101, "screen_brightness", tuya.valueConverter.raw],
                [102, "local_temperature_calibration", tuya.valueConverter.raw],
                [104, "deadzone_temperature", tuya.valueConverter.divideBy10],
                [107, "eco_temperature_heating", tuya.valueConverter.raw],
                [109, "eco_temperature_cooling", tuya.valueConverter.raw],
            ],
        },
    },{
        fingerprint: [{ modelID: "TS0601", manufacturerName: "_TZE200_spyvfeti" }],
        model: "HD-T1000",
        vendor: "Heat Decor",
        description: "Floor thermostat",
        extend: [tuya.modernExtend.tuyaBase({ dp: true })],
        exposes: [
            e
                .climate()
                .withSystemMode(["off", "heat"], ea.STATE_SET)
                .withRunningState(["idle", "heat"], ea.STATE)
                .withLocalTemperature(ea.STATE)
                .withLocalTemperatureCalibration(-9, 9, 1, ea.STATE_SET)
                .withSetpoint("current_heating_setpoint", 5, 35, 0.5, ea.STATE_SET),
            e.enum("work_mode", ea.STATE_SET, ["manual", "schedule"]),
            e.binary("child_lock", ea.STATE_SET, true, false),
            e.binary("frost_protection", ea.STATE_SET, true, false),
            e.binary("window_detection", ea.STATE_SET, true, false),
            e.numeric("max_air_temperature", ea.STATE_SET).withUnit("°C").withValueMin(35).withValueMax(95).withValueStep(0.5),
            e.numeric("max_floor_temperature", ea.STATE_SET).withUnit("°C").withValueMin(5).withValueMax(60).withValueStep(0.5),
            e.numeric("deadzone_temperature", ea.STATE_SET).withUnit("°C").withValueMin(0.5).withValueMax(5).withValueStep(0.5),
            e.numeric("window_detection_time", ea.STATE_SET).withUnit("min").withValueMin(2).withValueMax(30).withValueStep(1),
            e.numeric("window_detection_temperature", ea.STATE_SET).withUnit("°C").withValueMin(2).withValueMax(4).withValueStep(1),
            e.numeric("window_detection_recovery_time", ea.STATE_SET).withUnit("min").withValueMin(10).withValueMax(60).withValueStep(1),
        ],
        meta: {
            tuyaDatapoints: [
                [1, "system_mode", tuya.valueConverterBasic.lookup({ heat: true, off: false })],
                [2, "work_mode", tuya.valueConverterBasic.lookup({ manual: tuya.enum(0), schedule: tuya.enum(1) })],
                [3, "running_state", tuya.valueConverterBasic.lookup({ heat: 0, idle: 1 })],
                [10, "frost_protection", tuya.valueConverter.raw],
                [8, "window_detection", tuya.valueConverter.raw],
                [16, "current_heating_setpoint", tuya.valueConverter.divideBy10],
                [19, "max_air_temperature", tuya.valueConverter.divideBy10],
                [24, "local_temperature", tuya.valueConverter.divideBy10],
                [27, "local_temperature_calibration", tuya.valueConverter.raw],
                [40, "child_lock", tuya.valueConverter.raw],
                [101, "max_floor_temperature", tuya.valueConverter.divideBy10],
                [102, "deadzone_temperature", tuya.valueConverter.divideBy10],
                [104, "window_detection_time", tuya.valueConverter.raw],
                [105, "window_detection_temperature", tuya.valueConverter.raw],
                [106, "window_detection_recovery_time", tuya.valueConverter.raw],
            ],
        },
    },{
        fingerprint: tuya.fingerprint("TS0601", ["_TZE204_gm8h14wy", "_TZE28C1000000_yxun3xvr"]),
        model: "TS0601_1gang_switch",
        vendor: "Tuya",
        description: "1 gang touch panel switch with backlight and child lock",
        extend: [tuya.modernExtend.tuyaBase({ dp: true })],
        exposes: [
            e.switch().setAccess("state", ea.STATE_SET),
            e.power_on_behavior().withAccess(ea.STATE_SET),
            e.binary("backlight_mode", ea.STATE_SET, "ON", "OFF").withDescription("Backlight"),
            e.binary("child_lock", ea.STATE_SET, "ON", "OFF").withDescription("Child Lock"),
        ],
        meta: {
            tuyaDatapoints: [
                [1, "state", tuya.valueConverter.onOff],
                [14, "power_on_behavior", tuya.valueConverter.powerOnBehaviorEnum],
                [16, "backlight_mode", tuya.valueConverter.onOff],
                [101, "child_lock", tuya.valueConverter.onOff],
            ],
        },
    },{
        fingerprint: [{ modelID: "TS0601", manufacturerName: "_TZE204_trwaxi57" }],
        model: "TS0601_cover_switch_2",
        vendor: "Tuya",
        description: "2 gang switch and cover control touch panel with backlight and child lock",
        extend: [tuya.modernExtend.tuyaBase({ dp: true })],
        exposes: [
            te.coverPosition(),
            e.switch().withEndpoint("l1"),
            e.switch().withEndpoint("l2"),
            e.binary("backlight_mode", ea.STATE_SET, "ON", "OFF").withDescription("Backlight"),
            te.motorDirection(),
            e.enum("calibration", ea.STATE_SET, ["START", "END"]).withDescription("Calibration"),
            e.binary("child_lock", ea.STATE_SET, "ON", "OFF").withDescription("Child Lock"),
        ],
        endpoint: (device) => {
            return { l1: 1, l2: 1 };
        },
        meta: {
            multiEndpoint: true,
            tuyaDatapoints: [
                [1, "state", tuya.valueConverter.coverAction],
                [2, "position", tuya.valueConverter.coverPosition],
                [
                    3,
                    "calibration",
                    tuya.valueConverterBasic.lookup({
                        START: tuya.enum(0),
                        END: tuya.enum(1),
                    }),
                ],
                [7, "backlight_mode", tuya.valueConverter.onOff],
                [8, "motor_direction", tuya.valueConverter.tubularMotorDirection],
                [102, "child_lock", tuya.valueConverter.onOff],
                [107, "state_l2", tuya.valueConverter.onOff],
                [108, "state_l1", tuya.valueConverter.onOff],
            ],
        },
    },{
        fingerprint: [{ modelID: "TS0601", manufacturerName: "_TZE204_ccgyhbvd" }],
        model: "TS0601_3gang_switch",
        vendor: "Tuya",
        description: "3 gang touch panel switch with backlight and child lock",
        extend: [tuya.modernExtend.tuyaBase({ dp: true })],
        exposes: [
            e.switch().withEndpoint("l1"),
            e.switch().withEndpoint("l2"),
            e.switch().withEndpoint("l3"),
            e.power_on_behavior().withAccess(ea.STATE_SET),
            e.binary("backlight_mode", ea.STATE_SET, "ON", "OFF").withDescription("Backlight"),
            e.binary("child_lock", ea.STATE_SET, "ON", "OFF").withDescription("Child Lock"),
        ],
        endpoint: (device) => {
            return { l1: 1, l2: 1, l3: 1 };
        },
        meta: {
            multiEndpoint: true,
            tuyaDatapoints: [
                [1, "state_l1", tuya.valueConverter.onOff],
                [2, "state_l2", tuya.valueConverter.onOff],
                [3, "state_l3", tuya.valueConverter.onOff],
                [14, "power_on_behavior", tuya.valueConverter.powerOnBehaviorEnum],
                [16, "backlight_mode", tuya.valueConverter.onOff],
                [101, "child_lock", tuya.valueConverter.onOff],
            ],
        },
    },{
        fingerprint: tuya.fingerprint("TS0601", ["_TZE284_0kihjsys"]),
        model: "_TZE284_0kihjsys",
        vendor: "EyZEE",
        description: "5-Gang TZExxx Zigbee Touch Switch",
        extend: [tuya.modernExtend.tuyaBase({ dp: true })],
        exposes: [
            e.switch().withEndpoint("l1"),
            e.switch().withEndpoint("l2"),
            e.switch().withEndpoint("l3"),
            e.switch().withEndpoint("l4"),
            e.switch().withEndpoint("l5"),
            e
                .binary("couple_decouple", ea.STATE_SET, "ON", "OFF")
                .withDescription("Effective with EyZEE Decouplar switch only. " +
                "Couple/Decouple: Click ON, then DOUBLE-TAP the physical button to activate Decouple mode. " +
                "Click OFF, then DOUBLE-TAP the physical button to deactivate Decouple mode."),
            e
                .enum("indicator_mode", ea.STATE_SET, ["off", "on_off_status", "switch_position"])
                .withDescription("Indicator Mode: off=Backlight off, on_off_status=Red ON / Blue OFF, switch_position=Pink ON / Off when OFF"),
            e.enum("restart_status_1", ea.STATE_SET, ["off", "on", "previous"]).withDescription("Power-on behavior for Switch 1"),
            e.enum("restart_status_2", ea.STATE_SET, ["off", "on", "previous"]).withDescription("Power-on behavior for Switch 2"),
            e.enum("restart_status_3", ea.STATE_SET, ["off", "on", "previous"]).withDescription("Power-on behavior for Switch 3"),
            e.enum("restart_status_4", ea.STATE_SET, ["off", "on", "previous"]).withDescription("Power-on behavior for Switch 4"),
            e.enum("restart_status_5", ea.STATE_SET, ["off", "on", "previous"]).withDescription("Power-on behavior for Switch 5"),
            e.binary("restart_status", ea.STATE_SET, "ON", "OFF").withDescription("Global power restoration status"),
        ],
        endpoint: () => ({ l1: 1, l2: 1, l3: 1, l4: 1, l5: 1 }),
        meta: {
            multiEndpoint: true,
            tuyaDatapoints: [
                [1, "state_l1", tuya.valueConverter.onOff],
                [2, "state_l2", tuya.valueConverter.onOff],
                [3, "state_l3", tuya.valueConverter.onOff],
                [4, "state_l4", tuya.valueConverter.onOff],
                [5, "state_l5", tuya.valueConverter.onOff],
                [7, "timer_1", tuya.valueConverter.countdown],
                [8, "timer_2", tuya.valueConverter.countdown],
                [9, "timer_3", tuya.valueConverter.countdown],
                [10, "timer_4", tuya.valueConverter.countdown],
                [11, "timer_5", tuya.valueConverter.countdown],
                [14, "restart_status", tuya.valueConverter.onOff],
                [
                    15,
                    "indicator_mode",
                    tuya.valueConverterBasic.lookup({ off: tuya.enum(0), on_off_status: tuya.enum(1), switch_position: tuya.enum(2) }),
                ],
                [29, "restart_status_1", tuya.valueConverter.powerOnBehaviorEnum],
                [30, "restart_status_2", tuya.valueConverter.powerOnBehaviorEnum],
                [31, "restart_status_3", tuya.valueConverter.powerOnBehaviorEnum],
                [32, "restart_status_4", tuya.valueConverter.powerOnBehaviorEnum],
                [33, "restart_status_5", tuya.valueConverter.powerOnBehaviorEnum],
            ],
        },
    },{
        fingerprint: [{ modelID: "TS0601", manufacturerName: "_TZE284_hbxadcl0" }],
        model: "TS0601_6gang_switch_2",
        vendor: "Tuya",
        description: "6 gang touch panel switch with power monitoring and configurable indicator colors",
        extend: [tuya.modernExtend.tuyaBase({ dp: true })],
        exposes: [
            tuya.exposes.switch().withEndpoint("button_1"),
            tuya.exposes.switch().withEndpoint("button_2"),
            tuya.exposes.switch().withEndpoint("button_3"),
            tuya.exposes.switch().withEndpoint("button_4"),
            tuya.exposes.switch().withEndpoint("button_5"),
            tuya.exposes.switch().withEndpoint("button_6"),
            tuya.exposes.switch().withEndpoint("all"),
            e.energy(),
            e.power(),
            e.current(),
            e.voltage(),
            e.child_lock(),
            e.binary("backlight", ea.STATE_SET, "ON", "OFF").withDescription("Indicator backlight"),
            e.binary("indicator", ea.STATE_SET, "ON", "OFF").withDescription("LED indicator"),
            e
                .enum("indicator_color_mode", ea.STATE_SET, ["single", "multi"])
                .withDescription("Use separate ON and OFF colours per button (multi)")
                .withCategory("config"),
            tuya.exposes.powerOnBehavior(),
            e.enum("power_on_behavior_1", ea.STATE_SET, ["off", "on", "previous"]).withDescription("Button 1 power-on behavior"),
            e.enum("power_on_behavior_2", ea.STATE_SET, ["off", "on", "previous"]).withDescription("Button 2 power-on behavior"),
            e.enum("power_on_behavior_3", ea.STATE_SET, ["off", "on", "previous"]).withDescription("Button 3 power-on behavior"),
            e.enum("power_on_behavior_4", ea.STATE_SET, ["off", "on", "previous"]).withDescription("Button 4 power-on behavior"),
            e.enum("power_on_behavior_5", ea.STATE_SET, ["off", "on", "previous"]).withDescription("Button 5 power-on behavior"),
            e.enum("power_on_behavior_6", ea.STATE_SET, ["off", "on", "previous"]).withDescription("Button 6 power-on behavior"),
            ...sixGangIndicatorEndpoints.flatMap((endpoint) => [
                sixGangIndicatorColorExpose(endpoint, "color", "On color"),
                sixGangIndicatorColorExpose(endpoint, "color_off", "Off color"),
                e
                    .numeric("brightness_on", ea.STATE_SET)
                    .withLabel("On brightness")
                    .withValueMin(0)
                    .withValueMax(100)
                    .withUnit("%")
                    .withEndpoint(endpoint)
                    .withCategory("config"),
                e
                    .numeric("brightness_off", ea.STATE_SET)
                    .withLabel("Off brightness")
                    .withValueMin(0)
                    .withValueMax(100)
                    .withUnit("%")
                    .withEndpoint(endpoint)
                    .withCategory("config"),
            ]),
        ],
        endpoint: () => ({
            button_1: 1,
            button_2: 1,
            button_3: 1,
            button_4: 1,
            button_5: 1,
            button_6: 1,
            all: 1,
        }),
        meta: {
            multiEndpoint: true,
            multiEndpointSkip: ["indicator_color_mode"],
            tuyaDatapoints: [
                [1, "state_button_1", tuya.valueConverter.onOff],
                [2, "state_button_2", tuya.valueConverter.onOff],
                [3, "state_button_3", tuya.valueConverter.onOff],
                [4, "state_button_4", tuya.valueConverter.onOff],
                [5, "state_button_5", tuya.valueConverter.onOff],
                [6, "state_button_6", tuya.valueConverter.onOff],
                [15, "power_on_behavior", tuya.valueConverter.powerOnBehavior],
                [16, "backlight", tuya.valueConverter.onOff],
                [20, "energy", tuya.valueConverter.divideBy100],
                [21, "current", tuya.valueConverter.divideBy1000],
                [22, "power", tuya.valueConverter.divideBy10],
                [23, "voltage", tuya.valueConverter.divideBy10],
                [29, "power_on_behavior_1", tuya.valueConverter.powerOnBehaviorEnum],
                [30, "power_on_behavior_2", tuya.valueConverter.powerOnBehaviorEnum],
                [31, "power_on_behavior_3", tuya.valueConverter.powerOnBehaviorEnum],
                [32, "power_on_behavior_4", tuya.valueConverter.powerOnBehaviorEnum],
                [33, "power_on_behavior_5", tuya.valueConverter.powerOnBehaviorEnum],
                [34, "power_on_behavior_6", tuya.valueConverter.powerOnBehaviorEnum],
                [101, "child_lock", tuya.valueConverter.lockUnlock],
                ...sixGangIndicatorDatapoints,
                [109, "indicator", tuya.valueConverter.onOff],
                [136, "state_all", tuya.valueConverter.onOff],
            ],
        },
    },{
        fingerprint: [
            { modelID: "TS0601", manufacturerName: "_TZE204_y8ficeai" },
            { modelID: "TS0601", manufacturerName: "_TZE284_tokhh9pf" },
        ],
        model: "TS0601_6gang_switch",
        vendor: "Tuya",
        description: "6 gang touch panel switch with backlight and child lock",
        extend: [tuya.modernExtend.tuyaBase({ dp: true })],
        exposes: [
            e.switch().withEndpoint("l1"),
            e.switch().withEndpoint("l2"),
            e.switch().withEndpoint("l3"),
            e.switch().withEndpoint("l4"),
            e.switch().withEndpoint("l5"),
            e.switch().withEndpoint("l6"),
            e.power_on_behavior().withAccess(ea.STATE_SET),
            e.binary("backlight_mode", ea.STATE_SET, "ON", "OFF").withDescription("Backlight"),
            e.binary("child_lock", ea.STATE_SET, "ON", "OFF").withDescription("Child Lock"),
        ],
        endpoint: (device) => {
            return { l1: 1, l2: 1, l3: 1, l4: 1, l5: 1, l6: 1 };
        },
        meta: {
            multiEndpoint: true,
            tuyaDatapoints: [
                [1, "state_l1", tuya.valueConverter.onOff],
                [2, "state_l2", tuya.valueConverter.onOff],
                [3, "state_l3", tuya.valueConverter.onOff],
                [4, "state_l4", tuya.valueConverter.onOff],
                [5, "state_l5", tuya.valueConverter.onOff],
                [6, "state_l6", tuya.valueConverter.onOff],
                [14, "power_on_behavior", tuya.valueConverter.powerOnBehaviorEnum],
                [16, "backlight_mode", tuya.valueConverter.onOff],
                [101, "child_lock", tuya.valueConverter.onOff],
            ],
        },
    },{
        fingerprint: tuya.fingerprint("TS0601", ["_TZE284_7e6v8u9f", "_TZE28C1000000_rzdkn5rx"]),
        whiteLabel: [tuya.whitelabel("Zemismart", "ZNS-LRL2E", "30A immersion switch", ["_TZE28C1000000_rzdkn5rx"])],
        model: "TS0601_multifunction_switch",
        vendor: "Tuya",
        description: "1 gang touch panel switch with backlight color modes, child lock, timer, and brightness",
        extend: [tuya.modernExtend.tuyaBase({ dp: true })],
        exposes: [
            e.switch().setAccess("state", ea.STATE_SET),
            e.power_on_behavior().withAccess(ea.STATE_SET),
            e.numeric("countdown", ea.STATE_SET).withUnit("s").withValueMin(0).withValueMax(86400).withDescription("Countdown to turn off"),
            tuya.exposes.indicatorModeNoneRelayPos(),
            e.binary("backlight_mode", ea.STATE_SET, "ON", "OFF").withDescription("Backlight"),
            tuya.exposes.inchingSwitch2(),
            e.enum("on_color", ea.STATE_SET, ["red", "blue", "green", "white", "yellow", "magenta", "cyan"]).withDescription("ON Color"),
            e.enum("off_color", ea.STATE_SET, ["red", "blue", "green", "white", "yellow", "magenta", "cyan"]).withDescription("OFF Color"),
            e.numeric("backlight_brightness", ea.STATE_SET).withValueMin(0).withValueMax(100).withDescription("Backlight Brightness"),
            e.binary("child_lock", ea.STATE_SET, "ON", "OFF").withDescription("Child Lock"),
        ],
        meta: {
            tuyaDatapoints: [
                [1, "state", tuya.valueConverter.onOff],
                [7, "countdown", tuya.valueConverter.countdown],
                [14, "power_on_behavior", tuya.valueConverter.powerOnBehaviorEnum],
                [
                    15,
                    "indicator_mode",
                    tuya.valueConverterBasic.lookup({
                        none: tuya.enum(0),
                        relay: tuya.enum(1),
                        pos: tuya.enum(2),
                    }),
                ],
                [16, "backlight_mode", tuya.valueConverter.onOff],
                [19, "inching", tuya.valueConverter.inchingSwitch2],
                [101, "child_lock", tuya.valueConverter.onOff],
                [102, "backlight_brightness", tuya.valueConverter.raw],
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
                    }),
                ],
            ],
        },
    },{
        fingerprint: tuya.fingerprint("TS0601", ["_TZE204_apiu8k13", "_TZE284_q9qytwfa"]),
        model: "TS0601_power_monitoring_switch",
        vendor: "Tuya",
        description: "Touch panel switch with power monitoring and timer",
        extend: [tuya.modernExtend.tuyaBase({ dp: true })],
        exposes: [
            e.switch().setAccess("state", ea.STATE_SET),
            e.numeric("countdown", ea.STATE_SET).withUnit("m").withValueMin(0).withValueMax(120).withDescription("Countdown to turn off"),
            e.energy(),
            e.current(),
            e.power(),
            e.voltage(),
        ],
        meta: {
            tuyaDatapoints: [
                [1, "state", tuya.valueConverter.onOff],
                [7, "countdown", tuya.valueConverter.countdown],
                [20, "energy", tuya.valueConverter.divideBy100],
                [21, "current", tuya.valueConverter.divideBy1000],
                [22, "power", tuya.valueConverter.raw],
                [23, "voltage", tuya.valueConverter.raw],
            ],
        },
    },{
        fingerprint: [{ modelID: "TS0601", manufacturerName: "_TZE204_he9apaui" }],
        model: "TS0601_2gang_switch",
        vendor: "Tuya",
        description: "2 gang touch panel switch with backlight and child lock",
        extend: [tuya.modernExtend.tuyaBase({ dp: true })],
        exposes: [
            e.switch().withEndpoint("l1"),
            e.switch().withEndpoint("l2"),
            e.power_on_behavior().withAccess(ea.STATE_SET),
            e.binary("backlight_mode", ea.STATE_SET, "ON", "OFF").withDescription("Backlight"),
            e.binary("child_lock", ea.STATE_SET, "ON", "OFF").withDescription("Child Lock"),
        ],
        endpoint: (device) => {
            return { l1: 1, l2: 1 };
        },
        meta: {
            multiEndpoint: true,
            tuyaDatapoints: [
                [1, "state_l1", tuya.valueConverter.onOff],
                [2, "state_l2", tuya.valueConverter.onOff],
                [14, "power_on_behavior", tuya.valueConverter.powerOnBehaviorEnum],
                [16, "backlight_mode", tuya.valueConverter.onOff],
                [101, "child_lock", tuya.valueConverter.onOff],
            ],
        },
    },{
        fingerprint: [{ modelID: "TS0601", manufacturerName: "_TZE204_fhv95pf1" }],
        model: "TS0601_stairwell_switch",
        vendor: "Tuya",
        description: "1 gang stairwell switch with child lock",
        extend: [tuya.modernExtend.tuyaBase({ dp: true })],
        exposes: [e.switch().setAccess("state", ea.STATE_SET), e.binary("child_lock", ea.STATE_SET, "ON", "OFF").withDescription("Child Lock")],
        meta: {
            tuyaDatapoints: [
                [1, "state", tuya.valueConverter.onOff],
                [29, "child_lock", tuya.valueConverter.onOff],
            ],
        },
    },{
        fingerprint: tuya.fingerprint("TS0601", ["_TZE204_izy1g1mb", "_TZE204_f2rflfa6"]),
        model: "ZIS-03", // _TZE204_izy1g1mb
        vendor: "Novato",
        description: "24 GHz radar human presence sensor with relay output",
        whiteLabel: [tuya.whitelabel("Novato", "ZIS-04", "24 GHz radar human presence sensor with relay output", ["_TZE204_f2rflfa6"])],
        extend: [tuya.modernExtend.tuyaBase({ dp: true })],
        configure: async (device, coordinatorEndpoint) => {
            const endpoint = device.getEndpoint(1);
            await tuya.sendDataPointBool(endpoint, 107, true);
            await tuya.sendDataPointBool(endpoint, 108, true);
            await tuya.sendDataPointBool(endpoint, 112, false);
        },
        exposes: (device, options) => {
            const exps = [
                e.presence(),
                e.illuminance(),
                exposes.binary("radar", ea.STATE_SET, "ON", "OFF").withDescription("Enable/disable radar detection"),
                exposes
                    .numeric("detection_range", ea.STATE_SET)
                    .withValueMin(1)
                    .withValueMax(7)
                    .withValueStep(1)
                    .withDescription("Detection range level (1=closest, 7=furthest)"),
                exposes.enum("sensitivity", ea.STATE_SET, ["low", "medium", "high", "max"]).withDescription("Radar sensitivity"),
                exposes.enum("detection_area", ea.STATE_SET, ["all", "left", "right"]).withDescription("Active detection zone"),
                exposes
                    .numeric("fading_time", ea.STATE_SET)
                    .withUnit("s")
                    .withValueMin(2)
                    .withValueMax(3600)
                    .withValueStep(1)
                    .withDescription("Delay before reporting absence (s)"),
                exposes.binary("indicator", ea.STATE_SET, "ON", "OFF").withDescription("LED status indicator"),
                exposes.binary("presence_switch", ea.STATE_SET, "ON", "OFF").withDescription("Presence relay output (relay variants only)"),
                exposes
                    .numeric("compensation_coefficient", ea.STATE_SET)
                    .withValueMin(1)
                    .withValueMax(10)
                    .withValueStep(1)
                    .withCategory("config")
                    .withDescription("Illuminance compensation multiplier (1x-10x)"),
                exposes
                    .binary("state_reversal", ea.STATE_SET, "ON", "OFF")
                    .withCategory("config")
                    .withDescription("Invert the presence output signal"),
            ];
            // detection_distance only for ZIS-04
            if (!device || device.manufacturerName === "_TZE204_f2rflfa6") {
                exps.splice(2, 0, exposes.numeric("detection_distance", ea.STATE).withUnit("m").withDescription("Live distance to detected person"));
            }
            return exps;
        },
        meta: {
            tuyaDatapoints: [
                [1, "presence", { from: (v) => v === 1 }],
                [4, "detection_range", tuya.valueConverter.raw],
                [101, "detection_distance", tuya.valueConverter.raw],
                [102, "indicator", tuya.valueConverter.onOff],
                [103, "illuminance", tuya.valueConverter.raw],
                [104, "fading_time", tuya.valueConverter.raw],
                [106, "compensation_coefficient", tuya.valueConverter.raw],
                [107, "presence_switch", tuya.valueConverter.onOff],
                [108, "radar", tuya.valueConverter.onOff],
                [111, "detection_area", tuya.valueConverterBasic.lookup({ all: tuya.enum(0), left: tuya.enum(1), right: tuya.enum(2) })],
                [112, "state_reversal", tuya.valueConverter.onOff],
                [
                    113,
                    "sensitivity",
                    tuya.valueConverterBasic.lookup({ low: tuya.enum(0), medium: tuya.enum(1), high: tuya.enum(2), max: tuya.enum(3) }),
                ],
            ],
        },
    },{
        fingerprint: tuya.fingerprint("TS000F", ["_TZ3218_n0jsuogs"]),
        model: "ZRM01",
        vendor: "Novato",
        description: "Smart relay 1 channel",
        extend: [
            tuya.modernExtend.tuyaBase(),
            tuya.modernExtend.tuyaOnOff({ powerOutageMemory: true }),
            m.enumLookup({
                name: "switch_type",
                lookup: { momentary: 0, toggle: 1, state: 2 },
                cluster: "genOnOff",
                attribute: { ID: 0x8001, type: zcl_1.DataType.ENUM8 },
                zigbeeCommandOptions: { manufacturerCode: 0x1141 },
                description: "External switch type",
            }),
        ],
    },{
        fingerprint: tuya.fingerprint("TS000F", ["_TZ3218_sgbsg6mr"]),
        model: "ZRM02",
        vendor: "Novato",
        description: "Smart relay 2 channel",
        endpoint: (device) => ({ l1: 1, l2: 2 }),
        meta: { multiEndpoint: true },
        extend: [
            tuya.modernExtend.tuyaBase(),
            tuya.modernExtend.tuyaOnOff({ powerOutageMemory: true, endpoints: ["l1", "l2"] }),
            m.enumLookup({
                name: "switch_type",
                lookup: { momentary: 0, toggle: 1, state: 2 },
                cluster: "genOnOff",
                attribute: { ID: 0x8001, type: zcl_1.DataType.ENUM8 },
                zigbeeCommandOptions: { manufacturerCode: 0x1141 },
                description: "External switch type (shared between channels)",
                endpointName: "l1",
            }),
        ],
    },{
        fingerprint: tuya.fingerprint("TS0601", ["_TZE20C_ycab9txf"]),
        model: "ZAS-01P",
        vendor: "Novato",
        description: "Smart siren with night light",
        extend: [tuya.modernExtend.tuyaBase({ dp: true, queryOnConfigure: true, queryOnDeviceAnnounce: true })],
        exposes: [
            e
                .enum("alarm_state", ea.STATE_SET, ["normal", "alarm_sound", "alarm_light", "alarm_sound_light"])
                .withDescription("Trigger the alarm (sound, light or both) for the configured duration, or stop it with 'normal'"),
            e.enum("volume", ea.STATE_SET, ["low", "medium", "high"]).withDescription("Alarm volume"),
            e
                .numeric("duration", ea.STATE_SET)
                .withValueMin(10)
                .withValueMax(1800)
                .withValueStep(1)
                .withUnit("s")
                .withDescription("How long the alarm sounds for when triggered"),
            e
                .enum("melody", ea.STATE_SET, [
                "doorbell",
                "alarm_1",
                "alarm_2",
                "alarm_clock",
                "notification",
                "countdown",
                "emergency_button",
                "fall_detected",
                "equipment_moved",
                "carbon_dioxide",
                "circuit_breaker",
                "door_open",
                "window_open",
                "air_quality",
                "motion_detected",
                "person_detected",
                "camera",
                "vibration",
                "ambient_temperature",
                "target_temperature_reached",
                "heating",
                "water_level_alarm",
                "valve_closed",
                "scheduled_task",
                "door_lock_alarm",
                "smoke_alarm",
                "gas_alarm",
                "low_battery",
                "water_leak_alarm",
                "device_offline",
                "alarm_system_disarmed",
                "alarm_system_armed",
            ])
                .withDescription("Alarm melody"),
            e.binary("night_light", ea.STATE_SET, "ON", "OFF").withDescription("Night light"),
            e.enum("light_mode", ea.STATE_SET, ["breathing", "red_flash", "white"]).withDescription("Light mode"),
        ],
        meta: {
            tuyaDatapoints: [
                [
                    1,
                    "alarm_state",
                    tuya.valueConverterBasic.lookup({
                        alarm_sound: tuya.enum(0),
                        alarm_light: tuya.enum(1),
                        alarm_sound_light: tuya.enum(2),
                        normal: tuya.enum(3),
                    }),
                ],
                [5, "volume", tuya.valueConverterBasic.lookup({ low: tuya.enum(0), medium: tuya.enum(1), high: tuya.enum(2) })],
                [7, "duration", tuya.valueConverter.raw],
                [
                    21,
                    "melody",
                    tuya.valueConverterBasic.lookup({
                        doorbell: tuya.enum(0),
                        alarm_1: tuya.enum(1),
                        alarm_2: tuya.enum(2),
                        alarm_clock: tuya.enum(3),
                        notification: tuya.enum(4),
                        countdown: tuya.enum(5),
                        emergency_button: tuya.enum(6),
                        fall_detected: tuya.enum(7),
                        equipment_moved: tuya.enum(8),
                        carbon_dioxide: tuya.enum(9),
                        circuit_breaker: tuya.enum(10),
                        door_open: tuya.enum(11),
                        window_open: tuya.enum(12),
                        air_quality: tuya.enum(13),
                        motion_detected: tuya.enum(14),
                        person_detected: tuya.enum(15),
                        camera: tuya.enum(16),
                        vibration: tuya.enum(17),
                        ambient_temperature: tuya.enum(18),
                        target_temperature_reached: tuya.enum(19),
                        heating: tuya.enum(20),
                        water_level_alarm: tuya.enum(21),
                        valve_closed: tuya.enum(22),
                        scheduled_task: tuya.enum(23),
                        door_lock_alarm: tuya.enum(24),
                        smoke_alarm: tuya.enum(25),
                        gas_alarm: tuya.enum(26),
                        low_battery: tuya.enum(27),
                        water_leak_alarm: tuya.enum(28),
                        device_offline: tuya.enum(29),
                        alarm_system_disarmed: tuya.enum(30),
                        alarm_system_armed: tuya.enum(31),
                    }),
                ],
                [22, "night_light", tuya.valueConverter.onOff],
                [23, "light_mode", tuya.valueConverterBasic.lookup({ breathing: tuya.enum(0), red_flash: tuya.enum(1), white: tuya.enum(2) })],
            ],
        },
    },{
        fingerprint: [{ modelID: "Excellux", manufacturerName: "DTS1XM9" }],
        model: "ZG-109TDS",
        vendor: "Excellux",
        description: "Water Quality Probe with Temperature, EC, TDS, Salinity, SG, and Air Humidity + Temperature Sensor",
        extend: [tuya.modernExtend.tuyaBase({ dp: true })],
        exposes: [
            e
                .enum("probe_temperature_warning", ea.STATE, ["none", "low", "high"])
                .withDescription("Probe temperature sensor warning.low :temperature is lower than v0 and v1.high:temperature is higher than v0 and v1"),
            e
                .enum("temperature_warning", ea.STATE, ["none", "low", "high"])
                .withDescription("Temperature warning.low :temperature is lower than v0 and v1.high:temperature is higher than v0 and v1"),
            e
                .enum("humidity_warning", ea.STATE, ["none", "low", "high"])
                .withDescription("Humidity warning.low :humidity is lower than v0 and v1.high:humidity is higher than v0 and v1"),
            e.enum("tds_warning", ea.STATE, ["none", "high"]).withDescription("TDS warning.high:TDS is higher than user setting"),
            e
                .enum("ec_warning", ea.STATE, ["none", "low", "high"])
                .withDescription("ec warning.low :ec is lower than v0 and v1.high:ec is higher than v0 and v1"),
            e.enum("mode", ea.STATE_SET, ["freshwater", "seawater"]).withDescription("Freshwater or Seawater"),
            e.numeric("battery", ea.STATE).withValueMin(1).withValueMax(100).withValueStep(1).withUnit("%").withDescription("Battery percentage"),
            e
                .numeric("temperature_probe", ea.STATE)
                .withValueMin(-40)
                .withValueMax(120)
                .withValueStep(0.1)
                .withUnit("°C")
                .withDescription("Probe temperature sensor"),
            e.temperature(),
            e.humidity(),
            e
                .numeric("tds", ea.STATE)
                .withValueMin(0)
                .withValueMax(13000)
                .withValueStep(1)
                .withUnit("ppm")
                .withDescription("Total Dissolved Solids(0~13000 ppm)"),
            e
                .numeric("salinity", ea.STATE)
                .withValueMin(0.1)
                .withValueMax(50)
                .withValueStep(0.1)
                .withUnit("‰")
                .withDescription("Salinity value(0.1‰~50‰)"),
            e
                .numeric("ec", ea.STATE)
                .withValueMin(0)
                .withValueMax(20000)
                .withValueStep(1)
                .withUnit("μS/cm")
                .withDescription("EC value @ 25°C Standard Temperature (0~20000us/cm)"),
            e.numeric("sg", ea.STATE).withValueMin(1000).withValueMax(1100).withValueStep(1).withDescription("specific gravity(1.000~1.100)"),
            e
                .numeric("sampling_interval", ea.STATE_SET)
                .withValueMin(5)
                .withValueMax(1200)
                .withValueStep(5)
                .withUnit("s")
                .withDescription("sampling interval"),
            e
                .numeric("probe_temperature_calibration", ea.STATE_SET)
                .withValueMin(-2)
                .withValueMax(2)
                .withValueStep(0.1)
                .withUnit("°C")
                .withDescription("Probe temperature sensor calibration"),
            e
                .numeric("probe_temperature_v0_set", ea.STATE_SET)
                .withValueMin(-40)
                .withValueMax(125)
                .withValueStep(0.1)
                .withUnit("°C")
                .withDescription("Probe temperature sensor v0 threshold setting"),
            e
                .numeric("probe_temperature_v1_set", ea.STATE_SET)
                .withValueMin(-40)
                .withValueMax(125)
                .withValueStep(0.1)
                .withUnit("°C")
                .withDescription("Probe temperature sensor v1 threshold setting"),
            e
                .numeric("tds_warning_set", ea.STATE_SET)
                .withValueMin(0)
                .withValueMax(13000)
                .withValueStep(1)
                .withUnit("ppm")
                .withDescription("TDS alarm threshold settings"),
            e
                .numeric("ec_v0_set", ea.STATE_SET)
                .withValueMin(0)
                .withValueMax(20000)
                .withValueStep(1)
                .withUnit("μS/cm")
                .withDescription("EC v0 threshold setting"),
            e
                .numeric("ec_v1_set", ea.STATE_SET)
                .withValueMin(0)
                .withValueMax(20000)
                .withValueStep(1)
                .withUnit("μS/cm")
                .withDescription("EC v1 threshold setting"),
            e
                .numeric("temperature_calibration", ea.STATE_SET)
                .withValueMin(-2)
                .withValueMax(2)
                .withValueStep(0.01)
                .withUnit("°C")
                .withDescription("Temperature calibration"),
            e
                .numeric("temperature_v0_set", ea.STATE_SET)
                .withValueMin(-40)
                .withValueMax(85)
                .withValueStep(0.01)
                .withUnit("°C")
                .withDescription("Temperature v0 threshold setting"),
            e
                .numeric("temperature_v1_set", ea.STATE_SET)
                .withValueMin(-40)
                .withValueMax(85)
                .withValueStep(0.01)
                .withUnit("°C")
                .withDescription("Temperature v1 threshold setting"),
            e
                .numeric("humidity_calibration", ea.STATE_SET)
                .withValueMin(-10)
                .withValueMax(10)
                .withValueStep(0.01)
                .withUnit("%")
                .withDescription("Humidity calibration"),
            e
                .numeric("humidity_v0_set", ea.STATE_SET)
                .withValueMin(0)
                .withValueMax(100)
                .withValueStep(0.01)
                .withUnit("%")
                .withDescription("Humidity v0 threshold setting"),
            e
                .numeric("humidity_v1_set", ea.STATE_SET)
                .withValueMin(0)
                .withValueMax(100)
                .withValueStep(0.01)
                .withUnit("%")
                .withDescription("Humidity v1 threshold setting"),
        ],
        meta: {
            tuyaDatapoints: [
                [1, "temperature_probe", tuya.valueConverter.divideBy10],
                [4, "battery", tuya.valueConverter.raw],
                [5, "temperature", tuya.valueConverter.divideBy100],
                [101, "sampling_interval", tuya.valueConverter.raw],
                [108, "probe_temperature_calibration", tuya.valueConverter.divideBy10],
                [109, "probe_temperature_v0_set", tuya.valueConverter.divideBy10],
                [110, "probe_temperature_v1_set", tuya.valueConverter.divideBy10],
                [112, "probe_temperature_warning", tuya.valueConverterBasic.lookup({ none: tuya.enum(0), low: tuya.enum(1), high: tuya.enum(2) })],
                [114, "temperature_calibration", tuya.valueConverter.divideBy100],
                [115, "temperature_v0_set", tuya.valueConverter.divideBy100],
                [116, "temperature_v1_set", tuya.valueConverter.divideBy100],
                [117, "temperature_warning", tuya.valueConverterBasic.lookup({ none: tuya.enum(0), low: tuya.enum(1), high: tuya.enum(2) })],
                [118, "humidity", tuya.valueConverter.divideBy100],
                [119, "humidity_calibration", tuya.valueConverter.divideBy100],
                [120, "humidity_v0_set", tuya.valueConverter.divideBy100],
                [121, "humidity_v1_set", tuya.valueConverter.divideBy100],
                [122, "humidity_warning", tuya.valueConverterBasic.lookup({ none: tuya.enum(0), low: tuya.enum(1), high: tuya.enum(2) })],
                [124, "tds", tuya.valueConverter.raw],
                [125, "tds_warning_set", tuya.valueConverter.raw],
                [126, "tds_warning", tuya.valueConverterBasic.lookup({ none: tuya.enum(0), high: tuya.enum(1) })],
                [127, "ec", tuya.valueConverter.raw],
                [128, "ec_v0_set", tuya.valueConverter.raw],
                [129, "ec_v1_set", tuya.valueConverter.raw],
                [130, "ec_warning", tuya.valueConverterBasic.lookup({ none: tuya.enum(0), low: tuya.enum(1), high: tuya.enum(2) })],
                [131, "salinity", tuya.valueConverter.divideBy10],
                [132, "sg", tuya.valueConverter.divideBy1000],
                [133, "mode", tuya.valueConverterBasic.lookup({ freshwater: tuya.enum(0), seawater: tuya.enum(1) })],
            ],
        },
    },{
        fingerprint: tuya.fingerprint("TS0601", ["_TZE284_aaeasoll"]),
        model: "TZE284_aaeasoll",
        vendor: "SMARTERCURRY",
        description: "Illuminance sensor",
        extend: [tuya.modernExtend.tuyaBase({ dp: true, timeStart: "1970" })],
        exposes: [
            e.illuminance().withAccess(ea.STATE),
            e.battery().withAccess(ea.STATE),
            e.enum("report_interval", ea.STATE_SET, ["5m", "10m", "15m", "20m", "30m", "1h"]).withDescription("Data reporting interval"),
        ],
        meta: {
            tuyaDatapoints: [
                [2, "illuminance", tuya.valueConverter.raw],
                [4, "battery", tuya.valueConverter.raw],
                [101, "report_interval", tuya.valueConverterBasic.lookup({ "5m": 0, "10m": 1, "15m": 2, "20m": 3, "30m": 4, "1h": 5 })],
            ],
        },
    },{
        fingerprint: tuya.fingerprint("TS0726", ["_TZ300A_82iab0pn", "_TZ300A_57kqwetw"]),
        model: "TS0726_4_gang_switch_and_4_scene",
        vendor: "Tuya",
        description: "Multi 4 gang switch and 4 scene with backlight",
        extend: [tuya.modernExtend.tuyaBase()],
        fromZigbee: [fz.on_off, tuya.fz.power_on_behavior_2, fzLocal.TS0726_action],
        toZigbee: [tz.on_off, tuya.tz.power_on_behavior_2, tzLocal.TS0726_switch_mode],
        exposes: [
            ...[1, 2, 3, 4].map((ep) => e.switch().withEndpoint(`l${ep}`)),
            ...[1, 2, 3, 4].map((ep) => e.power_on_behavior().withEndpoint(`l${ep}`)),
            ...[1, 2, 3, 4].map((ep) => e.enum("switch_mode", ea.STATE_SET, ["switch", "scene"]).withEndpoint(`l${ep}`)),
            e.action(["scene_1", "scene_2", "scene_3", "scene_4", "scene_5", "scene_6", "scene_7", "scene_8"]),
        ],
        endpoint: (device) => {
            return { l1: 1, l2: 2, l3: 3, l4: 4, l5: 5, l6: 6, l7: 7, l8: 8 };
        },
        meta: { multiEndpoint: true },
        configure: async (device, coordinatorEndpoint) => {
            await tuya.configureMagicPacket(device, coordinatorEndpoint);
            for (const ep of [1, 2, 3, 4, 5, 6, 7, 8]) {
                await reporting.bind(device.getEndpoint(ep), coordinatorEndpoint, ["genOnOff"]);
            }
        },
    },{
        zigbeeModel: ["ZG-303B", "ZG-303L"],
        model: "HZ-SL10",
        vendor: "Haozee",
        description: "Soil moisture sensor",
        extend: [tuya.modernExtend.tuyaBase({ dp: true })],
        exposes: (device) => {
            const exposes = [
                e.dry(),
                e.temperature(),
                e.soil_moisture(),
                tuya.exposes.temperatureUnit(),
                tuya.exposes.temperatureCalibration(),
                tuya.exposes.soilCalibration(),
                tuya.exposes.temperatureSampling(),
                tuya.exposes.soilSampling(),
                tuya.exposes.soilWarning(),
                e.battery(),
            ];
            if (!(0, utils_1.isDummyDevice)(device) && device.modelID === "ZG-303L") {
                exposes.splice(3, 0, e.illuminance());
                exposes.splice(9, 0, e
                    .numeric("illuminance_sampling", ea.STATE_SET)
                    .withValueMin(5)
                    .withValueMax(3600)
                    .withValueStep(1)
                    .withUnit("s")
                    .withDescription("Brightness acquisition interval (refresh and update only while active)"));
            }
            return exposes;
        },
        meta: {
            tuyaDatapoints: [
                [106, "dry", tuya.valueConverter.raw],
                [5, "temperature", tuya.valueConverter.divideBy10],
                [3, "soil_moisture", tuya.valueConverter.raw],
                [15, "battery", tuya.valueConverter.raw],
                [9, "temperature_unit", tuya.valueConverter.temperatureUnit],
                [104, "temperature_calibration", tuya.valueConverter.divideBy10],
                [102, "soil_calibration", tuya.valueConverter.raw],
                [111, "temperature_sampling", tuya.valueConverter.raw],
                [112, "soil_sampling", tuya.valueConverter.raw],
                [110, "soil_warning", tuya.valueConverter.raw],
                [105, "illuminance", tuya.valueConverter.raw],
                [107, "illuminance_sampling", tuya.valueConverter.raw],
            ],
        },
    },{
        fingerprint: tuya.fingerprint("Excellux", ["AIRPRS1"]),
        model: "EZ-104UPT",
        vendor: "Excellux",
        extend: [tuya.modernExtend.tuyaBase({ dp: true })],
        description: "4-in-1 Environmental sensor",
        exposes: [
            e
                .enum("uv_warning", ea.STATE, ["Low", "Moderate", "High", "Very High", "Extreme"])
                .withDescription("UV Warning.Low < Moderate < High < Very High < Extreme"),
            e
                .enum("pressure_warn", ea.STATE, ["none", "low", "high"])
                .withDescription("none: pressure is between v0 and v1;low : pressure is lower than v0 and v1;high: pressure is higher than v0 and v1"),
            e
                .enum("pressure_tend", ea.STATE, ["normal", "rise", "fall"])
                .withDescription("normal: Minor fluctuations in air pressure;Rising: Air pressure shows a steady upward trend;Falling: Air pressure shows a steady downward trend"),
            e
                .enum("temperature_warning", ea.STATE, ["none", "low", "high"])
                .withDescription("Temperature warning. Low: temperature is lower than v0 and v1. High: temperature is higher than v0 and v1"),
            e.enum("illuminance_warning", ea.STATE, ["none", "low", "high"]).withDescription("Illuminance warning level,low:low,high:high,none"),
            e.battery(),
            e.temperature(),
            e.illuminance(),
            e.numeric("uv", ea.STATE).withValueMin(0).withValueMax(3300).withUnit("Volt").withDescription("uv Value"),
            e.numeric("uv_level", ea.STATE).withValueMin(0).withValueMax(15.0).withValueStep(0.1).withDescription("uv level from 0.0 to 11.0"),
            e
                .numeric("pressure", ea.STATE)
                .withValueMin(300)
                .withValueMax(1100)
                .withValueStep(0.01)
                .withUnit("hPa")
                .withDescription("pressure by sensor"),
            e
                .numeric("pressure_calibration", ea.STATE_SET)
                .withValueMin(-10.0)
                .withValueMax(10.0)
                .withValueStep(0.01)
                .withUnit("hPa")
                .withDescription("calibration pressure"),
            e
                .numeric("pressure_v0_set", ea.STATE_SET)
                .withValueMin(300)
                .withValueMax(1100)
                .withValueStep(0.01)
                .withUnit("hPa")
                .withDescription("set v0 pressure"),
            e
                .numeric("pressure_v1_set", ea.STATE_SET)
                .withValueMin(300)
                .withValueMax(1100)
                .withValueStep(0.01)
                .withUnit("hPa")
                .withDescription("set v1 pressure"),
            e.numeric("uv_calibration", ea.STATE_SET).withValueMin(-1.0).withValueMax(1.0).withValueStep(0.1).withDescription("calibration uv"),
            e
                .numeric("sampling_interval", ea.STATE_SET)
                .withValueMin(5)
                .withValueMax(1200)
                .withValueStep(5)
                .withUnit("s")
                .withDescription("Sampling interval"),
            e
                .numeric("temperature_calibration", ea.STATE_SET)
                .withValueMin(-2)
                .withValueMax(2)
                .withValueStep(0.01)
                .withUnit("°C")
                .withDescription("Temperature calibration"),
            e
                .numeric("temperature_v0_set", ea.STATE_SET)
                .withValueMin(-40)
                .withValueMax(85)
                .withValueStep(0.01)
                .withUnit("°C")
                .withDescription("Temperature v0 threshold setting"),
            e
                .numeric("temperature_v1_set", ea.STATE_SET)
                .withValueMin(-40)
                .withValueMax(85)
                .withValueStep(0.01)
                .withUnit("°C")
                .withDescription("Temperature v1 threshold setting"),
            e
                .numeric("illuminance_v0", ea.STATE_SET)
                .withValueMin(0)
                .withValueMax(10000)
                .withValueStep(1)
                .withUnit("lux")
                .withDescription("Illuminance v0 threshold setting"),
            e
                .numeric("illuminance_v1", ea.STATE_SET)
                .withValueMin(0)
                .withValueMax(10000)
                .withValueStep(1)
                .withUnit("lux")
                .withDescription("Illuminance v1 threshold setting"),
            e
                .numeric("illuminance_calibration", ea.STATE_SET)
                .withValueMin(-1000)
                .withValueMax(1000)
                .withValueStep(1)
                .withUnit("lux")
                .withDescription("Illuminance calibration"),
        ],
        meta: {
            tuyaDatapoints: [
                [4, "battery", tuya.valueConverter.raw],
                [5, "temperature", tuya.valueConverter.divideBy100],
                [20, "illuminance", tuya.valueConverter.raw],
                [101, "sampling_interval", tuya.valueConverter.raw],
                [104, "illuminance_v0", tuya.valueConverter.raw],
                [105, "illuminance_v1", tuya.valueConverter.raw],
                [106, "illuminance_calibration", tuya.valueConverter.raw],
                [107, "illuminance_warning", tuya.valueConverterBasic.lookup({ none: tuya.enum(0), low: tuya.enum(1), high: tuya.enum(2) })],
                [108, "uv", tuya.valueConverter.raw],
                [109, "uv_level", tuya.valueConverter.divideBy10],
                [110, "uv_calibration", tuya.valueConverter.divideBy10],
                [
                    111,
                    "uv_warning",
                    tuya.valueConverterBasic.lookup({
                        Low: tuya.enum(0),
                        Moderate: tuya.enum(1),
                        High: tuya.enum(2),
                        "Very High": tuya.enum(3),
                        Extreme: tuya.enum(4),
                    }),
                ],
                [114, "temperature_calibration", tuya.valueConverter.divideBy100],
                [115, "temperature_v0_set", tuya.valueConverter.divideBy100],
                [116, "temperature_v1_set", tuya.valueConverter.divideBy100],
                [117, "temperature_warning", tuya.valueConverterBasic.lookup({ none: tuya.enum(0), low: tuya.enum(1), high: tuya.enum(2) })],
                [124, "pressure", tuya.valueConverter.divideBy100],
                [125, "pressure_calibration", tuya.valueConverter.divideBy100],
                [126, "pressure_v0_set", tuya.valueConverter.divideBy100],
                [127, "pressure_v1_set", tuya.valueConverter.divideBy100],
                [128, "pressure_warn", tuya.valueConverterBasic.lookup({ none: tuya.enum(0), low: tuya.enum(1), high: tuya.enum(2) })],
                [129, "pressure_tend", tuya.valueConverterBasic.lookup({ normal: tuya.enum(0), rise: tuya.enum(1), fall: tuya.enum(2) })],
            ],
        },
    },{
        fingerprint: tuya.fingerprint("Excellux", ["EZ500FL"]),
        model: "EZ-500FL",
        vendor: "Excellux",
        extend: [tuya.modernExtend.tuyaBase({ dp: true })],
        description: "Split-type sensor for detecting soil moisture, soil fertility, temperature and humidity",
        exposes: [
            e.battery().withDescription("Battery level"),
            e
                .enum("probe_temperature_warning", ea.STATE, ["none", "low", "high"])
                .withDescription("Probe temperature sensor warning. Low: temperature is lower than v0 and v1. High: temperature is higher than v0 and v1"),
            e
                .enum("temperature_warning", ea.STATE, ["none", "low", "high"])
                .withDescription("Temperature warning. Low: temperature is lower than v0 and v1. High: temperature is higher than v0 and v1"),
            e
                .enum("humidity_warning", ea.STATE, ["none", "low", "high"])
                .withDescription("Humidity warning. Low: humidity is lower than v0 and v1. High: humidity is higher than v0 and v1"),
            e
                .enum("fertility_warning", ea.STATE, ["none", "low", "high"])
                .withDescription("Fertility warning. Low: Fertility is lower than v0 and v1. High: Fertility is higher than v0 and v1"),
            e
                .enum("moisture_warning", ea.STATE, ["none", "low", "high"])
                .withDescription("Moisture warning. Low: Moisture is lower than v0 and v1. High: Moisture is higher than v0 and v1"),
            e
                .numeric("probe_temperature", ea.STATE)
                .withValueMin(-40)
                .withValueMax(120)
                .withValueStep(0.1)
                .withUnit("°C")
                .withDescription("Probe temperature sensor"),
            e.numeric("moisture", ea.STATE).withValueMin(0).withValueMax(100).withValueStep(1).withUnit("%").withDescription("Soil moisture"),
            e.temperature(),
            e.humidity(),
            e
                .numeric("fertility", ea.STATE)
                .withValueMin(0)
                .withValueStep(1)
                .withValueMax(5000)
                .withUnit("μS/cm")
                .withDescription("Soil fertility value,between 0-5000μS/cm"),
            e
                .numeric("fertility_calibration", ea.STATE_SET)
                .withValueMin(0.5)
                .withValueStep(0.01)
                .withValueMax(2.0)
                .withDescription("Calibration of cell constant"),
            e
                .numeric("sampling_interval", ea.STATE_SET)
                .withValueMin(5)
                .withValueMax(1200)
                .withValueStep(5)
                .withUnit("s")
                .withDescription("Sampling interval"),
            e
                .numeric("probe_temperature_calibration", ea.STATE_SET)
                .withValueMin(-2)
                .withValueMax(2)
                .withValueStep(0.1)
                .withUnit("°C")
                .withDescription("Probe temperature sensor calibration"),
            e
                .numeric("probe_temperature_v0_set", ea.STATE_SET)
                .withValueMin(-40)
                .withValueMax(125)
                .withValueStep(0.1)
                .withUnit("°C")
                .withDescription("Probe temperature sensor v0 threshold setting"),
            e
                .numeric("probe_temperature_v1_set", ea.STATE_SET)
                .withValueMin(-40)
                .withValueMax(125)
                .withValueStep(0.1)
                .withUnit("°C")
                .withDescription("Probe temperature sensor v1 threshold setting"),
            e
                .numeric("temperature_calibration", ea.STATE_SET)
                .withValueMin(-2)
                .withValueMax(2)
                .withValueStep(0.01)
                .withUnit("°C")
                .withDescription("Temperature calibration"),
            e
                .numeric("temperature_v0_set", ea.STATE_SET)
                .withValueMin(-40)
                .withValueMax(85)
                .withValueStep(0.01)
                .withUnit("°C")
                .withDescription("Temperature v0 threshold setting"),
            e
                .numeric("temperature_v1_set", ea.STATE_SET)
                .withValueMin(-40)
                .withValueMax(85)
                .withValueStep(0.01)
                .withUnit("°C")
                .withDescription("Temperature v1 threshold setting"),
            e
                .numeric("humidity_calibration", ea.STATE_SET)
                .withValueMin(-10)
                .withValueMax(10)
                .withValueStep(0.01)
                .withUnit("%")
                .withDescription("Humidity calibration"),
            e
                .numeric("humidity_v0_set", ea.STATE_SET)
                .withValueMin(0)
                .withValueMax(100)
                .withValueStep(0.01)
                .withUnit("%")
                .withDescription("Humidity v0 threshold setting"),
            e
                .numeric("humidity_v1_set", ea.STATE_SET)
                .withValueMin(0)
                .withValueMax(100)
                .withValueStep(0.01)
                .withUnit("%")
                .withDescription("Humidity v1 threshold setting"),
            e
                .numeric("fertility_v0_set", ea.STATE_SET)
                .withValueMin(0)
                .withValueMax(5000)
                .withValueStep(1)
                .withUnit("μS/cm")
                .withDescription("Fertility v0 threshold setting"),
            e
                .numeric("fertility_v1_set", ea.STATE_SET)
                .withValueMin(0)
                .withValueMax(5000)
                .withValueStep(1)
                .withUnit("μS/cm")
                .withDescription("Fertility v1 threshold setting"),
            e
                .numeric("moisture_calibration", ea.STATE_SET)
                .withValueMin(0.2)
                .withValueMax(1.5)
                .withValueStep(0.01)
                .withDescription("Coefficient 0.2~1.5. Higher for loose‑hard soil, lower for wet soft clay."),
            e
                .numeric("moisture_v0_set", ea.STATE_SET)
                .withValueMin(0)
                .withValueMax(100)
                .withValueStep(1)
                .withUnit("%")
                .withDescription("Moisture v0 threshold setting"),
            e
                .numeric("moisture_v1_set", ea.STATE_SET)
                .withValueMin(0)
                .withValueMax(100)
                .withValueStep(1)
                .withUnit("%")
                .withDescription("Moisture v1 threshold setting"),
        ],
        meta: {
            tuyaDatapoints: [
                [1, "probe_temperature", tuya.valueConverter.divideBy10],
                [4, "battery", tuya.valueConverter.raw],
                [5, "temperature", tuya.valueConverter.divideBy100],
                [101, "sampling_interval", tuya.valueConverter.raw],
                [118, "humidity", tuya.valueConverter.divideBy100],
                [108, "probe_temperature_calibration", tuya.valueConverter.divideBy10],
                [109, "probe_temperature_v0_set", tuya.valueConverter.divideBy10],
                [110, "probe_temperature_v1_set", tuya.valueConverter.divideBy10],
                [112, "probe_temperature_warning", tuya.valueConverterBasic.lookup({ none: tuya.enum(0), low: tuya.enum(1), high: tuya.enum(2) })],
                [114, "temperature_calibration", tuya.valueConverter.divideBy100],
                [115, "temperature_v0_set", tuya.valueConverter.divideBy100],
                [116, "temperature_v1_set", tuya.valueConverter.divideBy100],
                [117, "temperature_warning", tuya.valueConverterBasic.lookup({ none: tuya.enum(0), low: tuya.enum(1), high: tuya.enum(2) })],
                [119, "humidity_calibration", tuya.valueConverter.divideBy100],
                [120, "humidity_v0_set", tuya.valueConverter.divideBy100],
                [121, "humidity_v1_set", tuya.valueConverter.divideBy100],
                [122, "humidity_warning", tuya.valueConverterBasic.lookup({ none: tuya.enum(0), low: tuya.enum(1), high: tuya.enum(2) })],
                [124, "fertility", tuya.valueConverter.raw],
                [125, "fertility_v0_set", tuya.valueConverter.raw],
                [126, "fertility_v1_set", tuya.valueConverter.raw],
                [127, "fertility_warning", tuya.valueConverterBasic.lookup({ none: tuya.enum(0), low: tuya.enum(1), high: tuya.enum(2) })],
                [128, "fertility_calibration", tuya.valueConverter.divideBy1000],
                [3, "moisture", tuya.valueConverter.raw],
                [129, "moisture_v0_set", tuya.valueConverter.raw],
                [130, "moisture_v1_set", tuya.valueConverter.raw],
                [131, "moisture_calibration", tuya.valueConverter.divideBy100],
                [132, "moisture_warning", tuya.valueConverterBasic.lookup({ none: tuya.enum(0), low: tuya.enum(1), high: tuya.enum(2) })],
            ],
        },
    },{
        fingerprint: tuya.fingerprint("Excellux", ["EZ500FS"]),
        model: "EZ-500FS",
        vendor: "Excellux",
        extend: [tuya.modernExtend.tuyaBase({ dp: true })],
        description: "Split-type sensor for detecting soil moisture, temperature and humidity",
        exposes: [
            e.battery().withDescription("Battery level"),
            e
                .enum("probe_temperature_warning", ea.STATE, ["none", "low", "high"])
                .withDescription("Probe temperature sensor warning. Low: temperature is lower than v0 and v1. High: temperature is higher than v0 and v1"),
            e
                .enum("temperature_warning", ea.STATE, ["none", "low", "high"])
                .withDescription("Temperature warning. Low: temperature is lower than v0 and v1. High: temperature is higher than v0 and v1"),
            e
                .enum("humidity_warning", ea.STATE, ["none", "low", "high"])
                .withDescription("Humidity warning. Low: humidity is lower than v0 and v1. High: humidity is higher than v0 and v1"),
            e
                .enum("moisture_warning", ea.STATE, ["none", "low", "high"])
                .withDescription("Moisture warning. Low: Moisture is lower than v0 and v1. High: Moisture is higher than v0 and v1"),
            e
                .numeric("probe_temperature", ea.STATE)
                .withValueMin(-40)
                .withValueMax(120)
                .withValueStep(0.1)
                .withUnit("°C")
                .withDescription("Probe temperature sensor"),
            e.numeric("moisture", ea.STATE).withValueMin(0).withValueMax(100).withValueStep(1).withUnit("%").withDescription("Soil moisture"),
            e.temperature(),
            e.humidity(),
            e
                .numeric("sampling_interval", ea.STATE_SET)
                .withValueMin(5)
                .withValueMax(1200)
                .withValueStep(5)
                .withUnit("s")
                .withDescription("Sampling interval"),
            e
                .numeric("probe_temperature_calibration", ea.STATE_SET)
                .withValueMin(-2)
                .withValueMax(2)
                .withValueStep(0.1)
                .withUnit("°C")
                .withDescription("Probe temperature sensor calibration"),
            e
                .numeric("probe_temperature_v0_set", ea.STATE_SET)
                .withValueMin(-40)
                .withValueMax(125)
                .withValueStep(0.1)
                .withUnit("°C")
                .withDescription("Probe temperature sensor v0 threshold setting"),
            e
                .numeric("probe_temperature_v1_set", ea.STATE_SET)
                .withValueMin(-40)
                .withValueMax(125)
                .withValueStep(0.1)
                .withUnit("°C")
                .withDescription("Probe temperature sensor v1 threshold setting"),
            e
                .numeric("temperature_calibration", ea.STATE_SET)
                .withValueMin(-2)
                .withValueMax(2)
                .withValueStep(0.01)
                .withUnit("°C")
                .withDescription("Temperature calibration"),
            e
                .numeric("temperature_v0_set", ea.STATE_SET)
                .withValueMin(-40)
                .withValueMax(85)
                .withValueStep(0.01)
                .withUnit("°C")
                .withDescription("Temperature v0 threshold setting"),
            e
                .numeric("temperature_v1_set", ea.STATE_SET)
                .withValueMin(-40)
                .withValueMax(85)
                .withValueStep(0.01)
                .withUnit("°C")
                .withDescription("Temperature v1 threshold setting"),
            e
                .numeric("humidity_calibration", ea.STATE_SET)
                .withValueMin(-10)
                .withValueMax(10)
                .withValueStep(0.01)
                .withUnit("%")
                .withDescription("Humidity calibration"),
            e
                .numeric("humidity_v0_set", ea.STATE_SET)
                .withValueMin(0)
                .withValueMax(100)
                .withValueStep(0.01)
                .withUnit("%")
                .withDescription("Humidity v0 threshold setting"),
            e
                .numeric("humidity_v1_set", ea.STATE_SET)
                .withValueMin(0)
                .withValueMax(100)
                .withValueStep(0.01)
                .withUnit("%")
                .withDescription("Humidity v1 threshold setting"),
            e
                .numeric("moisture_calibration", ea.STATE_SET)
                .withValueMin(0.2)
                .withValueMax(1.5)
                .withValueStep(0.01)
                .withDescription("Coefficient 0.2~1.5. Higher for loose‑hard soil, lower for wet soft clay."),
            e
                .numeric("moisture_v0_set", ea.STATE_SET)
                .withValueMin(0)
                .withValueMax(100)
                .withValueStep(1)
                .withUnit("%")
                .withDescription("Moisture v0 threshold setting"),
            e
                .numeric("moisture_v1_set", ea.STATE_SET)
                .withValueMin(0)
                .withValueMax(100)
                .withValueStep(1)
                .withUnit("%")
                .withDescription("MMoisture v1 threshold setting"),
        ],
        meta: {
            tuyaDatapoints: [
                [1, "probe_temperature", tuya.valueConverter.divideBy10],
                [4, "battery", tuya.valueConverter.raw],
                [5, "temperature", tuya.valueConverter.divideBy100],
                [101, "sampling_interval", tuya.valueConverter.raw],
                [118, "humidity", tuya.valueConverter.divideBy100],
                [108, "probe_temperature_calibration", tuya.valueConverter.divideBy10],
                [109, "probe_temperature_v0_set", tuya.valueConverter.divideBy10],
                [110, "probe_temperature_v1_set", tuya.valueConverter.divideBy10],
                [112, "probe_temperature_warning", tuya.valueConverterBasic.lookup({ none: tuya.enum(0), low: tuya.enum(1), high: tuya.enum(2) })],
                [114, "temperature_calibration", tuya.valueConverter.divideBy100],
                [115, "temperature_v0_set", tuya.valueConverter.divideBy100],
                [116, "temperature_v1_set", tuya.valueConverter.divideBy100],
                [117, "temperature_warning", tuya.valueConverterBasic.lookup({ none: tuya.enum(0), low: tuya.enum(1), high: tuya.enum(2) })],
                [119, "humidity_calibration", tuya.valueConverter.divideBy100],
                [120, "humidity_v0_set", tuya.valueConverter.divideBy100],
                [121, "humidity_v1_set", tuya.valueConverter.divideBy100],
                [122, "humidity_warning", tuya.valueConverterBasic.lookup({ none: tuya.enum(0), low: tuya.enum(1), high: tuya.enum(2) })],
                [3, "moisture", tuya.valueConverter.raw],
                [129, "moisture_v0_set", tuya.valueConverter.raw],
                [130, "moisture_v1_set", tuya.valueConverter.raw],
                [131, "moisture_calibration", tuya.valueConverter.divideBy100],
                [132, "moisture_warning", tuya.valueConverterBasic.lookup({ none: tuya.enum(0), low: tuya.enum(1), high: tuya.enum(2) })],
            ],
        },
    },{
        fingerprint: tuya.fingerprint("TS0601", ["_TZE284_rovbuqdo"]),
        model: "MS032Z",
        vendor: "Tuya",
        description: "LED smart stair light controller (32 steps)",
        extend: [tuyaBase({ dp: true, queryOnConfigure: true, queryOnDeviceAnnounce: true })],
        exposes: [
            te.lightBrightness(),
            e
                .enum("effect", ea.STATE_SET, Object.keys(ms032zEffects))
                .withDescription("Running-light effect. Applies to the steps and the side strip together"),
            e
                .numeric("speed", ea.STATE_SET)
                .withValueMin(1)
                .withValueMax(100)
                .withValueStep(1)
                .withDescription("Speed at which the steps light up one after another"),
            e.numeric("step_count", ea.STATE_SET).withValueMin(1).withValueMax(32).withValueStep(1).withDescription("Number of steps connected"),
            e
                .numeric("light_off_delay", ea.STATE_SET)
                .withValueMin(1)
                .withValueMax(30)
                .withValueStep(1)
                .withUnit("s")
                .withDescription("Time the lights stay on after the motion sensor stops detecting"),
            e.binary("motion_up", ea.STATE, "ON", "OFF").withDescription("Motion detected by the sensor at the top of the stairs"),
            e.binary("motion_down", ea.STATE, "ON", "OFF").withDescription("Motion detected by the sensor at the bottom of the stairs"),
            e
                .numeric("strip_led_count", ea.STATE_SET)
                .withValueMin(1)
                .withValueMax(1024)
                .withValueStep(1)
                .withDescription("Number of LEDs on the addressable strip"),
            e.enum("rgb_order", ea.STATE_SET, Object.keys(ms032zColorOrder)).withDescription("Colour channel order of the addressable strip"),
            e.enum("led_chip", ea.STATE_SET, Object.keys(ms032zLedChips)).withDescription("LED driver chip used by the strip"),
        ],
        meta: {
            tuyaDatapoints: [
                [1, "state", tvc.onOff],
                [102, "strip_led_count", tvc.raw],
                [103, "rgb_order", tuya.valueConverterBasic.lookup(ms032zColorOrder, "unknown")],
                [112, "led_chip", tuya.valueConverterBasic.lookup(ms032zLedChips, "unknown")],
                [124, "step_count", tvc.raw],
                [125, "effect", tuya.valueConverterBasic.lookup(ms032zEffects, "unknown")],
                [126, "speed", tvc.raw],
                // The device works in percent, Zigbee2MQTT in 0-254. DP 3 is in the Tuya thing
                // model but does not exist in this firmware, so brightness lives on DP 127.
                [127, "brightness", tuya.valueConverterBasic.scale(0, 254, 0, 100)],
                // Tuya calls DP 128/129 "up_step_test"/"down_step_test", but a capture of the raw
                // traffic while walking the stairs shows these are what the motion sensors report on.
                // The sensors cannot be disabled over Zigbee: per the manufacturer manual they are
                // separately paired wireless sensors (channels R and L on the controller itself).
                [128, "motion_up", tvc.onOff],
                [129, "motion_down", tvc.onOff],
                [134, "light_off_delay", tvc.raw],
                // DP 116 (value), 132 (value, mirrors 102) and 133 (raw colour) also exist on this
                // device, but their meaning is unconfirmed and they may be output configuration
                // parameters, so they are deliberately left out rather than guessed at.
            ],
        },
    },{
        fingerprint: tuya.fingerprint("TS0601", ["_TZE204_zajeikkt"]),
        model: "SP107E-Zigbee",
        vendor: "Tuya",
        description: "LED music controller",
        extend: [tuyaBase({ dp: true, queryOnConfigure: true })],
        exposes: [
            e.light_colorhs(),
            new exposes.Composite("color_hs", "falling_dot_color", ea.STATE_SET)
                .withLabel("Falling dot color")
                .withDescription("Falling dot color in music screen mode")
                .withFeature(e.numeric("hue", ea.STATE_SET).withValueMin(0).withValueMax(360))
                .withFeature(e.numeric("saturation", ea.STATE_SET).withValueMin(0).withValueMax(100)),
            e
                .numeric("brightness_percent", ea.STATE_SET)
                .withValueMin(0)
                .withValueMax(100)
                .withValueStep(1)
                .withUnit("%")
                .withDescription("Brightness"),
            e.enum("mode", ea.STATE_SET, ["solid", "effects", "music_strip", "music_screen"]).withDescription("Mode"),
            e.numeric("speed", ea.STATE_SET).withValueMin(1).withValueMax(100).withValueStep(1).withDescription("Effect speed (1 = fastest)"),
            e.numeric("effect", ea.STATE_SET).withValueMin(0).withValueMax(180).withValueStep(1).withDescription("Effect (0 = auto cycle)"),
            e
                .numeric("music_strip_pattern", ea.STATE_SET)
                .withValueMin(0)
                .withValueMax(22)
                .withValueStep(1)
                .withDescription("Music strip pattern (0 = auto cycle)"),
            e
                .numeric("music_screen_pattern", ea.STATE_SET)
                .withValueMin(0)
                .withValueMax(30)
                .withValueStep(1)
                .withDescription("Music screen pattern (0 = auto cycle)"),
            e
                .numeric("sensitivity", ea.STATE_SET)
                .withValueMin(1)
                .withValueMax(100)
                .withValueStep(1)
                .withUnit("%")
                .withDescription("Microphone sensitivity"),
            e
                .numeric("segment_count", ea.STATE_SET)
                .withValueMin(1)
                .withValueMax(100)
                .withValueStep(1)
                .withDescription("Number of segments")
                .withCategory("config"),
            e
                .numeric("segment_pixels", ea.STATE_SET)
                .withValueMin(1)
                .withValueMax(300)
                .withValueStep(1)
                .withDescription("Pixels per segment")
                .withCategory("config"),
            e
                .enum("rgb_order", ea.STATE_SET, Object.keys(ms032zColorOrder))
                .withDescription("Colour channel order of the strip")
                .withCategory("config"),
            e.enum("led_chip", ea.STATE_SET, Object.keys(sp107eLedChips)).withDescription("LED driver chip used by the strip").withCategory("config"),
        ],
        meta: {
            tuyaDatapoints: [
                [1, "state", tvc.onOff],
                [
                    5,
                    "color",
                    {
                        // HHHHSSSSVVVV hex string, hue 0-360, saturation and value 0-1000
                        to: (v) => [v.hue ?? v.h, (v.saturation ?? v.s) * 10, 1000].map((n) => Math.round(n).toString(16).padStart(4, "0")).join(""),
                        from: (v) => ({ hue: Number.parseInt(v.slice(0, 4), 16), saturation: Number.parseInt(v.slice(4, 8), 16) / 10 }),
                    },
                ],
                [101, "segment_count", tvc.raw],
                [102, "segment_pixels", tvc.raw],
                [103, "rgb_order", tuya.valueConverterBasic.lookup(ms032zColorOrder, "unknown")],
                [
                    104,
                    "mode",
                    tuya.valueConverterBasic.lookup({
                        solid: tuya.enum(1),
                        effects: tuya.enum(2),
                        music_strip: tuya.enum(3),
                        music_screen: tuya.enum(4),
                    }),
                ],
                [106, "brightness_percent", tvc.raw],
                [107, "speed", tvc.raw],
                [108, "effect", tvc.raw],
                [109, "music_strip_pattern", tvc.raw],
                [110, "sensitivity", tvc.raw],
                [112, "led_chip", tuya.valueConverterBasic.lookup(sp107eLedChips, "unknown")],
                [
                    113,
                    "falling_dot_color",
                    {
                        // HHHHSSSSVVVV hex string, hue 0-360, saturation and value 0-1000
                        to: (v) => [v.hue ?? v.h, (v.saturation ?? v.s) * 10, 1000].map((n) => Math.round(n).toString(16).padStart(4, "0")).join(""),
                        from: (v) => ({ hue: Number.parseInt(v.slice(0, 4), 16), saturation: Number.parseInt(v.slice(4, 8), 16) / 10 }),
                    },
                ],
                [114, "music_screen_pattern", tvc.raw],
            ],
        },
    },{
        fingerprint: tuya.fingerprint("TS0601", ["_TZE204_wsek35um"]),
        model: "TS0601_wsek35um",
        vendor: "Tuya",
        description: "Radiator thermostat",
        extend: [tuya.modernExtend.tuyaBase({ dp: true, timeStart: "1970" })],
        fromZigbee: [ts0601Wsek35umModeSetpointConverter],
        exposes: [
            e.climate().withLocalTemperature(ea.STATE).withSetpoint("current_heating_setpoint", 5, 30, 0.5, ea.STATE_SET),
            e.binary("children_lock", ea.STATE, true, false).withDescription("Children lock status"),
            e.enum("mode", ea.STATE, ["Off", "Cold", "Night", "Day", "Scheduled"]).withDescription("Current mode"),
        ],
        meta: {
            tuyaDatapoints: [
                [
                    2,
                    "mode",
                    tuya.valueConverterBasic.lookup({
                        Off: 0,
                        Cold: 1,
                        Night: 2,
                        Day: 3,
                        Scheduled: 4,
                    }),
                ],
                [4, "current_heating_setpoint", tuya.valueConverter.divideBy10],
                [5, "local_temperature", tuya.valueConverter.divideBy10],
                [7, "children_lock", ts0601Wsek35umChildrenLockConverter],
            ],
        },
    },{
        fingerprint: tuya.fingerprint("TS0601", ["_TZE204_r6kfl9ta"]),
        model: "ZY-N1",
        vendor: "Tuya",
        description: "Sound level sensor",
        extend: [tuya.modernExtend.tuyaBase({ dp: true, queryOnConfigure: true })],
        exposes: [
            e.noise().withUnit("dB").withDescription("Measured sound level, reported according to report_threshold"),
            e.noise_detected().withDescription("Noise above noise_upper_limit detected (respects noise_delay and noise_hold_time)"),
            e
                .enum("noise_status", ea.STATE, ["no_noise", "noise_normal", "noise"])
                .withDescription("Current level: below noise_lower_limit, between the limits, or above noise_upper_limit"),
            e
                .enum("noise_state", ea.STATE, [
                "noise",
                "no_noise",
                "noise_2min",
                "noise_5min",
                "no_noise_2min",
                "no_noise_5min",
                "no_noise_10min",
                "noise_normal",
                "noise_normal_2min",
                "noise_normal_5min",
            ])
                .withDescription("Debounced noise state including its duration"),
            e
                .enum("report_mode", ea.STATE_SET, ["collect_noise_floor", "realtime", "threshold"])
                .withDescription("collect_noise_floor: measures for collect_time, then sets noise_lower_limit to the maximum + 1 dB; " +
                "realtime: reports every second for collect_time. Both switch back to threshold afterwards"),
            e
                .numeric("noise_lower_limit", ea.STATE_SET)
                .withValueMin(0)
                .withValueMax(60)
                .withValueStep(1)
                .withUnit("dB")
                .withDescription("Below this level the status is no_noise"),
            e
                .numeric("noise_upper_limit", ea.STATE_SET)
                .withValueMin(10)
                .withValueMax(100)
                .withValueStep(1)
                .withUnit("dB")
                .withDescription("Above this level the status is noise (labelled 'Min Sound Threshold' in the Tuya app)"),
            e
                .numeric("collect_time", ea.STATE_SET)
                .withValueMin(0)
                .withValueMax(100)
                .withValueStep(1)
                .withUnit("s")
                .withDescription("Duration of the collect_noise_floor and realtime modes"),
            e
                .numeric("noise_hold_time", ea.STATE_SET)
                .withValueMin(0)
                .withValueMax(300)
                .withValueStep(1)
                .withUnit("s")
                .withDescription("How long noise is held after the level drops"),
            e
                .numeric("noise_delay", ea.STATE_SET)
                .withValueMin(0)
                .withValueMax(300)
                .withValueStep(1)
                .withUnit("s")
                .withDescription("How long the level must stay above noise_upper_limit before noise is reported"),
            e
                .enum("report_threshold", ea.STATE_SET, ["1_db", "3_db", "5_db", "10_db", "20_db", "no_report"])
                .withDescription("Report the sound level when it changes by this amount. With no_report (default) it is only sent on query"),
            e.binary("indicator", ea.STATE_SET, "ON", "OFF").withDescription("LED indicator"),
        ],
        meta: {
            tuyaDatapoints: [
                [1, "noise", tuya.valueConverter.raw],
                // dp 2: sound frequency, not implemented by the firmware (always 0)
                [8, "noise_status", tuya.valueConverterBasic.lookup({ no_noise: tuya.enum(0), noise_normal: tuya.enum(1), noise: tuya.enum(2) })],
                // dp 12: battery percentage, meaningless on this USB powered device
                [
                    13,
                    "report_mode",
                    tuya.valueConverterBasic.lookup({ collect_noise_floor: tuya.enum(0), realtime: tuya.enum(1), threshold: tuya.enum(2) }),
                ],
                [16, "noise_lower_limit", tuya.valueConverter.raw],
                [18, "collect_time", tuya.valueConverter.raw],
                [20, "noise_upper_limit", tuya.valueConverter.raw],
                [22, "noise_hold_time", tuya.valueConverter.raw],
                [23, "indicator", tuya.valueConverter.onOff],
                [
                    101,
                    null,
                    {
                        from: (v) => {
                            const states = [
                                "noise",
                                "no_noise",
                                "noise_2min",
                                "noise_5min",
                                "no_noise_2min",
                                "no_noise_5min",
                                "no_noise_10min",
                                "noise_normal",
                                "noise_normal_2min",
                                "noise_normal_5min",
                            ];
                            return { noise_detected: [0, 2, 3].includes(v), noise_state: states[v] };
                        },
                    },
                ],
                [
                    102,
                    "report_threshold",
                    tuya.valueConverterBasic.lookup({
                        "1_db": tuya.enum(0),
                        "3_db": tuya.enum(1),
                        "5_db": tuya.enum(2),
                        "10_db": tuya.enum(3),
                        "20_db": tuya.enum(4),
                        no_report: tuya.enum(5),
                    }),
                ],
                [103, "noise_delay", tuya.valueConverter.raw],
            ],
        },
    },{
        fingerprint: tuya.fingerprint("TS0505B", ["_TZ3210_ffuna0nr"]),
        model: "TS0505B_hs",
        vendor: "Tuya",
        description: "Smart LED bulb (RGBCW)",
        extend: [
            tuya.modernExtend.tuyaLight({
                colorTemp: { range: [153, 500] },
                color: { modes: ["hs"] },
            }),
        ],
    },{
        fingerprint: tuya.fingerprint("TS0503B", ["_TZ3210_rbixajyp", "_TZ3210_w7ge4ldo"]),
        model: "TS0503B_hs",
        vendor: "Tuya",
        description: "RGB COB LED Strip",
        extend: [
            tuya.modernExtend.tuyaLight({
                color: { modes: ["hs"] },
            }),
        ],
    },{
        fingerprint: tuya.fingerprint("TS0601", ["_TZE284_48ye65rk"]),
        model: "HYT001ZB",
        vendor: "Vareo",
        description: "Smart thermostat for electric floor heating or boilers",
        extend: [tuya.modernExtend.tuyaBase({ dp: true, queryOnConfigure: true })],
        exposes: [
            e
                .climate()
                .withSetpoint("current_heating_setpoint", 5, 35, 0.5, ea.STATE_SET)
                .withLocalTemperature(ea.STATE)
                .withLocalTemperatureCalibration(-9, 9, 0.5, ea.STATE_SET)
                .withSystemMode(["off", "heat"], ea.STATE_SET)
                .withPreset(["manual", "program", "holiday", "temporary"])
                .withRunningState(["idle", "heat"], ea.STATE),
            e
                .numeric("hysteresis", ea.STATE_SET)
                .withUnit("°C")
                .withValueMin(0.5)
                .withValueMax(5)
                .withValueStep(0.5)
                .withDescription("Switching hysteresis"),
            e.enum("sensor_type", ea.STATE_SET, ["internal", "external", "both"]).withDescription("Temperature sensor selection"),
            e
                .numeric("holiday_temperature", ea.STATE_SET)
                .withUnit("°C")
                .withValueMin(5)
                .withValueMax(35)
                .withValueStep(1)
                .withDescription("Setpoint in holiday mode"),
            e
                .numeric("holiday_days", ea.STATE_SET)
                .withUnit("d")
                .withValueMin(1)
                .withValueMax(30)
                .withValueStep(1)
                .withDescription("Holiday mode duration"),
            e.numeric("fault", ea.STATE).withDescription("Fault bitmap (4 = external sensor error)"),
        ],
        meta: {
            tuyaDatapoints: [
                [16, "local_temperature", tuya.valueConverter.divideBy10],
                [50, "current_heating_setpoint", tuya.valueConverter.divideBy10],
                [102, "running_state", tuya.valueConverterBasic.lookup({ heat: true, idle: false })],
                [104, "holiday_days", tuya.valueConverter.raw],
                [105, "holiday_temperature", tuya.valueConverter.raw],
                [109, "local_temperature_calibration", tuya.valueConverter.divideBy10],
                [110, "hysteresis", tuya.valueConverter.divideBy10],
                [116, "sensor_type", tuya.valueConverterBasic.lookup({ internal: tuya.enum(0), external: tuya.enum(1), both: tuya.enum(2) })],
                [125, "system_mode", tuya.valueConverterBasic.lookup({ heat: true, off: false })],
                [
                    128,
                    "preset",
                    tuya.valueConverterBasic.lookup({
                        manual: tuya.enum(0),
                        program: tuya.enum(1),
                        holiday: tuya.enum(2),
                        temporary: tuya.enum(3),
                    }),
                ],
                [130, "fault", tuya.valueConverter.raw],
            ],
        },
    },{
        fingerprint: tuya.fingerprint("TS0601", ["_TZE284_lqhqj73n"]),
        model: "TS0601_lqhqj73n",
        vendor: "Tuya",
        description: "Outdoor roller blind motor",
        extend: [tuya.modernExtend.tuyaBase({ dp: true })],
        exposes: [
            te.coverPosition(),
            te.motorDirection(),
            e.enum("motor_state", ea.STATE, ["opening", "closing"]).withDescription("Current motor activity"),
            e.binary("motor_fault", ea.STATE, true, false).withDescription("Motor fault"),
            e.battery(),
            e.enum("obstacle_sensitivity", ea.STATE_SET, ["off", "high", "medium", "low"]),
        ],
        meta: {
            tuyaDatapoints: [
                [1, "state", tuya.valueConverter.coverAction],
                [2, "position", tuya.valueConverter.coverPositionInverted],
                [3, "position", tuya.valueConverter.coverPositionInverted],
                [5, "motor_direction", tuya.valueConverter.tubularMotorDirection],
                [7, "motor_state", tuya.valueConverterBasic.lookup({ opening: tuya.enum(0), closing: tuya.enum(1) })],
                [12, "motor_fault", { from: (v) => (Number(v) & 1) === 1 }],
                [13, "battery", tuya.valueConverter.raw],
                [
                    104,
                    "obstacle_sensitivity",
                    tuya.valueConverterBasic.lookup({ off: tuya.enum(0), high: tuya.enum(1), medium: tuya.enum(2), low: tuya.enum(3) }),
                ],
            ],
        },
    },{
        fingerprint: tuya.fingerprint("TS0601", ["_TZE200_mua6ucdj"]),
        model: "T3E_mua6ucdj",
        vendor: "Tuya",
        description: "T3E touch panel with 3 relays and scene buttons",
        extend: [tuya.modernExtend.tuyaBase({ dp: true }), m.deviceEndpoints({ endpoints: { l1: 1, l2: 1, l3: 1 } })],
        exposes: [
            ...[1, 2, 3].map((i) => e.switch().withEndpoint(`l${i}`)),
            ...Array.from({ length: 12 }, (_, i) => e.binary(`scene_switch_${Math.floor(i / 4) + 1}_${(i % 4) + 1}`, ea.STATE_SET, "ON", "OFF").withDescription("Panel scene switch")),
            e.action([
                "scene_1",
                "scene_2",
                "scene_3",
                "scene_4",
                "scene_5",
                "scene_6",
                "smart_curtain_open",
                "smart_curtain_stop",
                "smart_curtain_close",
                "roller_shutter_down",
                "roller_shutter_stop",
                "roller_shutter_up",
                "blinds_open",
                "blinds_stop",
                "blinds_close",
                "screen_down",
                "screen_stop",
                "screen_up",
                "gauze_curtain_open",
                "gauze_curtain_stop",
                "gauze_curtain_close",
                "smart_window_open",
                "smart_window_stop",
                "smart_window_close",
                "air_conditioner_on",
                "air_conditioner_off",
                "air_conditioner_cooling",
                "air_conditioner_heating",
                ...Array.from({ length: 12 }, (_, i) => {
                    const name = `scene_switch_${Math.floor(i / 4) + 1}_${(i % 4) + 1}`;
                    return [`${name}_on`, `${name}_off`];
                }).flat(),
            ]),
        ],
        meta: {
            tuyaDatapoints: [
                [24, "state_l1", tuya.valueConverter.onOff],
                [25, "state_l2", tuya.valueConverter.onOff],
                [26, "state_l3", tuya.valueConverter.onOff],
                // Receive mappings must come first: the Tuya receiver uses the first matching DP.
                ...Array.from({ length: 12 }, (_, i) => {
                    const name = `scene_switch_${Math.floor(i / 4) + 1}_${(i % 4) + 1}`;
                    return [
                        130 + i,
                        null,
                        {
                            from: (value) => typeof value === "boolean" ? { [name]: value ? "ON" : "OFF", action: `${name}_${value ? "on" : "off"}` } : {},
                        },
                    ];
                }),
                ...Array.from({ length: 12 }, (_, i) => [
                    130 + i,
                    `scene_switch_${Math.floor(i / 4) + 1}_${(i % 4) + 1}`,
                    {
                        to: (value) => {
                            if (value !== "ON" && value !== "OFF")
                                throw new Error("Expected ON or OFF");
                            return value === "ON";
                        },
                    },
                    { optimistic: false },
                ]),
                [5, null, t3eAction("scene_1")],
                [6, null, t3eAction("scene_2")],
                [7, null, t3eAction("scene_3")],
                [8, null, t3eAction("scene_4")],
                [9, null, t3eAction("scene_5")],
                [10, null, t3eAction("scene_6")],
                [104, null, t3eAction("smart_curtain_open")],
                [105, null, t3eAction("smart_curtain_stop")],
                [106, null, t3eAction("smart_curtain_close")],
                [107, null, t3eAction("roller_shutter_down")],
                [108, null, t3eAction("roller_shutter_stop")],
                [109, null, t3eAction("roller_shutter_up")],
                [110, null, t3eAction("blinds_open")],
                [111, null, t3eAction("blinds_stop")],
                [112, null, t3eAction("blinds_close")],
                [115, null, t3eAction("screen_down")],
                [116, null, t3eAction("screen_stop")],
                [117, null, t3eAction("screen_up")],
                [118, null, t3eAction("gauze_curtain_open")],
                [119, null, t3eAction("gauze_curtain_stop")],
                [120, null, t3eAction("gauze_curtain_close")],
                [121, null, t3eAction("smart_window_open")],
                [122, null, t3eAction("smart_window_stop")],
                [123, null, t3eAction("smart_window_close")],
                [124, null, t3eAction("air_conditioner_on")],
                [125, null, t3eAction("air_conditioner_off")],
                [126, null, t3eAction("air_conditioner_cooling")],
                [127, null, t3eAction("air_conditioner_heating")],
            ],
        },
    }];

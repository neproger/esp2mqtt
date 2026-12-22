"use strict";
const {NS,Tze2846ocnqlhnfrequencyConverter,Tze2846ocnqlhnlcdBrightnessConverter,__createBinding,__importStar,__setModuleDefault,am43OpeningMode,am43Position,ar331ProHolidayTimeConverter,bac001SystemMode,bindSlotTS0601SmartSceneKnob,constants_1,convLocal,dpBinary,dpEnumLookup,dpNumeric,dualRailPosition,e,ea,eaycbmThresholds,exposes,ez,fz,fzLocal,fzZosung,getButtonFromGroupId,globalStore,groupIdOffset,hhst001DeadzoneScale,hhst001Schedule,legacy,libColor,logger_1,m,me201wzComputedPercent,me201wzFilterGlitches,me201wzFiltered,me201wzLevel,me201wzLiquidDepthMax,me201wzSetting,me201wzWithInstallationHeight,modeCurtain,modeLight,modeScene,moesZm108mManufacturerName,ms032zColorOrder,ms032zEffects,ms032zLedChips,node_util_1,reporting,sdm01V2Only,sdm01Variant,setupSpm01v25Polling,sixGangIndicatorColorExpose,sixGangIndicatorDatapoints,sixGangIndicatorEndpoints,sixGangIndicatorPayload,sixGangIndicatorToValueConverter,sixGangIndicatorValueConverter,sp107eLedChips,spm01v25Thresholds,spm02Thresholds,statusReady,statusUnassigned,statusWaiting,storeLocal,t3eAction,te,thermosphereScheduleDatapoints,thermosphereScheduleDays,trv603ScheduleConverter,ts0601Cover1TiltManufacturers,ts0601Wsek35umChildrenLockConverter,ts0601Wsek35umModeSetpointConverter,ts130fCoverSwitchType,ts130fCoverSwitchTypeExpose,ts130fPositionKey,tuya,tuyaBase,tuyaLight,tuyaMagicPacket,tuyaWeatherForecast,tvc,tz,tzLocal,tzZosung,utils,utils_1,zcl_1,zht002ProgrammingModeConverter,zigbee_herdsman_1,zosung} = require("./tuya-common.js");
exports.definitions = [{
        fingerprint: tuya.fingerprint("TS0601", ["_TZE204_eekpf0ft", "_TZE284_eekpf0ft"]),
        model: "TR-M3Z",
        vendor: "Tuya",
        description: "Thermostatic radiator valve actuator",
        extend: [tuyaBase({ dp: true, timeStart: "1970" })],
        exposes: [
            e.child_lock(),
            e.battery(),
            e.battery_low(),
            e
                .climate()
                .withSetpoint("current_heating_setpoint", 5, 35, 0.5, ea.STATE_SET)
                .withLocalTemperature(ea.STATE)
                .withPreset(["manual", "schedule", "eco", "comfort", "frost_protection", "holiday", "off"])
                .withSystemMode(["off", "heat"], ea.STATE)
                .withRunningState(["idle", "heat"], ea.STATE)
                .withLocalTemperatureCalibration(-9.5, 9.5, 0.5, ea.STATE_SET),
            ...tuya.exposes.scheduleAllDays(ea.STATE_SET, "HH:MM/C HH:MM/C HH:MM/C HH:MM/C HH:MM/C HH:MM/C"),
            e.eco_temperature().withValueMin(5).withValueMax(35).withValueStep(0.5),
            e.comfort_temperature().withValueMin(5).withValueMax(35).withValueStep(0.5),
            e.holiday_temperature().withValueMin(5).withValueMax(35).withValueStep(0.5),
            e
                .binary("window_detection", ea.STATE_SET, "ON", "OFF")
                .withDescription("Startup: when room temperature decreases by 3°C within 5 minutes, stop heating. " +
                "Close: when room temperature rises by 3 degrees / 48 minutes later / manual (three ways). " +
                "After the window opening mode is turned on, one of these three conditions can trigger to exit the window opening mode."),
            e.binary("window_open", ea.STATE, "OPEN", "CLOSE").withDescription("Window status CLOSE or OPEN "),
            e
                .binary("scale_protection", ea.STATE_SET, "ON", "OFF")
                .withDescription("If the heat sink is not fully opened within " +
                "two weeks or is not used for a long time, the valve will be blocked due to silting up and the heat sink will not be " +
                "able to be used. To ensure normal use of the heat sink, the controller will automatically open the valve fully every " +
                'two weeks. It will run for 30 seconds per time with the screen displaying "Ad", then return to its normal working state ' +
                "again."),
            e
                .binary("frost_protection", ea.STATE_SET, "ON", "OFF")
                .withDescription("When the room temperature is lower than 5 °C, the valve opens; when the temperature rises to 8 °C, the valve closes."),
            e
                .numeric("frost_protection_temperature", ea.STATE_SET)
                .withUnit("°C")
                .withValueMin(5)
                .withValueMax(35)
                .withValueStep(0.5)
                .withDescription(""),
            e
                .numeric("temperature_accuracy", ea.STATE_SET)
                .withUnit("°C")
                .withValueMin(0.5)
                .withValueMax(5)
                .withValueStep(0.5)
                .withDescription("The difference required between local temperature and set point to trigger the valve."),
            e.numeric("error", ea.STATE).withDescription('If NTC is damaged, "Er" will be on the TRV display.'),
        ],
        meta: {
            tuyaDatapoints: [
                [
                    2,
                    "preset",
                    tuya.valueConverterBasic.lookup({
                        manual: tuya.enum(0),
                        schedule: tuya.enum(1),
                        eco: tuya.enum(2),
                        comfort: tuya.enum(3),
                        frost_protection: tuya.enum(4),
                        holiday: tuya.enum(5),
                        off: tuya.enum(6),
                    }),
                ],
                [
                    3,
                    "running_state",
                    tuya.valueConverterBasic.lookup({
                        idle: tuya.enum(0),
                        heat: tuya.enum(1),
                    }),
                ],
                [4, "current_heating_setpoint", tuya.valueConverter.divideBy10],
                [5, "local_temperature", tuya.valueConverter.divideBy10],
                [6, "battery", tuya.valueConverter.raw],
                [7, "child_lock", tuya.valueConverter.lockUnlock],
                [14, "window_detection", tuya.valueConverter.onOff],
                [
                    15,
                    "window_open",
                    tuya.valueConverterBasic.lookup({
                        CLOSE: tuya.enum(0),
                        OPEN: tuya.enum(1),
                    }),
                ],
                [21, "holiday_temperature", tuya.valueConverter.divideBy10],
                [28, "schedule_monday", tuya.valueConverter.thermostatScheduleDayMultiDPWithDayNumber(1, 6)],
                [29, "schedule_tuesday", tuya.valueConverter.thermostatScheduleDayMultiDPWithDayNumber(2, 6)],
                [30, "schedule_wednesday", tuya.valueConverter.thermostatScheduleDayMultiDPWithDayNumber(3, 6)],
                [31, "schedule_thursday", tuya.valueConverter.thermostatScheduleDayMultiDPWithDayNumber(4, 6)],
                [32, "schedule_friday", tuya.valueConverter.thermostatScheduleDayMultiDPWithDayNumber(5, 6)],
                [33, "schedule_saturday", tuya.valueConverter.thermostatScheduleDayMultiDPWithDayNumber(6, 6)],
                [34, "schedule_sunday", tuya.valueConverter.thermostatScheduleDayMultiDPWithDayNumber(7, 6)],
                [35, "fault_alarm", tuya.valueConverter.errorOrBatteryLow],
                [36, "frost_protection", tuya.valueConverter.onOff],
                [39, "scale_protection", tuya.valueConverter.onOff],
                [47, "local_temperature_calibration", tuya.valueConverter.divideBy10],
                [101, "system_mode", tuya.valueConverterBasic.lookup({ off: false, heat: true })],
                [102, "temperature_accuracy", tuya.valueConverter.divideBy10],
                [103, "eco_temperature", tuya.valueConverter.divideBy10],
                [104, "comfort_temperature", tuya.valueConverter.divideBy10],
                [105, "frost_protection_temperature", tuya.valueConverter.divideBy10],
            ],
        },
    },{
        // incomplete. see https://github.com/Koenkk/zigbee-herdsman-converters/pull/11271
        fingerprint: tuya.fingerprint("TS0601", ["_TZE284_cgr0rhza"]),
        model: "TS0601_thermostat_6",
        vendor: "Tuya",
        description: "Thermostatic radiator valve",
        extend: [tuya.modernExtend.tuyaBase({ dp: true, forceTimeUpdates: true })],
        exposes: [
            e.child_lock(),
            e.battery(),
            e.open_window(),
            e.window_detection(),
            e.battery_low(),
            e
                .climate()
                .withSetpoint("current_heating_setpoint", 5, 35, 0.5, ea.STATE_SET)
                .withLocalTemperature(ea.STATE)
                .withPreset(["manual", "schedule", "eco", "comfort", "antifrost", "off"])
                .withSystemMode(["off", "heat"], ea.STATE)
                .withLocalTemperatureCalibration(-12, 12, 1, ea.STATE_SET),
            ...tuya.exposes.scheduleAllDays(ea.STATE_SET, "HH:MM/C HH:MM/C HH:MM/C HH:MM/C HH:MM/C HH:MM/C"),
            e.comfort_temperature().withValueMin(5).withValueMax(35),
            e.eco_temperature().withValueMin(5).withValueMax(35),
            e
                .binary("scale_protection", ea.STATE_SET, "ON", "OFF")
                .withDescription("If the heat sink is not fully opened within " +
                "two weeks or is not used for a long time, the valve will be blocked due to silting up and the heat sink will not be " +
                "able to be used. To ensure normal use of the heat sink, the controller will automatically open the valve fully every " +
                'two weeks. It will run for 30 seconds per time with the screen displaying "Ad", then return to its normal working state ' +
                "again."),
            e
                .binary("frost_protection", ea.STATE_SET, "ON", "OFF")
                .withDescription("When the room temperature is lower than 5 °C, the valve opens; when the temperature rises to 8 °C, the valve closes."),
            e.numeric("error", ea.STATE).withDescription('If NTC is damaged, "Er" will be on the TRV display.'),
        ],
        meta: {
            tuyaDatapoints: [
                [
                    2,
                    "preset",
                    tuya.valueConverterBasic.lookup({
                        manual: tuya.enum(0),
                        schedule: tuya.enum(1),
                        eco: tuya.enum(2),
                        comfort: tuya.enum(3),
                        antifrost: tuya.enum(4),
                        off: tuya.enum(5),
                    }),
                ],
                [4, "current_heating_setpoint", tuya.valueConverter.divideBy10],
                [5, "local_temperature", tuya.valueConverter.divideBy10],
                [6, "battery", tuya.valueConverter.raw],
                [7, "child_lock", tuya.valueConverter.lockUnlock],
                [8, "window_detection", tuya.valueConverter.onOff],
                [14, "open_window", tuya.valueConverter.onOff],
                [24, "comfort_temperature", tuya.valueConverter.divideBy10],
                [25, "eco_temperature", tuya.valueConverter.divideBy10],
                [28, "schedule_monday", tuya.valueConverter.thermostatScheduleDayMultiDPWithDayNumber(1)],
                [29, "schedule_tuesday", tuya.valueConverter.thermostatScheduleDayMultiDPWithDayNumber(2)],
                [30, "schedule_wednesday", tuya.valueConverter.thermostatScheduleDayMultiDPWithDayNumber(3)],
                [31, "schedule_thursday", tuya.valueConverter.thermostatScheduleDayMultiDPWithDayNumber(4)],
                [32, "schedule_friday", tuya.valueConverter.thermostatScheduleDayMultiDPWithDayNumber(5)],
                [33, "schedule_saturday", tuya.valueConverter.thermostatScheduleDayMultiDPWithDayNumber(6)],
                [34, "schedule_sunday", tuya.valueConverter.thermostatScheduleDayMultiDPWithDayNumber(7)],
                [35, "fault_alarm", tuya.valueConverter.errorOrBatteryLow],
                [36, "frost_protection", tuya.valueConverter.onOff],
                [39, "scale_protection", tuya.valueConverter.onOff],
                [47, "local_temperature_calibration", tuya.valueConverter.raw],
                [
                    49,
                    "system_mode",
                    tuya.valueConverterBasic.lookup({
                        off: tuya.enum(0),
                        heat: tuya.enum(1),
                    }),
                ],
            ],
        },
    },{
        fingerprint: tuya.fingerprint("TS0601", ["_TZE200_wem3gxyx"]),
        model: "AE-940K",
        vendor: "ACMELEC",
        description: "Compatible with Daikin vrv system",
        extend: [tuya.modernExtend.tuyaBase({ dp: true, timeStart: "2000" })],
        exposes: [
            e.binary("state", ea.STATE_SET, "ON", "OFF").withDescription("Turn the thermostat ON/OFF"),
            e
                .climate()
                .withSystemMode(["cool", "heat", "fan_only", "dry"], ea.STATE_SET)
                .withSetpoint("current_heating_setpoint", 16, 32, 1, ea.STATE_SET)
                .withFanMode(["low", "medium", "high", "auto"], ea.STATE_SET)
                .withLocalTemperature(ea.STATE),
            e.child_lock(),
        ],
        meta: {
            tuyaDatapoints: [
                [1, "state", tuya.valueConverter.onOff],
                [
                    2,
                    "system_mode",
                    tuya.valueConverterBasic.lookup({
                        cool: tuya.enum(0),
                        heat: tuya.enum(1),
                        fan_only: tuya.enum(2),
                        dry: tuya.enum(3),
                    }),
                ],
                [16, "current_heating_setpoint", tuya.valueConverter.raw],
                [
                    28,
                    "fan_mode",
                    tuya.valueConverterBasic.lookup({
                        low: tuya.enum(0),
                        medium: tuya.enum(1),
                        high: tuya.enum(2),
                        auto: tuya.enum(3),
                    }),
                ],
                [40, "child_lock", tuya.valueConverter.lockUnlock],
            ],
        },
    },{
        fingerprint: tuya.fingerprint("TS0601", ["_TZE284_mul9abs3"]),
        model: "AE-720K",
        vendor: "ACMELEC",
        description: "Compatible with Daikin vrv system",
        extend: [tuya.modernExtend.tuyaBase({ dp: true, timeStart: "2000" })],
        toZigbee: [tzLocal.acmelec_ae720k_state_double_on],
        exposes: [
            // Same wording as AE-940K doc: state is binary and write-only
            e.binary("state", ea.STATE_SET, "ON", "OFF").withDescription("Turn the thermostat ON/OFF"),
            e
                .climate()
                .withSystemMode(["cool", "heat", "fan_only", "dry"], ea.STATE_SET)
                .withSetpoint("current_heating_setpoint", 16, 32, 1, ea.STATE_SET)
                .withFanMode(["low", "medium", "high", "auto"], ea.STATE_SET)
                .withLocalTemperature(ea.STATE),
            e.child_lock(),
        ],
        meta: {
            tuyaDatapoints: [
                [1, "state", tuya.valueConverter.onOff],
                [
                    2,
                    "system_mode",
                    tuya.valueConverterBasic.lookup({
                        cool: tuya.enum(0),
                        heat: tuya.enum(1),
                        fan_only: tuya.enum(2),
                        dry: tuya.enum(3),
                    }),
                ],
                [16, "current_heating_setpoint", tuya.valueConverter.raw],
                [
                    28,
                    "fan_mode",
                    tuya.valueConverterBasic.lookup({
                        low: tuya.enum(0),
                        medium: tuya.enum(1),
                        high: tuya.enum(2),
                        auto: tuya.enum(3),
                    }),
                ],
                [
                    24,
                    "local_temperature",
                    {
                        from: (v) => (typeof v === "number" && v > 60 ? v / 10 : v), // supports both 257->25.7 and 26->26
                        to: (v) => v, // not used (read-only)
                    },
                ],
                [40, "child_lock", tuya.valueConverter.lockUnlock],
            ],
        },
    },{
        fingerprint: tuya.fingerprint("TS0601", ["_TZE204_mul9abs3"]),
        model: "AE-669K",
        vendor: "ACMELEC",
        description: "Compatible with Mitsubishi Electric vrf system",
        extend: [tuya.modernExtend.tuyaBase({ dp: true })],
        exposes: [
            e.binary("state", ea.STATE_SET, "ON", "OFF").withDescription("Turn the thermostat ON/OFF"),
            e
                .climate()
                .withSystemMode(["cool", "heat", "fan_only", "dry"], ea.STATE_SET)
                .withSetpoint("current_heating_setpoint", 16, 32, 1, ea.STATE_SET)
                .withFanMode(["low", "medium", "high", "auto"], ea.STATE_SET)
                .withLocalTemperature(ea.STATE),
            e.child_lock(),
        ],
        meta: {
            tuyaDatapoints: [
                [1, "state", tuya.valueConverter.onOff],
                [
                    2,
                    "system_mode",
                    tuya.valueConverterBasic.lookup({
                        cool: tuya.enum(0),
                        heat: tuya.enum(1),
                        fan_only: tuya.enum(2),
                        dry: tuya.enum(3),
                    }),
                ],
                [16, "current_heating_setpoint", tuya.valueConverter.raw],
                [
                    28,
                    "fan_mode",
                    tuya.valueConverterBasic.lookup({
                        low: tuya.enum(0),
                        medium: tuya.enum(1),
                        high: tuya.enum(2),
                        auto: tuya.enum(3),
                    }),
                ],
                [40, "child_lock", tuya.valueConverter.lockUnlock],
            ],
        },
    },{
        fingerprint: tuya.fingerprint("TS0601", ["_TZE284_a14rjslz", "_TZE284_73llxjvf"]),
        model: "ATMS10013Z3",
        vendor: "Ourtop",
        description: "Zigbee 3 Phase Meter",
        extend: [tuya.modernExtend.tuyaBase({ dp: true })],
        whiteLabel: [{ vendor: "Ourtop", model: "ATMS100133Z" }],
        exposes: [
            e.energy(),
            tuya.exposes.voltageWithPhase("a"),
            tuya.exposes.voltageWithPhase("b"),
            tuya.exposes.voltageWithPhase("c"),
            tuya.exposes.powerWithPhase("a"),
            tuya.exposes.powerWithPhase("b"),
            tuya.exposes.powerWithPhase("c"),
            tuya.exposes.currentWithPhase("a"),
            tuya.exposes.currentWithPhase("b"),
            tuya.exposes.currentWithPhase("c"),
            e.produced_energy(),
            e.numeric("total_energy", ea.STATE).withUnit("kWh").withDescription("Total consumed and produced energy"),
            e.power(),
            e.power_reactive(),
            e.power_factor().withUnit("%"),
        ],
        meta: {
            tuyaDatapoints: [
                [1, "energy", tuya.valueConverter.divideBy100], // "Forward Active Energy", 7685 -> 76.85kW
                [6, null, tuya.valueConverter.phaseVariant2WithPhase("a")], // "Phase A", CJMAAEMAAAI=
                [7, null, tuya.valueConverter.phaseVariant2WithPhase("b")], // "Phase B"
                [8, null, tuya.valueConverter.phaseVariant2WithPhase("c")], // "Phase C"
                [23, "produced_energy", tuya.valueConverter.divideBy100], // "Reverse Energy", 0 W*h -> 0.0 kW*h
                [24, "total_energy", tuya.valueConverter.divideBy100], // total energy produced + consumed , 7692 W*h -> 76.92kW*h
                [29, "power", tuya.valueConverter.power], // "Total Active Power", 1740 W
                [30, "power_reactive", tuya.valueConverter.power], // "Total Reactive Power", 985 Var
                [50, "power_factor", tuya.valueConverter.raw], // "Overall Power Factor" 88 -> 88 %
            ],
        },
    },{
        zigbeeModel: ["TS0901"],
        model: "TS0901",
        vendor: "Tuya",
        description: "Battery powered light",
        extend: [m.battery(), m.light()],
    },{
        fingerprint: tuya.fingerprint("TS0601", ["_TZE204_atdqo4nj"]),
        model: "ZG-WK-DA-Wh-Zigbee",
        vendor: "Tuya",
        description: "Wall thermostat with humidity sensor",
        extend: [tuya.modernExtend.tuyaBase({ dp: true })],
        exposes: [
            e.humidity(),
            e.child_lock(),
            //e.temperature_sensor_select(['internal', 'external', 'both']),
            e
                .climate()
                .withSystemMode(["off", "heat"], ea.STATE_SET)
                .withPreset(["manual", "auto"])
                .withSetpoint("current_heating_setpoint", 5, 35, 0.5, ea.STATE_SET)
                .withRunningState(["idle", "heat"], ea.STATE)
                .withLocalTemperature(ea.STATE)
                .withLocalTemperatureCalibration(-9, 9, 1, ea.STATE_SET),
        ],
        meta: {
            tuyaDatapoints: [
                [1, "system_mode", tuya.valueConverterBasic.lookup({ heat: true, off: false })],
                [2, "current_heating_setpoint", tuya.valueConverter.divideBy10],
                [3, "local_temperature", tuya.valueConverter.divideBy10],
                [4, "preset", tuya.valueConverterBasic.lookup({ manual: 0, auto: 1 })],
                [9, "child_lock", tuya.valueConverter.lockUnlock],
                //[11, 'unknown', null],
                [19, "local_temperature_calibration", tuya.valueConverterBasic.divideBy(1)],
                [102, "running_state", tuya.valueConverterBasic.lookup({ heat: 0, idle: 1 })],
            ],
        },
    },{
        fingerprint: tuya.fingerprint("TS0003", ["_TZ3000_g9chy2ib"]),
        model: "TS0003_3_gang_switch",
        vendor: "Tuya",
        description: "3 gang switch with backlight",
        extend: [
            tuya.modernExtend.tuyaBase(),
            tuya.modernExtend.tuyaOnOff({
                powerOnBehavior2: true,
                backlightModeOffOn: true,
                onOffCountdown: true,
                endpoints: ["l1", "l2", "l3"],
            }),
        ],
        fromZigbee: [],
        toZigbee: [],
        endpoint: (device) => ({ l1: 1, l2: 2, l3: 3 }),
        meta: {
            multiEndpoint: true,
        },
        configure: async (device, coordinatorEndpoint) => {
            await tuya.configureMagicPacket(device, coordinatorEndpoint);
            for (const ep of [1, 2, 3]) {
                await reporting.bind(device.getEndpoint(ep), coordinatorEndpoint, ["genOnOff"]);
            }
        },
    },{
        fingerprint: tuya.fingerprint("TS0001", ["_TZ3000_qvmiyxuk"]),
        model: "TS0001_1_gang_switch",
        vendor: "Tuya",
        description: "1 gang switch with backlight",
        fromZigbee: [],
        extend: [
            tuya.modernExtend.tuyaBase(),
            tuya.modernExtend.tuyaOnOff({
                powerOnBehavior2: true,
                backlightModeOffOn: true,
                onOffCountdown: true,
            }),
        ],
        configure: async (device, coordinatorEndpoint) => {
            await tuya.configureMagicPacket(device, coordinatorEndpoint);
            await reporting.bind(device.getEndpoint(1), coordinatorEndpoint, ["genOnOff"]);
        },
    },{
        fingerprint: tuya.fingerprint("TS0726", ["_TZ3000_5kxl9esg", "_TZ3002_jn2x20tg", "_TZ300A_rncj86af", "_TZ3002_xkxgfxsg"]),
        model: "TS0726_1_gang_scene_switch",
        vendor: "Tuya",
        description: "1 gang switch with scene and backlight",
        whiteLabel: [
            tuya.whitelabel("BSEED", "EC-GL86ZPCS11", "1 gang switch with scene and backlight", ["_TZ3002_jn2x20tg"]),
            tuya.whitelabel("BSEED", "EC-SL-FK86ZPCS11", "1 gang switch with scene and backlight (Neutral line optional)", ["_TZ3002_xkxgfxsg"]),
            tuya.whitelabel("Mowe", "MW781Z", "1 gang switch with scene and backlight", ["_TZ300A_rncj86af"]),
        ],
        fromZigbee: [fzLocal.TS0726_action],
        exposes: [e.action(["scene_1"])],
        extend: [
            tuya.modernExtend.tuyaBase(),
            tuya.modernExtend.tuyaOnOff({
                switchMode: true,
                powerOnBehavior2: true,
                backlightModeOffOn: true,
                indicatorModeNoneRelayPos: true,
                onOffCountdown: true,
                inchingSwitch: (m) => m === "_TZ300A_rncj86af",
            }),
            tuya.clusters.addTuyaCommonPrivateCluster(),
        ],
        configure: async (device, coordinatorEndpoint) => {
            await tuya.configureMagicPacket(device, coordinatorEndpoint);
            await reporting.bind(device.getEndpoint(1), coordinatorEndpoint, ["genOnOff"]);
        },
    },{
        fingerprint: tuya.fingerprint("TS0726", [
            "_TZ3000_ezqbvrqz",
            "_TZ3002_ymv5vytn",
            "_TZ3002_6ahhkwyh",
            "_TZ3002_zjuvw9zf",
            "_TZ3002_a4kvf6zd",
            "_TZ300A_ohjmifiz",
            "_TZ3002_tlsvxhxc",
        ]),
        model: "TS0726_2_gang_scene_switch",
        vendor: "Tuya",
        description: "2 gang switch with scene and backlight",
        whiteLabel: [
            tuya.whitelabel("BSEED", "EC-GL86ZPCS21", "2 gang switch with scene and backlight", ["_TZ3002_zjuvw9zf"]),
            tuya.whitelabel("BSEED", "EC-SL-FK86ZPCS21", "2 gang switch with scene and backlight (Neutral line optional)", ["_TZ3002_tlsvxhxc"]),
            tuya.whitelabel("Mowe", "MW782Z", "2 gang switch with scene and backlight", ["_TZ300A_ohjmifiz"]),
        ],
        fromZigbee: [fzLocal.TS0726_action],
        exposes: [e.action(["scene_1", "scene_2"])],
        extend: [
            tuya.modernExtend.tuyaBase(),
            tuya.modernExtend.tuyaOnOff({
                switchMode: true,
                powerOnBehavior2: true,
                backlightModeOffOn: true,
                indicatorModeNoneRelayPos: true,
                onOffCountdown: true,
                endpoints: ["l1", "l2"],
            }),
        ],
        endpoint: (device) => ({ l1: 1, l2: 2 }),
        meta: {
            multiEndpoint: true,
        },
        configure: async (device, coordinatorEndpoint) => {
            await tuya.configureMagicPacket(device, coordinatorEndpoint);
            for (const ep of [1, 2]) {
                await reporting.bind(device.getEndpoint(ep), coordinatorEndpoint, ["genOnOff"]);
            }
        },
    },{
        fingerprint: tuya.fingerprint("TS0726", [
            "_TZ3000_noru9tix",
            "_TZ3002_rbnycsav",
            "_TZ3002_kq3kqwjt",
            "_TZ3002_ybtqbyk3",
            "_TZ3002_iedhxgyi",
            "_TZ3002_vsom92pp",
            "_TZ300A_vqrs45nj",
            "_TZ3000_cziew6eu",
            "_TZ3000_r2fgo9ks",
        ]),
        model: "TS0726_3_gang_scene_switch",
        vendor: "Tuya",
        description: "3 gang switch with scene and backlight",
        whiteLabel: [
            tuya.whitelabel("BSEED", "EC-GL86ZPCS31", "3 gang switch with scene and backlight", ["_TZ3002_iedhxgyi"]),
            tuya.whitelabel("BSEED", "EC-SL-FK86ZPCS31", "3 gang switch with scene and backlight (Neutral line optional)", [
                "_TZ3002_vsom92pp",
                "_TZ3000_r2fgo9ks",
            ]),
            tuya.whitelabel("Zemismart", "KES-606US-L3-EESS", "3 gang switch with neutral", ["_TZ3000_cziew6eu"]),
            tuya.whitelabel("Mowe", "MW783Z", "3 gang switch with scene and backlight", ["_TZ300A_vqrs45nj"]),
        ],
        fromZigbee: [fzLocal.TS0726_action],
        exposes: [e.action(["scene_1", "scene_2", "scene_3"])],
        extend: [
            tuya.modernExtend.tuyaBase(),
            tuya.modernExtend.tuyaOnOff({
                switchMode: true,
                powerOnBehavior2: true,
                backlightModeOffOn: true,
                indicatorModeNoneRelayPos: true,
                onOffCountdown: true,
                inchingSwitch: (m) => m === "_TZ300A_vqrs45nj",
                endpoints: ["l1", "l2", "l3"],
            }),
            tuya.clusters.addTuyaCommonPrivateCluster(),
        ],
        endpoint: (device) => ({ l1: 1, l2: 2, l3: 3 }),
        meta: {
            multiEndpoint: true,
        },
        configure: async (device, coordinatorEndpoint) => {
            await tuya.configureMagicPacket(device, coordinatorEndpoint);
            for (const ep of [1, 2, 3]) {
                await reporting.bind(device.getEndpoint(ep), coordinatorEndpoint, ["genOnOff"]);
            }
        },
    },{
        fingerprint: tuya.fingerprint("TS0726", [
            "_TZ3000_rsylfthg",
            "_TZ3002_umdkr64x",
            "_TZ3002_hkaktryd",
            "_TZ3002_pzao9ls1",
            "_TZ300A_vkflnsl0",
            "_TZ3002_eda6eitk",
            "_TZ3000_hurauima",
            "_TZ3002_tdf2m4ch",
        ]),
        model: "TS0726_4_gang_scene_switch",
        vendor: "Tuya",
        description: "4 gang switch with scene and backlight",
        whiteLabel: [
            tuya.whitelabel("BSEED", "EC-GL86ZPCS41", "4 gang switch with scene and backlight", ["_TZ3002_pzao9ls1"]),
            tuya.whitelabel("BSEED", "EC-SL-FK86ZPCS41", "4 gang switch with scene and backlight (Neutral line optional)", ["_TZ3002_eda6eitk"]),
            tuya.whitelabel("Mowe", "MW784Z", "4 gang switch with scene and backlight", ["_TZ300A_vkflnsl0"]),
        ],
        fromZigbee: [fzLocal.TS0726_action],
        exposes: [e.action(["scene_1", "scene_2", "scene_3", "scene_4"])],
        extend: [
            tuya.modernExtend.tuyaBase(),
            tuya.modernExtend.tuyaOnOff({
                switchMode: true,
                powerOnBehavior2: true,
                backlightModeOffOn: (m) => m !== "_TZ3002_tdf2m4ch",
                indicatorModeNoneRelayPos: true,
                onOffCountdown: (m) => m !== "_TZ3002_tdf2m4ch",
                endpoints: ["l1", "l2", "l3", "l4"],
            }),
        ],
        endpoint: (device) => ({ l1: 1, l2: 2, l3: 3, l4: 4 }),
        meta: {
            multiEndpoint: true,
        },
        configure: async (device, coordinatorEndpoint) => {
            await tuya.configureMagicPacket(device, coordinatorEndpoint);
            for (const ep of [1, 2, 3, 4]) {
                await reporting.bind(device.getEndpoint(ep), coordinatorEndpoint, ["genOnOff"]);
            }
        },
    },{
        fingerprint: tuya.fingerprint("TS0601", ["_TZE200_oc7xqqbs"]),
        model: "HY-SZLUMPIR",
        vendor: "Homcloud",
        description: "PIR sensor",
        extend: [tuya.modernExtend.tuyaBase({ dp: true })],
        exposes: [e.occupancy(), e.illuminance(), e.battery()],
        meta: {
            tuyaDatapoints: [
                [1, "occupancy", tuya.valueConverter.trueFalse0],
                [4, "battery", tuya.valueConverter.raw],
                [101, "illuminance", tuya.valueConverter.raw],
            ],
        },
    },{
        fingerprint: tuya.fingerprint("TS0601", ["_TZE200_1drr8tab"]),
        model: "XZ-AKT101",
        vendor: "Tuya",
        description: "Intelligent air conditioning wall switch",
        extend: [tuya.modernExtend.tuyaBase({ dp: true })],
        ota: true,
        exposes: [
            e.binary("air_switch", ea.STATE_SET, true, false),
            e.child_lock(),
            e
                .climate()
                .withLocalTemperature(ea.STATE)
                .withSetpoint("current_heating_setpoint", 20, 30, 0.5, ea.STATE_SET)
                .withSystemMode(["cool", "heat", "fan_only"], ea.STATE_SET, "Only for Homeassistant")
                .withFanMode(["low", "medium", "high", "auto"]),
            e
                .numeric("boost_time", ea.STATE_SET)
                .withUnit("H")
                .withDescription("Boost running time. Minimum 0 - maximum 24 hours")
                .withValueMin(0)
                .withValueMax(24)
                .withValueStep(0.5)
                .withCategory("config"),
        ],
        meta: {
            tuyaDatapoints: [
                [1, "air_switch", tuya.valueConverter.raw],
                [
                    2,
                    "system_mode",
                    tuya.valueConverterBasic.lookup({
                        heat: tuya.enum(1),
                        cool: tuya.enum(0),
                        fan_only: tuya.enum(2),
                    }),
                ],
                [
                    28,
                    "fan_mode",
                    tuya.valueConverterBasic.lookup({
                        low: tuya.enum(0),
                        medium: tuya.enum(1),
                        high: tuya.enum(2),
                        auto: tuya.enum(3),
                    }),
                ],
                [16, "current_heating_setpoint", tuya.valueConverter.divideBy10],
                [24, "local_temperature", tuya.valueConverter.divideBy10],
                [40, "child_lock", tuya.valueConverter.lockUnlock],
                [101, "boost_time", tuya.valueConverter.divideBy10],
            ],
        },
    },{
        fingerprint: tuya.fingerprint("TS0601", ["_TZE204_jcwbwckh"]),
        model: "ZBN-JT-63",
        vendor: "Tuya",
        description: "Din rail switch with power monitoring",
        extend: [tuya.modernExtend.tuyaBase({ dp: true })],
        exposes: [
            tuya.exposes.switch(),
            e.numeric("power", ea.STATE).withDescription("power").withUnit("W").withDescription("Instantaneous measured power"),
            e.numeric("current", ea.STATE).withDescription("current").withUnit("A").withDescription("Instantaneous measured electrical current"),
            e.numeric("voltage", ea.STATE).withDescription("voltage").withUnit("V").withDescription("Measured electrical potential value"),
            e.numeric("energy", ea.STATE).withDescription("energy").withUnit("kWh").withDescription("Consumed energy"),
            e.enum("power_outage_memory", ea.STATE_SET, ["on", "off", "restore"]).withDescription("Recover state after power outage"),
            e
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
                .withDescription("Fault status of the device (clear = nothing)"),
            e.text("meter_id", ea.STATE).withDescription("Meter ID (ID of device)"),
        ],
        meta: {
            tuyaDatapoints: [
                [1, "energy", tuya.valueConverter.divideBy100],
                [3, null, null],
                [4, null, null],
                [6, null, tuya.valueConverter.phaseVariant3],
                [
                    10,
                    "fault",
                    tuya.valueConverterBasic.lookup({
                        clear: 0,
                        ov_cr: 1,
                        unbalance_alarm: 2,
                        ov_vol: 4,
                        undervoltage_alarm: 8,
                        miss_phase_alarm: 16,
                        outage_alarm: 32,
                        magnetism_alarm: 64,
                        terminal_alarm: 128,
                        cover_alarm: 256,
                        credit_alarm: 512,
                        no_balance_alarm: 1024,
                        battery_alarm: 2048,
                        meter_hardware_alarm: 4096,
                    }),
                ],
                [16, "state", tuya.valueConverter.onOff],
                [
                    18,
                    "meter_id",
                    {
                        from: (v) => {
                            if (typeof v === "object") {
                                const buf = Buffer.from([v[0], v[1], v[2], v[3]]);
                                return buf.readUInt32BE();
                            }
                            return v;
                        },
                    },
                ],
                [
                    23,
                    "power_outage_memory",
                    tuya.valueConverterBasic.lookup({
                        on: 0,
                        off: 1,
                        restore: 2,
                    }),
                ],
            ],
        },
    },{
        zigbeeModel: ["5rta89nj"],
        fingerprint: [{ modelID: "TS0601", manufacturerName: "_TZ3210_emqmwtym" }],
        model: "EPJ-ZB",
        vendor: "Nova Digital",
        description: "Smart sliding window pusher",
        extend: [tuya.modernExtend.tuyaBase({ dp: true })],
        exposes: [
            e.battery(),
            te.coverPosition(),
            e.binary("charge_state", ea.STATE, "true", "false"),
            e.enum("manual_mode", ea.STATE_SET, ["Enable", "Disable"]),
            e.enum("fault", ea.STATE, ["Normal", "None", "Fault"]).withDescription("Motor Fault"),
            e.numeric("countdown", ea.STATE_SET).withValueMin(10).withValueMax(90).withUnit("s").withDescription("Motor timeout"),
            te.motorDirectionSide(),
            te.slowMode(),
            e.enum("fixed_window_sash", ea.STATE_SET, ["Up", "Down"]).withDescription("Button position"),
            e.enum("window_detection", ea.STATE, ["Opened", "Closed", "Pending"]).withDescription("Window detection status"),
        ],
        meta: {
            tuyaSendCommand: "sendData",
            tuyaDatapoints: [
                [4, "battery", tuya.valueConverter.raw],
                [102, "state", tuya.valueConverterBasic.lookup({ OPEN: 0, CLOSE: 1, STOP: 2 })],
                [104, "position", tuya.valueConverter.coverPosition],
                [105, "charge_state", tuya.valueConverter.trueFalse1],
                [106, "manual_mode", tuya.valueConverterBasic.lookup({ Enable: 0, Disable: 1 })],
                [107, "fault", tuya.valueConverterBasic.lookup({ Normal: 0, None: 1, Fault: 2 })],
                [108, "countdown", tuya.valueConverter.raw],
                [109, "motor_direction", tuya.valueConverterBasic.lookup({ left: 1, right: 0 })], // swapped ?
                [110, "slow_mode", tuya.valueConverter.onOffEnumOn1],
                [112, "fixed_window_sash", tuya.valueConverterBasic.lookup({ Up: 1, Down: 0 })],
                [114, "window_detection", tuya.valueConverterBasic.lookup({ Opened: 0, Closed: 1, Pending: 2 })],
            ],
        },
    },{
        fingerprint: tuya.fingerprint("TS0601", ["_TZE204_no6qtgtl"]),
        model: "RD24G01",
        vendor: "Tuya",
        description: "24GHz human presence sensor",
        extend: [tuya.modernExtend.tuyaBase({ dp: true })],
        exposes: [
            exposes
                .enum("presence_state", exposes.access.STATE, ["none", "motion", "stationary"])
                .withDescription("Presence state: none, motion, or stationary"),
            exposes.numeric("target_distance_closest", exposes.access.STATE).withUnit("m").withDescription("Closest target distance"),
            exposes
                .numeric("near_detection", exposes.access.STATE_SET)
                .withUnit("m")
                .withDescription("Minimum detection range")
                .withValueMin(0.1)
                .withValueMax(6),
            exposes
                .numeric("far_detection", exposes.access.STATE_SET)
                .withUnit("m")
                .withDescription("Maximum detection range")
                .withValueMin(0.1)
                .withValueMax(6),
            exposes
                .numeric("static_sensitivity", exposes.access.STATE_SET)
                .withDescription("Static presence sensitivity")
                .withValueMin(0)
                .withValueMax(10),
            exposes.numeric("motion_sensitivity", exposes.access.STATE_SET).withDescription("Motion sensitivity").withValueMin(0).withValueMax(10),
        ],
        meta: {
            tuyaDatapoints: [
                [
                    1,
                    "presence_state",
                    tuya.valueConverterBasic.lookup({
                        none: 0,
                        motion: 1,
                        stationary: 2,
                    }),
                ],
                [3, "near_detection", tuya.valueConverter.divideBy100],
                [4, "far_detection", tuya.valueConverter.divideBy100],
                [9, "target_distance_closest", tuya.valueConverter.divideBy100],
                [101, "static_sensitivity", tuya.valueConverter.raw],
                [102, "motion_sensitivity", tuya.valueConverter.raw],
            ],
        },
    },{
        fingerprint: tuya.fingerprint("TS0601", ["_TZE200_gubdgai2", "_TZE200_vdiuwbkq"]),
        model: "M515EGBZTN",
        vendor: "Quoya",
        description: "Zigbee roller blind",
        extend: [tuya.modernExtend.tuyaBase({ dp: true })],
        options: [exposes.options.invert_cover()],
        exposes: [te.coverPosition(), te.motorDirection(), te.coverLimit()],
        meta: {
            tuyaDatapoints: [
                [1, "state", tuya.valueConverter.coverAction],
                [2, "position", tuya.valueConverter.coverPositionInverted],
                [5, "motor_direction", tuya.valueConverter.tubularMotorDirection],
                [16, "cover_limit", tuya.valueConverter.coverLimit],
            ],
        },
    },{
        fingerprint: tuya.fingerprint("TS0001", ["_TZE21C_dohbhb5k", "_TZE21C_i2ij4rb3"]),
        model: "1-ZB-WSD",
        vendor: "Scimagic",
        description: "Smart temperature and humidity switch (thermostat/hygrostat)",
        extend: [tuya.modernExtend.tuyaBase({ dp: true })],
        exposes: (device, options) => {
            const exps = [e.switch(), e.temperature()];
            // for _TZE21C_i2ij4rb3
            if (device?.manufacturerName === "_TZE21C_i2ij4rb3") {
                exps.push(e.humidity());
            }
            // for all
            exps.push(e
                .numeric("temperature_calibration", ea.STATE_SET)
                .withValueMin(-10)
                .withValueMax(10)
                .withValueStep(0.5)
                .withUnit("°C")
                .withDescription("Temperature calibration"));
            // for _TZE21C_i2ij4rb3
            if (device?.manufacturerName === "_TZE21C_i2ij4rb3") {
                exps.push(e
                    .numeric("humidity_calibration", ea.STATE_SET)
                    .withValueMin(-9)
                    .withValueMax(9)
                    .withValueStep(1)
                    .withUnit("%")
                    .withDescription("Humidity calibration"));
            }
            // for all
            exps.push(e.binary("auto_work", ea.STATE_SET, "ON", "OFF").withDescription("Auto work mode"), e
                .numeric("temperature_target", ea.STATE_SET)
                .withValueMin(-100)
                .withValueMax(100)
                .withValueStep(0.5)
                .withUnit("°C")
                .withDescription("Temperature target"), e
                .numeric("temperature_range", ea.STATE_SET)
                .withValueMin(1)
                .withValueMax(10)
                .withValueStep(0.1)
                .withUnit("°C")
                .withDescription("Keep the temperature in a range"));
            // for _TZE21C_i2ij4rb3
            if (device?.manufacturerName === "_TZE21C_i2ij4rb3") {
                exps.push(e
                    .numeric("humidity_range", ea.STATE_SET)
                    .withValueMin(1)
                    .withValueMax(10)
                    .withValueStep(1)
                    .withUnit("%")
                    .withDescription("Humidity range / hysteresis"), e
                    .numeric("humidity_target", ea.STATE_SET)
                    .withValueMin(1)
                    .withValueMax(99)
                    .withValueStep(1)
                    .withUnit("%")
                    .withDescription("Target humidity"));
            }
            if (device?.manufacturerName === "_TZE21C_i2ij4rb3") {
                exps.push(e.enum("mode", ea.STATE_SET, ["heating", "dehumidify", "cooling", "wet"]).withDescription("Work mode"));
            }
            else {
                exps.push(e.enum("mode", ea.STATE_SET, ["heating", "cooling"]).withDescription("Work mode"));
            }
            // for all
            exps.push(e.binary("delay", ea.STATE_SET, "ON", "OFF").withDescription("Switch delay time mode"), e
                .numeric("delay_time", ea.STATE_SET)
                .withValueMin(0)
                .withValueMax(10)
                .withValueStep(1)
                .withUnit("minute")
                .withDescription("Switch delay time"));
            return exps;
        },
        meta: {
            tuyaDatapoints: [
                [0x02, "state", tuya.valueConverter.onOff],
                [0x1b, "temperature", tuya.valueConverter.divideBy10],
                [0x2e, "humidity", tuya.valueConverter.raw],
                [0x1e, "temperature_calibration", tuya.valueConverter.divideBy2],
                [0x1d, "temperature_range", tuya.valueConverter.divideBy10],
                [0x09, "auto_work", tuya.valueConverter.onOff],
                [0x16, "temperature_target", tuya.valueConverter.divideBy10],
                [0x08, "mode", tuya.valueConverterBasic.lookup({ heating: 0, dehumidify: 1, cooling: 2, wet: 3 })],
                [0x38, "delay", tuya.valueConverter.onOff],
                [0x37, "delay_time", tuya.valueConverter.raw],
                [0x29, "humidity_target", tuya.valueConverter.raw],
                [0x2a, "humidity_range", tuya.valueConverter.raw],
                [0x2f, "humidity_calibration", tuya.valueConverter.raw],
            ],
        },
    },{
        fingerprint: tuya.fingerprint("TS0601", ["_TZE284_5ys44kzo"]),
        model: "TYSCENECUBE",
        vendor: "iHseno",
        description: "Scene cube",
        extend: [
            tuya.modernExtend.tuyaMagicPacket(),
            ...convLocal.sceneCubeAction(),
            tuya.modernExtend.dpBattery({
                dp: 0x0a,
            }),
        ],
    },{
        fingerprint: tuya.fingerprint("TS011F", ["_TZ3000_rul9yxcc"]),
        model: "SM-PW801EZ",
        vendor: "Coswall",
        description: "2 gang switch with USB",
        ota: true,
        extend: [
            tuya.modernExtend.tuyaBase(),
            tuya.modernExtend.tuyaOnOff({
                childLock: true,
                endpoints: ["l1", "l2"],
            }),
        ],
        endpoint: (device) => {
            return { l1: 1, l2: 2 };
        },
        meta: {
            multiEndpoint: true,
            multiEndpointSkip: ["power_on_behavior"],
        },
        configure: tuya.configureMagicPacket,
    },{
        fingerprint: tuya.fingerprint("TS0601", ["_TZE284_tgeqdjgk", "_TZE200_tgeqdjgk"]),
        model: "TS0601_knob_dimmer_switch",
        vendor: "Tuya",
        description: "Dimmer knob with two lights",
        extend: [tuya.modernExtend.tuyaBase({ dp: true })],
        toZigbee: [tzLocal.TS0601_knob_dimmer_switch_group_id],
        exposes: [
            e.switch(),
            e.switch().withEndpoint("l1"),
            e.switch().withEndpoint("l2"),
            tuya.exposes.switchMode().withEndpoint("l1"),
            tuya.exposes.switchMode().withEndpoint("l2"),
            e.light_brightness_colortemp([154, 370]),
            e.enum("adjustment_mode", ea.ALL, ["brightness", "color_temp"]).withDescription("Adjustment mode"),
            tuya.exposes.powerOnBehavior(),
            e.action(["button_1", "button_2"]),
            e.enum("mode", ea.ALL, ["knob", "scene"]).withDescription("Mode"),
            e.numeric("group_id", ea.SET).withValueMin(1).withValueMax(10000).withDescription("Group ID to bind to."),
        ],
        meta: {
            multiEndpoint: true,
            tuyaDatapoints: [
                [102, "state", tuya.valueConverter.onOff],
                [121, "state_l1", tuya.valueConverter.onOff],
                [122, "state_l2", tuya.valueConverter.onOff],
                [131, "switch_mode_l1", tuya.valueConverter.switchMode],
                [132, "switch_mode_l2", tuya.valueConverter.switchMode],
                [103, "brightness", tuya.valueConverterBasic.scale(0, 254, 0, 1000)],
                [107, "color_temp", tuya.valueConverterBasic.scale(154, 370, 0, 1000)],
                [105, "adjustment_mode", tuya.valueConverterBasic.lookup({ brightness: tuya.enum(0), color_temp: tuya.enum(1) })],
                [106, "power_on_behavior", tuya.valueConverter.powerOnBehavior],
                [111, "action", tuya.valueConverterBasic.lookup({ button_1: tuya.enum(0) })],
                [112, "action", tuya.valueConverterBasic.lookup({ button_2: tuya.enum(0) })],
                [141, "mode", tuya.valueConverterBasic.lookup({ knob: tuya.enum(0), scene: tuya.enum(1) })],
            ],
        },
        configure: async (device, coordinatorEndpoint) => {
            const endpoint = device.getEndpoint(1);
            await endpoint.command("genBasic", "tuyaSetup", {}, { disableDefaultResponse: true });
        },
        endpoint: (device) => ({
            default: 1,
            l1: 1,
            l2: 1,
        }),
    },{
        fingerprint: tuya.fingerprint("TS0601", ["_TZE284_nj7sfid2"]),
        model: "TS0601_smart_scene_knob",
        vendor: "Tuya",
        description: "Smart scene knob controller with 4 buttons",
        extend: [tuya.modernExtend.tuyaBase({ dp: true })],
        fromZigbee: [
            fzLocal.TS0601_smart_scene_knob_light_onoff,
            fzLocal.TS0601_smart_scene_knob_light_brightness,
            fzLocal.TS0601_smart_scene_knob_light_colortemp,
            fzLocal.TS0601_smart_scene_knob_curtain_command,
        ],
        toZigbee: [
            tzLocal.TS0601_smart_scene_knob_bind_all,
            tzLocal.TS0601_smart_scene_knob_assign_button_1,
            tzLocal.TS0601_smart_scene_knob_set_base_group_id,
        ],
        exposes: [
            e
                .action([
                "scene_1",
                "scene_2",
                "scene_3",
                "scene_4",
                "light_1_on",
                "light_1_off",
                "light_1_brightness_up",
                "light_1_brightness_down",
                "light_1_colortemp_up",
                "light_1_colortemp_down",
                "light_2_on",
                "light_2_off",
                "light_2_brightness_up",
                "light_2_brightness_down",
                "light_2_colortemp_up",
                "light_2_colortemp_down",
                "light_3_on",
                "light_3_off",
                "light_3_brightness_up",
                "light_3_brightness_down",
                "light_3_colortemp_up",
                "light_3_colortemp_down",
                "light_4_on",
                "light_4_off",
                "light_4_brightness_up",
                "light_4_brightness_down",
                "light_4_colortemp_up",
                "light_4_colortemp_down",
                "curtain_1_start",
                "curtain_1_stop",
                "curtain_1_position_open",
                "curtain_1_position_close",
                "curtain_2_start",
                "curtain_2_stop",
                "curtain_2_position_open",
                "curtain_2_position_close",
                "curtain_3_start",
                "curtain_3_stop",
                "curtain_3_position_open",
                "curtain_3_position_close",
                "curtain_4_start",
                "curtain_4_stop",
                "curtain_4_position_open",
                "curtain_4_position_close",
            ])
                .withDescription("Triggered action from scene button, light knob, or curtain control"),
            e.numeric("brightness", ea.STATE).withValueMin(1).withValueMax(255).withDescription("Brightness level from light mode (1-255)"),
            e.numeric("color_temp", ea.STATE).withValueMin(153).withValueMax(523).withDescription("Color temperature from light mode (mired)"),
            e
                .numeric("curtain_position", ea.STATE)
                .withValueMin(0)
                .withValueMax(100)
                .withUnit("%")
                .withDescription("Curtain position from curtain mode (0-100%)"),
            e
                .enum("assignment_status", ea.STATE, [statusUnassigned, statusWaiting, statusReady])
                .withCategory("diagnostic")
                .withDescription("Button assignment status"),
            e
                .numeric("base_group_id", ea.STATE)
                .withCategory("diagnostic")
                .withDescription("Base Group ID for button 1 (buttons 2-4 are +20, +40, +60)"),
            e
                .numeric("action_button", ea.STATE)
                .withValueMin(1)
                .withValueMax(4)
                .withCategory("diagnostic")
                .withDescription("Button number from last action"),
            e.numeric("action_group", ea.STATE).withCategory("diagnostic").withDescription("Group ID from last action"),
            e.enum("bind_all_scene", ea.SET, ["bind"]).withCategory("config").withDescription("Bind all buttons to Scene mode (red LED)"),
            e.enum("bind_all_light", ea.SET, ["bind"]).withCategory("config").withDescription("Bind all buttons to Light mode (green LED)"),
            e.enum("bind_all_curtain", ea.SET, ["bind"]).withCategory("config").withDescription("Bind all buttons to Curtain mode (blue LED)"),
            e.enum("assign_button_1", ea.SET, ["assign"]).withCategory("config").withDescription("Start assignment: press button 1 after clicking"),
            e
                .numeric("set_base_group_id", ea.SET)
                .withValueMin(1)
                .withValueMax(65000)
                .withCategory("config")
                .withDescription("Manually set base Group ID (advanced)"),
        ],
        meta: {
            tuyaDatapoints: [
                [1, "action", tuya.valueConverter.static("scene_1")],
                [2, "action", tuya.valueConverter.static("scene_2")],
                [3, "action", tuya.valueConverter.static("scene_3")],
                [4, "action", tuya.valueConverter.static("scene_4")],
                [52, "binding_confirmation", tuya.valueConverter.raw],
                [102, "binding_config", tuya.valueConverter.raw],
            ],
        },
    },{
        fingerprint: [{ modelID: "TS0601", manufacturerName: "_TZE200_khah2lkr" }],
        model: "HY607W-3A",
        vendor: "Tuya",
        description: "Thermostat for gas boiler",
        extend: [tuya.modernExtend.tuyaBase({ dp: true, timeStart: "1970" })],
        exposes: [
            e.climate().withLocalTemperature(ea.STATE).withSetpoint("occupied_heating_setpoint", 5, 35, 0.5, ea.STATE_SET),
            e
                .enum("mode_state", ea.STATE_SET, ["manual", "auto", "temp_override"])
                .withDescription("Thermostat mode: manual, auto, or temp_override"),
            e.binary("state", ea.STATE_SET, "ON", "OFF").withDescription("ON/OFF thermostat"),
            e.enum("running_state", ea.STATE, ["idle", "heat"]).withDescription("State of heating"),
        ],
        meta: {
            tuyaDatapoints: [
                [16, "local_temperature", tuya.valueConverter.divideBy10],
                [50, "occupied_heating_setpoint", tuya.valueConverter.divideBy10],
                [125, "state", tuya.valueConverter.onOff],
                [
                    128,
                    "mode_state",
                    {
                        from: (v) => {
                            function extractFirstNumericByte(v) {
                                try {
                                    if (v === undefined || v === null)
                                        return undefined;
                                    if (Buffer.isBuffer(v))
                                        return v.length > 0 ? v[0] : undefined;
                                    if (typeof v === "object" && !Array.isArray(v) && "data" in v && Array.isArray(v.data))
                                        return v.data.length > 0 ? v.data[0] : undefined;
                                    if (Array.isArray(v))
                                        return v.length > 0 && typeof v[0] === "number" ? v[0] : undefined;
                                    if (typeof v === "number")
                                        return v;
                                    if (typeof v === "string" && v.length > 0) {
                                        const n = Number.parseInt(v, 10);
                                        return Number.isNaN(n) ? undefined : n;
                                    }
                                }
                                catch (_err) { }
                                return undefined;
                            }
                            const b = extractFirstNumericByte(v);
                            const lookup = { 0: "manual", 1: "auto", 3: "temp_override" };
                            return b !== undefined ? lookup[b] : undefined;
                        },
                        to: (v) => {
                            if (typeof v !== "string")
                                return undefined;
                            const lookup = { manual: 0, auto: 1, temp_override: 3 };
                            const n = lookup[v];
                            return n !== undefined ? [n] : undefined;
                        },
                    },
                ],
                [102, "running_state", { from: (v) => (v === true ? "heat" : "idle") }],
            ],
        },
    },{
        fingerprint: tuya.fingerprint("TS0202", ["_TZD200_rdbronta"]),
        zigbeeModel: ["HS206Z"],
        model: "HS206Z",
        vendor: "HYSYIOT",
        description: "PIR motion and human presence sensor",
        extend: [tuyaBase({ dp: true })],
        fromZigbee: [fz.ias_occupancy_alarm_1, fz.ias_occupancy_alarm_1_report, fz.battery],
        meta: {
            tuyaDatapoints: [
                [1, "occupancy", tuya.valueConverter.trueFalse0],
                [
                    3,
                    "battery_state",
                    tuya.valueConverterBasic.lookup({
                        low: tuya.enum(0),
                        middle: tuya.enum(1),
                        high: tuya.enum(2),
                    }),
                ],
                [4, "battery", tuya.valueConverter.raw],
                [
                    9,
                    "pir_sensitivity",
                    tuya.valueConverterBasic.lookup({
                        low: tuya.enum(0),
                        middle: tuya.enum(1),
                        high: tuya.enum(2),
                    }),
                ],
                [12, "pir_delay", tuya.valueConverter.raw],
            ],
        },
        exposes: [
            e.occupancy().withDescription("Indicates whether the device detected occupancy"),
            e.battery().withDescription("Remaining battery in %"),
            e.battery_low().withDescription("Indicates if the battery is low"),
            e.enum("battery_state", ea.STATE, ["low", "middle", "high"]).withDescription("Battery level state: low, middle, or high"),
            e.enum("pir_sensitivity", ea.STATE_SET, ["low", "middle", "high"]).withDescription("PIR detection sensitivity"),
            e
                .numeric("pir_delay", ea.STATE_SET)
                .withValueMin(30)
                .withValueMax(120)
                .withValueStep(1)
                .withUnit("s")
                .withDescription("PIR occupancy detection delay / keep time"),
        ],
    },{
        fingerprint: [
            ...tuya.fingerprint("TS0601", ["_TZD200_8sql5jcj", "_TZE200_8sql5jcj", "_TZE204_8sql5jcj"]),
            ...tuya.fingerprint("TS0202", ["_TZD200_8sql5jcj", "_TZE200_8sql5jcj", "_TZE204_8sql5jcj"]),
        ],
        zigbeeModel: ["HS207Z"],
        model: "HS207Z",
        vendor: "HYSYIOT",
        description: "5-in-1 PIR motion, illuminance, vibration, temperature and humidity sensor",
        extend: [tuyaBase({ dp: true })],
        fromZigbee: [fz.ias_occupancy_alarm_1, fz.ias_occupancy_alarm_1_report, fz.battery],
        meta: {
            tuyaDatapoints: [
                [1, "occupancy", tuya.valueConverter.trueFalse0],
                [
                    3,
                    "battery_state",
                    tuya.valueConverterBasic.lookup({
                        low: tuya.enum(0),
                        middle: tuya.enum(1),
                        high: tuya.enum(2),
                    }),
                ],
                [4, "battery", tuya.valueConverter.raw],
                [
                    9,
                    "pir_sensitivity",
                    tuya.valueConverterBasic.lookup({
                        low: tuya.enum(0),
                        middle: tuya.enum(1),
                        high: tuya.enum(2),
                    }),
                ],
                [11, "illuminance", tuya.valueConverter.raw],
                [12, "pir_delay", tuya.valueConverter.raw],
                [101, "light_sensor_time", tuya.valueConverter.raw],
                [102, "vibration", tuya.valueConverter.raw],
                [106, "temperature_calibration", tuya.valueConverter.divideBy10],
                [107, "indicator", tuya.valueConverter.raw],
                [108, "humidity_calibration", tuya.valueConverter.raw],
                [
                    109,
                    "temperature_unit",
                    tuya.valueConverterBasic.lookup({
                        celsius: tuya.enum(0),
                        fahrenheit: tuya.enum(1),
                    }),
                ],
                [110, "temperature", tuya.valueConverter.divideBy10],
                [111, "humidity", tuya.valueConverter.raw],
                [112, "vibration_sensitivity", tuya.valueConverter.raw],
                [113, "vibration_delay", tuya.valueConverter.raw],
            ],
        },
        exposes: [
            e.occupancy().withDescription("Indicates whether the device detected occupancy"),
            e.vibration().withDescription("Indicates whether the device detected vibration"),
            e.illuminance().withDescription("Measured illuminance in lux"),
            e.temperature().withDescription("Measured temperature"),
            e.humidity().withDescription("Measured relative humidity"),
            e.battery().withDescription("Remaining battery in %"),
            e.battery_low().withDescription("Indicates if the battery is low"),
            e.enum("battery_state", ea.STATE, ["low", "middle", "high"]).withDescription("Battery level state: low, middle, or high"),
            e.enum("pir_sensitivity", ea.STATE_SET, ["low", "middle", "high"]).withDescription("PIR detection sensitivity"),
            e
                .numeric("pir_delay", ea.STATE_SET)
                .withValueMin(30)
                .withValueMax(120)
                .withValueStep(1)
                .withUnit("s")
                .withDescription("PIR occupancy detection delay / keep time"),
            e
                .numeric("light_sensor_time", ea.STATE_SET)
                .withValueMin(1)
                .withValueMax(60)
                .withValueStep(1)
                .withDescription("Light sensor sampling interval"),
            e
                .numeric("temperature_calibration", ea.STATE_SET)
                .withValueMin(-4.0)
                .withValueMax(4.0)
                .withValueStep(0.5)
                .withUnit("°C")
                .withDescription("Temperature calibration offset"),
            e.binary("indicator", ea.STATE_SET, true, false).withDescription("LED indicator light switch"),
            e
                .numeric("humidity_calibration", ea.STATE_SET)
                .withValueMin(-10)
                .withValueMax(10)
                .withValueStep(1)
                .withUnit("%")
                .withDescription("Humidity calibration offset"),
            e.enum("temperature_unit", ea.STATE_SET, ["celsius", "fahrenheit"]).withDescription("Temperature display unit"),
            e
                .numeric("vibration_sensitivity", ea.STATE_SET)
                .withValueMin(1)
                .withValueMax(50)
                .withValueStep(1)
                .withDescription("Vibration detection sensitivity"),
            e
                .numeric("vibration_delay", ea.STATE_SET)
                .withValueMin(1)
                .withValueMax(1440)
                .withValueStep(1)
                .withUnit("s")
                .withDescription("Vibration delay recovery time"),
        ],
    },{
        fingerprint: tuya.fingerprint("TS0202", ["_TZD200_sjjp9bti"]),
        zigbeeModel: ["HS208Z"],
        model: "HS208Z",
        vendor: "HYSYIOT",
        description: "PIR 24Ghz human presence sensor",
        extend: [tuya.modernExtend.tuyaBase({ dp: true }), m.iasZoneAlarm({ zoneType: "occupancy", zoneAttributes: ["alarm_1"] }), m.battery()],
        meta: {
            tuyaDatapoints: [
                //[1, "occupancy", tuya.valueConverter.trueFalse0],
                [3, "battery_state", tuya.valueConverterBasic.lookup({ low: 0, middle: 1, high: 2 })],
                //[4, "battery", tuya.valueConverter.raw],
                [9, "pir_sensitivity", tuya.valueConverterBasic.lookup({ low: 0, middle: 1, high: 2 })],
                [11, "illuminance", tuya.valueConverter.raw],
                [12, "pir_delay", tuya.valueConverter.raw],
                [101, "light_sensor_time", tuya.valueConverter.raw],
                [
                    102,
                    "vibration",
                    {
                        from: (v) => v === 1 || v === true,
                        to: (v) => v,
                    },
                ],
                [103, "detection_distance", tuya.valueConverter.raw],
                [104, "static_sensitivity", tuya.valueConverter.raw],
                [
                    105,
                    "motion_state",
                    tuya.valueConverterBasic.lookup({
                        none: 0,
                        move: 1,
                        "Micro-move": 2,
                        static: 3,
                    }),
                ],
                [106, "temperature_calibration", tuya.valueConverter.divideBy10],
                [107, "indicator", tuya.valueConverter.onOff],
                [108, "humidity_calibration", tuya.valueConverter.raw],
                [109, "temperature_unit", tuya.valueConverter.temperatureUnitEnum],
                [110, "temperature", tuya.valueConverter.divideBy10],
                [111, "humidity", tuya.valueConverter.raw],
                [112, "vibration_sensitivity", tuya.valueConverter.raw],
                [113, "vibration_delay", tuya.valueConverter.raw],
                [
                    122,
                    "motion_detection_mode",
                    tuya.valueConverterBasic.lookup({
                        pir_and_radar: tuya.enum(0),
                        pir_or_radar: tuya.enum(1),
                        only_radar: tuya.enum(2),
                    }),
                ],
                [123, "detection_sensitivity", tuya.valueConverter.raw],
            ],
        },
        exposes: [
            //e.occupancy(),
            e.enum("motion_state", ea.STATE, ["none", "move", "Micro-move", "static"]).withDescription("Radar Motion State Detail"),
            e.vibration(),
            e.illuminance(),
            e.temperature(),
            e.humidity(),
            //e.battery(),
            tuya.exposes.temperatureUnit(),
            e.enum("battery_state", ea.STATE, ["low", "middle", "high"]).withDescription("Battery State"),
            e.enum("pir_sensitivity", ea.STATE_SET, ["low", "middle", "high"]).withDescription("PIR Sensitivity"),
            e.numeric("pir_delay", ea.STATE_SET).withValueMin(30).withValueMax(120).withUnit("s"),
            e.numeric("light_sensor_time", ea.STATE_SET).withValueMin(1).withValueMax(60).withDescription("Light Sensor Sample Time"),
            e
                .numeric("detection_distance", ea.STATE_SET)
                .withValueMin(1)
                .withValueMax(500)
                .withUnit("cm")
                .withDescription("Radar Detection Distance"),
            e.numeric("static_sensitivity", ea.STATE_SET).withValueMin(1).withValueMax(10).withDescription("Static Detection Sensitivity"),
            e.numeric("detection_sensitivity", ea.STATE_SET).withValueMin(1).withValueMax(10).withDescription("Motion Detection Sensitivity"),
            e.enum("motion_detection_mode", ea.STATE_SET, ["pir_and_radar", "pir_or_radar", "only_radar"]).withDescription("Motion detection mode"),
            e.binary("indicator", ea.STATE_SET, "ON", "OFF").withDescription("LED indicator mode"),
            e
                .numeric("temperature_calibration", ea.STATE_SET)
                .withValueMin(-4.0)
                .withValueMax(4.0)
                .withValueStep(0.5)
                .withUnit("°C")
                .withDescription("Temperature Calibration"),
            e.numeric("humidity_calibration", ea.STATE_SET).withValueMin(-10).withValueMax(10).withUnit("%").withDescription("Humidity Calibration"),
            e.numeric("vibration_sensitivity", ea.STATE_SET).withValueMin(1).withValueMax(100).withDescription("Vibration Sensitivity"),
            e.numeric("vibration_delay", ea.STATE_SET).withValueMin(1).withValueMax(1440).withUnit("s").withDescription("Vibration Clear Delay Time"),
        ],
    },{
        fingerprint: [
            ...tuya.fingerprint("TS0601", ["_TZD200_bgjlfsuy", "_TZE200_bgjlfsuy"]),
            ...tuya.fingerprint("TS0202", ["_TZD200_bgjlfsuy", "_TZE200_bgjlfsuy"]),
        ],
        zigbeeModel: ["HS209Z"],
        model: "HS209Z",
        vendor: "HYSYIOT",
        description: "PIR and millimeter-wave radar human presence sensor",
        extend: [
            tuyaBase(),
            m.iasZoneAlarm({ zoneType: "occupancy", zoneAttributes: ["alarm_1", "battery_low"] }),
            m.battery(),
            tuya.modernExtend.dpBatteryState({ dp: 3, type: tuya.dataTypes.enum }),
            dpNumeric({
                name: "pir_delay",
                dp: 12,
                type: tuya.dataTypes.number,
                valueMin: 30,
                valueMax: 28800,
                valueStep: 30,
                unit: "s",
                description: "PIR occupancy keep time",
            }),
            dpNumeric({
                name: "detection_distance",
                dp: 103,
                type: tuya.dataTypes.number,
                valueMin: 1,
                valueMax: 500,
                unit: "cm",
                description: "Radar detection distance",
            }),
            dpNumeric({
                name: "static_sensitivity",
                dp: 104,
                type: tuya.dataTypes.number,
                valueMin: 1,
                valueMax: 10,
                description: "Radar static detection sensitivity",
            }),
            dpNumeric({
                name: "detection_sensitivity",
                dp: 123,
                type: tuya.dataTypes.number,
                valueMin: 1,
                valueMax: 10,
                description: "Radar motion detection sensitivity",
            }),
            dpBinary({
                name: "indicator",
                dp: 107,
                type: tuya.dataTypes.bool,
                valueOn: ["ON", true],
                valueOff: ["OFF", false],
                description: "LED indicator",
            }),
        ],
    },{
        fingerprint: tuya.fingerprint("TS0601", ["_TZE284_z5jz7wpo"]),
        model: "_TZE284_z5jz7wpo",
        vendor: "Tuya",
        description: "Ceiling fan control module",
        extend: [tuya.modernExtend.tuyaBase({ dp: true })],
        exposes: [
            e.fan().withState().withSpeed(),
            e.power_on_behavior(["off", "on", "restore"]).withAccess(ea.STATE_SET),
            exposes
                .numeric("countdown_hours", ea.STATE_SET)
                .withUnit("h")
                .withValueMin(0.25)
                .withValueMax(12)
                .withValueStep(0.25)
                .withDescription("Fan ON time in hours (15 min increments)"),
            e.enum("light_mode", ea.STATE_SET, ["none", "relay", "pos"]),
        ],
        meta: {
            tuyaDatapoints: [
                [1, "state", tuya.valueConverter.onOff],
                [
                    2,
                    "countdown_hours",
                    {
                        from: (seconds) => +(seconds / 3600).toFixed(2), // device → HA (hours with 2 decimal places)
                        to: (hours) => Math.min(43200, Math.round(hours * 3600)), // HA → device (seconds)
                    },
                ],
                [
                    3,
                    "speed",
                    {
                        from: (value) => (value + 1) * 51, // device → HA %
                        to: (value) => {
                            // Snap HA % to nearest step: 20%, 40%, 60%, 80%, 100%
                            const snappedStep = Math.max(0, Math.min(4, Math.round(value / 51) - 1));
                            return tuya.enum(snappedStep);
                        },
                    },
                ],
                [11, "power_on_behavior", tuya.valueConverterBasic.lookup({ off: tuya.enum(0), on: tuya.enum(1), restore: tuya.enum(2) })],
                [12, "light_mode", tuya.valueConverterBasic.lookup({ none: tuya.enum(0), relay: tuya.enum(1), pos: tuya.enum(2) })],
            ],
        },
    },{
        fingerprint: tuya.fingerprint("TS0601", ["_TZE284_pglpvdar", "_TZE284_4hdbt6rn"]),
        model: "TO-Q-SA1",
        vendor: "Chayo",
        description: "Zigbee energy meter (transformer clamp)",
        whiteLabel: [tuya.whitelabel("Chayo", "TOSA1-01WXJAT2A", "Smart energy meter, two wire", ["_TZE284_4hdbt6rn"])],
        extend: [
            tuya.modernExtend.tuyaBase({
                dp: true,
                queryOnConfigure: true,
                queryIntervalSeconds: 60,
            }),
        ],
        exposes: [
            e.energy(),
            e.voltage(),
            e.current(),
            e.power(),
            e.ac_frequency(),
            e.power_factor().withUnit("%"),
            e.numeric("temperature", ea.STATE).withUnit("°C").withDescription("Current temperature"),
            e
                .enum("event", ea.STATE, [
                "normal",
                "over_current_trip",
                "over_power_trip",
                "high_temp_trip",
                "over_voltage_trip",
                "under_voltage_trip",
                "over_current_alarm",
                "over_power_alarm",
                "high_temp_alarm",
                "over_voltage_alarm",
                "under_voltage_alarm",
                "remote_on",
                "remote_off",
                "manual_on",
                "manual_off",
                "leakage_trip",
                "leakage_alarm",
                "restore_default",
                "automatic_closing",
                "electricity_shortage",
                "electricity_shortage_alarm",
                "timing_switch_On",
                "timing_switch_off",
            ])
                .withDescription("Last event of the device"),
            e.enum("over_current_setting", ea.STATE_SET, ["Ignore", "Alarm"]).withDescription("Over current setting"),
            e
                .numeric("over_current_threshold", ea.STATE_SET)
                .withUnit("A")
                .withDescription("Setup the value on the device")
                .withValueMin(1)
                .withValueMax(50),
            e.enum("over_voltage_setting", ea.STATE_SET, ["Ignore", "Alarm"]).withDescription("Over voltage setting"),
            e
                .numeric("over_voltage_threshold", ea.STATE_SET)
                .withUnit("V")
                .withDescription("Setup value on the device")
                .withValueMin(240)
                .withValueMax(295),
            e.enum("under_voltage_setting", ea.STATE_SET, ["Ignore", "Alarm"]).withDescription("Under voltage setting"),
            e
                .numeric("under_voltage_threshold", ea.STATE_SET)
                .withUnit("V")
                .withDescription("Setup value on the device")
                .withValueMin(90)
                .withValueMax(220),
            e.enum("temperature_setting", ea.STATE_SET, ["Ignore", "Alarm"]).withDescription("Temperature setting"),
            e
                .numeric("temperature_threshold", ea.STATE_SET)
                .withUnit("°C")
                .withDescription("Setup value on the device")
                .withValueMin(-25)
                .withValueMax(80),
            e.enum("over_power_setting", ea.STATE_SET, ["Ignore", "Alarm"]).withDescription("Over power setting"),
            e
                .numeric("over_power_threshold", ea.STATE_SET)
                .withUnit("W")
                .withDescription("Setup value on the device")
                .withValueMin(1000)
                .withValueMax(26000),
        ],
        meta: {
            multiEndpointSkip: ["test1", "forward_electricity"],
            tuyaDatapoints: [
                [1, "energy", tuya.valueConverter.divideBy100], // Total forward energy
                [6, null, tuya.valueConverter.phaseVariant2], // Phase A
                [13, "test1", tuya.valueConverter.raw], // Remaining electricity
                [32, "ac_frequency", tuya.valueConverter.divideBy100], // Grid supply frequency
                [50, "power_factor", tuya.valueConverter.raw], // Overall power factor
                [
                    102,
                    "over_voltage_setting",
                    tuya.valueConverterBasic.lookup({
                        Ignore: tuya.enum(0),
                        Alarm: tuya.enum(1),
                    }),
                ],
                [
                    103,
                    "under_voltage_setting",
                    tuya.valueConverterBasic.lookup({
                        Ignore: tuya.enum(0),
                        Alarm: tuya.enum(1),
                    }),
                ],
                [
                    104,
                    "over_current_setting",
                    tuya.valueConverterBasic.lookup({
                        Ignore: tuya.enum(0),
                        Alarm: tuya.enum(1),
                    }),
                ],
                [
                    105,
                    "over_power_setting",
                    tuya.valueConverterBasic.lookup({
                        Ignore: tuya.enum(0),
                        Alarm: tuya.enum(1),
                    }),
                ],
                [
                    107,
                    "temperature_setting",
                    tuya.valueConverterBasic.lookup({
                        Ignore: tuya.enum(0),
                        Alarm: tuya.enum(1),
                    }),
                ],
                [
                    110,
                    "event",
                    tuya.valueConverterBasic.lookup({
                        normal: 0,
                        over_current_trip: 1,
                        over_power_trip: 2,
                        high_temp_trip: 3,
                        over_voltage_trip: 4,
                        under_voltage_trip: 5,
                        over_current_alarm: 6,
                        over_power_alarm: 7,
                        high_temp_alarm: 8,
                        over_voltage_alarm: 9,
                        under_voltage_alarm: 10,
                        remote_on: 11,
                        remote_off: 12,
                        manual_on: 13,
                        manual_off: 14,
                        leakage_trip: 15,
                        leakage_alarm: 16,
                        restore_default: 17,
                        automatic_closing: 18,
                        electricity_shortage: 19,
                        electricity_shortage_alarm: 20,
                        timing_switch_on: 21,
                        timing_switch_off: 22,
                    }),
                ],
                [114, "over_current_threshold", tuya.valueConverter.raw],
                [115, "over_voltage_threshold", tuya.valueConverter.raw],
                [116, "under_voltage_threshold", tuya.valueConverter.raw],
                [118, "temperature_threshold", tuya.valueConverter.divideBy10],
                [119, "over_power_threshold", tuya.valueConverter.raw],
                [125, "forward_electricity", tuya.valueConverter.raw],
                [131, "temperature", tuya.valueConverter.divideBy10],
            ],
        },
    },{
        fingerprint: tuya.fingerprint("TS0601", ["_TZE204_q9xty0ad", "_TZE284_q9xty0ad"]),
        model: "_TZE204_q9xty0ad",
        vendor: "Tuya",
        description: "Ayvolt Blinds",
        extend: [tuya.modernExtend.tuyaBase({ dp: true })],
        options: [exposes.options.invert_cover()],
        exposes: [te.coverPosition(), te.motorState(), te.motorDirection()],
        meta: {
            tuyaDatapoints: [
                [
                    1,
                    "state",
                    tuya.valueConverterBasic.lookup((options) => options.invert_cover
                        ? { OPEN: tuya.enum(2), STOP: tuya.enum(1), CLOSE: tuya.enum(0) }
                        : { OPEN: tuya.enum(0), STOP: tuya.enum(1), CLOSE: tuya.enum(2) }),
                ],
                [
                    3,
                    "motor_state",
                    tuya.valueConverterBasic.lookup((options) => options.invert_cover ? { opening: tuya.enum(1), closing: tuya.enum(0) } : { opening: tuya.enum(0), closing: tuya.enum(1) }),
                ],
                [
                    8,
                    null,
                    {
                        from: (v, meta, options, publish) => {
                            return {
                                position: tuya.valueConverter.coverPosition.from(v, meta, options, publish),
                            };
                        },
                    },
                ],
                [9, "position", tuya.valueConverter.coverPosition],
                [11, "motor_direction", tuya.valueConverter.tubularMotorDirection],
            ],
        },
    },{
        fingerprint: tuya.fingerprint("TS011F", ["_TZ3000_qiutut5y"]),
        model: "TS011F_quad_power1",
        vendor: "Tuya",
        description: "Switch with 4 gangs",
        extend: [
            m.deviceEndpoints({ endpoints: { "1": 1, "2": 2, "3": 3, "4": 4 } }),
            m.onOff({ powerOnBehavior: false, endpointNames: ["1", "2", "3", "4"] }),
        ],
    },{
        fingerprint: tuya.fingerprint("TS0601", ["_TZE204_3regm3h6", "_TZE204_0hcjew5p", "_TZE204_6vwfjkcj", "_TZE284_3regm3h6", "_TZE204_ouy7vpm1"]),
        model: "_TZE204_3regm3h6",
        vendor: "Tuya",
        description: "Smart thermostat for electric radiator with pilot wire",
        extend: [tuya.modernExtend.tuyaBase({ dp: true, timeStart: "1970" })],
        whiteLabel: [
            tuya.whitelabel("THALEOS", "TH-P1Z", "Smart thermostat for electric heater", ["_TZE204_0hcjew5p"]),
            tuya.whitelabel("RKHK", "TH-P0Z", "Smart thermostat for electric heater", ["_TZE204_6vwfjkcj"]),
            tuya.whitelabel("MAZDA", "MZTE1Z", "Smart thermostat for electric radiator with pilot wire", ["_TZE204_ouy7vpm1"]),
        ],
        exposes: [
            e.binary("state", ea.STATE_SET, "ON", "OFF").withDescription("Turn the heater on or off").withCategory("config"),
            e.child_lock(),
            e
                .climate()
                .withSetpoint("current_heating_setpoint", 5, 35, 0.5, ea.STATE_SET)
                .withLocalTemperature(ea.STATE)
                .withLocalTemperatureCalibration(-9, 9, 1, ea.STATE_SET)
                .withSystemMode(["off", "heat"], ea.STATE)
                .withPreset(["comfort", "eco", "antifrost", "off", "comfort_1", "comfort_2", "program", "manual"]),
            e
                .enum("mode", ea.STATE, ["comfort", "eco", "antifrost", "off", "comfort_1", "comfort_2", "program", "manual"])
                .withDescription("Current running mode")
                .withCategory("diagnostic"),
            e
                .binary("radiators_without_integrated_regulation", ea.STATE_SET, "ON", "OFF")
                .withDescription("Enable this for radiator without integrated regulation. OFF if Comfort, Eco and Antifrost temperatures can be defined on the radiator. ON if the radiator has no integrated regulation (i.e define temperatures on the thermostat).")
                .withCategory("config"),
            e
                .numeric("comfort_temperature", ea.STATE_SET)
                .withUnit("  C")
                .withValueMin(5)
                .withValueMax(35)
                .withValueStep(0.5)
                .withDescription("Set comfort temperature")
                .withCategory("config"),
            e
                .numeric("eco_temperature", ea.STATE_SET)
                .withUnit("  C")
                .withValueMin(5)
                .withValueMax(30)
                .withValueStep(0.5)
                .withDescription("Set ECO temperature")
                .withCategory("config"),
            e
                .numeric("antifrost_temperature", ea.STATE_SET)
                .withUnit("  C")
                .withValueMin(5)
                .withValueMax(15)
                .withValueStep(0.5)
                .withDescription("Set antifrost temperature")
                .withCategory("config"),
            e
                .numeric("temperature_sensibility", ea.STATE_SET)
                .withUnit("  C")
                .withValueMin(0.5)
                .withValueMax(5)
                .withValueStep(0.5)
                .withDescription("Set thermostat sensitivity")
                .withCategory("config"),
            e.binary("antifrost", ea.STATE_SET, "ON", "OFF").withDescription("Enable antifrost protection feature").withCategory("config"),
            e
                .binary("window_detection", ea.STATE_SET, "ON", "OFF")
                .withLabel("Open window detection")
                .withDescription("Enable / Disable open window detection feature")
                .withCategory("config"),
            e.enum("window", ea.STATE, ["close", "open"]).withDescription("Indicates if window is open").withCategory("diagnostic"),
            e.power(),
            e.voltage(),
            e.current(),
            e.energy(),
            e.numeric("energy_today", ea.STATE).withUnit("kWh").withDescription("Energy consumed today"),
            e.numeric("energy_yesterday", ea.STATE).withUnit("kWh").withDescription("Energy consumed yesterday"),
            e
                .enum("device_mode_type", ea.STATE, ["four", "six", "switch"])
                .withDescription("Indicates the actual pilot wire mode of the thermostat")
                .withCategory("diagnostic"),
        ],
        meta: {
            tuyaDatapoints: [
                [1, "state", tuya.valueConverter.onOff],
                [1, "system_mode", tuya.valueConverterBasic.lookup({ heat: true, off: false })],
                [
                    2,
                    "mode",
                    tuya.valueConverterBasic.lookup({
                        comfort: tuya.enum(0),
                        eco: tuya.enum(1),
                        antifrost: tuya.enum(2),
                        off: tuya.enum(3),
                        comfort_1: tuya.enum(4),
                        comfort_2: tuya.enum(5),
                        program: tuya.enum(6),
                        manual: tuya.enum(7),
                    }),
                ],
                [
                    2,
                    "preset",
                    tuya.valueConverterBasic.lookup({
                        comfort: tuya.enum(0),
                        eco: tuya.enum(1),
                        antifrost: tuya.enum(2),
                        off: tuya.enum(3),
                        comfort_1: tuya.enum(4),
                        comfort_2: tuya.enum(5),
                        program: tuya.enum(6),
                        manual: tuya.enum(7),
                    }),
                ],
                [11, "power", tuya.valueConverter.divideBy10],
                [16, "local_temperature", tuya.valueConverter.divideBy10],
                [
                    17,
                    "window",
                    tuya.valueConverterBasic.lookup({
                        close: tuya.enum(0),
                        open: tuya.enum(1),
                    }),
                ],
                [19, "local_temperature_calibration", tuya.valueConverter.raw],
                [20, "fault", tuya.valueConverter.raw],
                [29, "window_detection", tuya.valueConverter.onOff],
                [39, "child_lock", tuya.valueConverter.lockUnlock],
                [50, "current_heating_setpoint", tuya.valueConverter.divideBy10],
                [101, "voltage", tuya.valueConverter.divideBy10],
                [102, "current", tuya.valueConverter.divideBy1000],
                [103, "temperature_sensibility", tuya.valueConverter.divideBy10],
                [104, "energy_today", tuya.valueConverter.divideBy10],
                [105, "energy_yesterday", tuya.valueConverter.divideBy10],
                [
                    106,
                    "device_mode_type",
                    tuya.valueConverterBasic.lookup({
                        four: tuya.enum(0),
                        six: tuya.enum(1),
                        switch: tuya.enum(2),
                    }),
                ],
                [107, "energy", tuya.valueConverter.divideBy10],
                [108, "week_program_1", tuya.valueConverter.raw],
                [109, "week_program_2", tuya.valueConverter.raw],
                [110, "week_program_3", tuya.valueConverter.raw],
                [111, "week_program_4", tuya.valueConverter.raw],
                [112, "week_program_5", tuya.valueConverter.raw],
                [113, "week_program_6", tuya.valueConverter.raw],
                [114, "week_program_7", tuya.valueConverter.raw],
                [115, "set_temp_switch", tuya.valueConverter.onOff],
                [115, "radiators_without_integrated_regulation", tuya.valueConverter.onOff],
                [116, "antifrost", tuya.valueConverter.onOff],
                [117, "eco_temperature", tuya.valueConverter.divideBy10],
                [118, "comfort_temperature", tuya.valueConverter.divideBy10],
                [119, "antifrost_temperature", tuya.valueConverter.divideBy10],
                [120, "light", tuya.valueConverter.raw],
            ],
        },
    },{
        fingerprint: tuya.fingerprint("TS0601", ["_TZE204_ilzkxrav"]),
        model: "TWC-R01",
        vendor: "THALEOS",
        description: "Smart thermostat for electric heater with pilot wire",
        extend: [tuya.modernExtend.tuyaBase({ dp: true })],
        exposes: [
            e.pilot_wire_mode(["comfort", "eco", "antifrost", "off", "comfort_1", "comfort_2"]), // Not using climate here because setpoint is not supported
            e.local_temperature(),
            e
                .numeric("local_temperature_calibration", ea.STATE_SET)
                .withUnit("°C")
                .withValueMin(-8)
                .withValueMax(8)
                .withValueStep(0.5)
                .withDescription("Set temperature calibration"),
            e.binary("eco_mode", ea.STATE_SET, "ON", "OFF").withDescription("Enables/disables the weekly program."),
            e.open_window(),
            e.open_window_temperature(),
            e.power(),
            e.voltage(),
            e.current(),
            e.energy(),
            e.numeric("energy_today", ea.STATE).withUnit("kWh").withDescription("Energy consumed today"),
            e.numeric("energy_yesterday", ea.STATE).withUnit("kWh").withDescription("Energy consumed yesterday"),
            e.binary("device_mode_type", ea.STATE_SET, "ON", "OFF").withDescription("Set pilot wire mode to 6 modes (includes comfort 1 & 2)."),
        ],
        meta: {
            tuyaDatapoints: [
                [
                    2,
                    "pilot_wire_mode",
                    tuya.valueConverterBasic.lookup({
                        comfort: tuya.enum(0),
                        eco: tuya.enum(1),
                        antifrost: tuya.enum(2),
                        off: tuya.enum(3),
                        comfort_1: tuya.enum(4),
                        comfort_2: tuya.enum(5),
                    }),
                ],
                [11, "power", tuya.valueConverter.divideBy10],
                [16, "local_temperature", tuya.valueConverter.divideBy10],
                [19, "local_temperature_calibration", tuya.valueConverter.raw],
                [20, "fault", tuya.valueConverter.raw],
                [40, "eco_mode", tuya.valueConverter.onOff],
                [101, "week_program", tuya.valueConverter.raw],
                [102, "work_state", tuya.valueConverter.raw],
                [103, "week_program_1", tuya.valueConverter.raw],
                [104, "week_program_2", tuya.valueConverter.raw],
                [105, "week_program_3", tuya.valueConverter.raw],
                [106, "week_program_4", tuya.valueConverter.raw],
                [107, "week_program_5", tuya.valueConverter.raw],
                [108, "week_program_6", tuya.valueConverter.raw],
                [109, "week_program_7", tuya.valueConverter.raw],
                [110, "open_window", tuya.valueConverter.onOff],
                [111, "open_window_temperature", tuya.valueConverter.raw],
                [112, "window_time", tuya.valueConverter.raw],
                [113, "window_timeout", tuya.valueConverter.raw],
                [114, "device_mode_type", tuya.valueConverter.onOff],
                [115, "voltage", tuya.valueConverter.divideBy10],
                [116, "current", tuya.valueConverter.divideBy10],
                [117, "energy", tuya.valueConverter.divideBy10],
                [119, "energy_today", tuya.valueConverter.divideBy10],
                [120, "energy_yesterday", tuya.valueConverter.divideBy10],
            ],
        },
    },{
        fingerprint: tuya.fingerprint("TS0601", ["_TZE284_r3szw0xr"]),
        model: "TS0601_cover_11",
        vendor: "Tuya",
        description: "Cover motor",
        extend: [tuya.modernExtend.tuyaBase({ dp: true })],
        exposes: [
            te.coverPosition(),
            e.enum("dot_mode", ea.STATE_SET, ["single", "multi"]).withDescription("Dot mode"), // DP 104
            e.enum("direction", ea.STATE_SET, ["normal", "reversed"]).withDescription("Motor direction"), // DP 11
            te.coverLimit(),
            e.numeric("speed", ea.STATE_SET).withValueMin(1).withValueMax(5).withDescription("Motor speed"), // DP 103
            te.motorState(),
        ],
        meta: {
            tuyaDatapoints: [
                [1, "state", tuya.valueConverter.coverAction],
                [3, "motor_state", tuya.valueConverter.motorState],
                [9, "position", tuya.valueConverter.coverPositionInverted],
                [8, "position", tuya.valueConverter.coverPositionInverted],
                [103, "speed", tuya.valueConverter.raw],
                [104, "dot_mode", tuya.valueConverterBasic.lookup({ single: tuya.enum(0), multi: tuya.enum(1) })],
                [11, "direction", tuya.valueConverterBasic.lookup({ normal: tuya.enum(0), reversed: tuya.enum(1) })],
                [16, "cover_limit", tuya.valueConverter.coverLimit], // up down delete ?
            ],
        },
    },{
        // _TZE200_mlglxwp3 is incomplete, datapoints here:
        // https://github.com/Koenkk/zigbee-herdsman-converters/pull/12014
        fingerprint: tuya.fingerprint("TS0601", ["_TZE200_mlglxwp3", "_TZE204_tgl8i2np", "_TZE284_a0hirjnh"]),
        model: "TS0601_cover_12",
        vendor: "Tuya",
        description: "Curtain motor",
        whiteLabel: [
            tuya.whitelabel("Tuya", "TS0601_cover_13", "Curtain motor", ["_TZE204_tgl8i2np"]),
            tuya.whitelabel("Tuya", "TS0601_cover_14", "Curtain motor", ["_TZE284_a0hirjnh"]),
        ],
        extend: [tuya.modernExtend.tuyaBase({ dp: true })],
        exposes: (device, options) => {
            const exps = [
                te.coverPosition(),
                te.motorDirection(),
                te.motorState(),
                e.numeric("total_time", ea.STATE).withUnit("ms").withDescription("Total running time in milliseconds"),
                e.enum("situation_set", ea.STATE_SET, ["fully_close", "fully_open"]).withDescription("Set fully open or fully close position"),
                e.text("fault", ea.STATE).withDescription("Fault details"),
            ];
            if (!device?.manufacturerName || device.manufacturerName === "_TZE200_mlglxwp3") {
                exps.push(e.battery());
            }
            if (!device || device.manufacturerName === "_TZE204_tgl8i2np") {
                exps.push(e.binary("auto_power", ea.STATE_SET, true, false));
            }
            if (!device || device.manufacturerName === "_TZE284_a0hirjnh") {
                exps.push(te.favoritePosition());
            }
            return exps;
        },
        meta: {
            tuyaDatapoints: [
                [1, "state", tuya.valueConverter.coverAction],
                [2, "position", tuya.valueConverter.coverPosition],
                [3, "position", tuya.valueConverter.coverPosition],
                [5, "motor_direction", tuya.valueConverter.tubularMotorDirection],
                [6, "auto_power", tuya.valueConverter.raw],
                [7, "motor_state", tuya.valueConverter.motorState],
                [10, "total_time", tuya.valueConverter.raw],
                [11, "situation_set", tuya.valueConverterBasic.lookup({ fully_close: tuya.enum(0), fully_open: tuya.enum(1) })],
                [12, "fault", tuya.valueConverter.raw],
                [19, "favorite_position", tuya.valueConverter.raw],
                [103, "battery", tuya.valueConverter.raw],
            ],
        },
    },{
        fingerprint: tuya.fingerprint("TS0601", ["_TZE200_bjzrowv2", "_TZE204_bjzrowv2", "_TZE284_bjzrowv2"]),
        model: "TS0601_cover_15",
        vendor: "Tuya",
        description: "Curtain motor",
        extend: [tuya.modernExtend.tuyaBase({ dp: true })],
        exposes: [
            te.coverPosition(),
            te.motorDirection(),
            te.motorState(),
            e.numeric("total_time", ea.STATE).withUnit("ms").withDescription("Total running time in milliseconds"),
            e.text("fault", ea.STATE).withDescription("Fault details"),
            e.binary("auto_power", ea.STATE_SET, true, false),
        ],
        meta: {
            tuyaDatapoints: [
                [1, "state", tuya.valueConverter.coverAction],
                [2, "position", tuya.valueConverter.coverPosition],
                [3, "position", tuya.valueConverter.coverPosition],
                [5, "motor_direction", tuya.valueConverter.tubularMotorDirection],
                [6, "auto_power", tuya.valueConverter.raw],
                [7, "motor_state", tuya.valueConverter.motorState],
                [10, "total_time", tuya.valueConverter.raw],
                [12, "fault", tuya.valueConverter.raw],
            ],
        },
    },{
        zigbeeModel: ["ZS-304Z"],
        fingerprint: tuya.fingerprint("TS0601", [
            "_TZE284_k7p2q5d9",
            "_TZE284_65gzcss7",
            "_TZE284_0ints6wl",
            "_TZE284_yzr43ayq",
            "_TZE2841000000_0ints6wl",
        ]),
        model: "ZS-300Z",
        vendor: "Arteco",
        description: "Soil moisture sensor",
        extend: [tuya.modernExtend.tuyaBase({ dp: true })],
        whiteLabel: [
            tuya.whitelabel("Arteco", "ZS-302Z", "Soil moisture sensor", ["_TZE284_65gzcss7"]),
            { model: "ZS-304Z", fingerprint: [{ manufacturerName: "_TZE284_0ints6wl" }, { manufacturerName: "_TZE284_yzr43ayq" }, { modelID: "ZS-304Z" }] },
        ],
        exposes: [
            e.soil_moisture(),
            tuya.exposes.soilCalibration(),
            e
                .binary("soil_moisture_warning", ea.STATE, true, false)
                .withDescription("True when soil moisture is below the configured warning threshold")
                .withCategory("diagnostic"),
            e
                .numeric("soil_moisture_warning_threshold", ea.STATE_SET)
                .withValueMin(0)
                .withValueMax(100)
                .withValueStep(1)
                .withUnit("%")
                .withDescription("Soil moisture percentage below which the soil moisture warning activates")
                .withCategory("config"),
            tuya.exposes.soilSampling(),
            e.temperature(),
            tuya.exposes.temperatureCalibration(),
            e.humidity(),
            tuya.exposes.humidityCalibration(),
            e.illuminance(),
            e
                .numeric("illuminance_calibration", ea.STATE_SET)
                .withValueMin(0)
                .withValueMax(100)
                .withValueStep(1)
                .withUnit("lx")
                .withDescription("Illuminance calibration"),
            e.enum("water_warning", ea.STATE, ["none", "alarm"]).withDescription("Water shortage warning").withCategory("diagnostic"),
            e
                .enum("battery_state", ea.STATE, ["low", "middle", "high"])
                .withDescription("low: 16.67%, middle:16.68-83.33%, high: 83.34-100%")
                .withCategory("diagnostic"),
        ],
        meta: {
            tuyaDatapoints: [
                [3, "soil_moisture", tuya.valueConverter.raw],
                [5, "temperature", tuya.valueConverter.divideBy10],
                [14, "battery_state", tuya.valueConverterBasic.lookup({ low: tuya.enum(0), middle: tuya.enum(1), high: tuya.enum(2) })],
                [101, "humidity", tuya.valueConverter.raw],
                [102, "illuminance", tuya.valueConverter.raw],
                [103, "soil_sampling", tuya.valueConverter.raw],
                [104, "soil_calibration", tuya.valueConverter.twosComplement8Bit],
                [105, "humidity_calibration", tuya.valueConverter.twosComplement8Bit],
                [106, "illuminance_calibration", tuya.valueConverter.multiplyBy10],
                [107, "temperature_calibration", tuya.valueConverter.twosComplement8BitScaled10x],
                // DP 110 is asymmetric: device reports the warning state, but setting it configures the threshold.
                // First entry is used for incoming reports, the second one for setting.
                [110, "soil_moisture_warning", { from: tuya.valueConverter.raw.from }],
                [110, "soil_moisture_warning_threshold", { to: tuya.valueConverter.raw.to }],
                [111, "water_warning", tuya.valueConverterBasic.lookup({ none: tuya.enum(0), alarm: tuya.enum(1) })],
            ],
        },
    },{
        fingerprint: tuya.fingerprint("TS0049", ["_TZ3000_kz1anoi8"]),
        model: "HZ-WT02",
        vendor: "Haozee",
        description: "Water valve",
        toZigbee: [tzLocal.ts0049_countdown],
        fromZigbee: [fzLocal.ts0049_countdown],
        extend: [
            m.battery(),
            m.onOff({ powerOnBehavior: false }),
            m.deviceAddCustomCluster("manuSpecificTuyaE001", {
                name: "manuSpecificTuyaE001",
                ID: 0xe001,
                attributes: {},
                commands: {
                    setCountdown: {
                        name: "setCountdown",
                        ID: 0xfe,
                        parameters: [{ name: "data", type: 1008 }],
                    },
                },
                commandsResponse: {},
            }),
        ],
        exposes: [
            e
                .numeric("water_countdown", ea.STATE_SET)
                .withValueMin(1)
                .withValueMax(1440)
                .withValueStep(1)
                .withUnit("minute")
                .withDescription("Watering countdown to turn device off after a certain time"),
        ],
    },{
        // Same hardware family as the F3-Pro, but a different firmware:
        // - the datapoint numbering is shifted (relays on 24-27 instead of 121-124),
        // - datapoint reports arrive with EF00 command 0x0A (`commandDataReportAlt`),
        // - the weather reply has to echo the sequence of the request (`requestSequence`),
        // - on-screen labels are plain UTF-8, not hex encoded UTF-16BE.
        // This layout shows four relays, two scenes, four lights and four covers.
        fingerprint: tuya.fingerprint("TS0601", ["_TZE284_0or4eirj"]),
        model: "07P4",
        vendor: "Tuya",
        description: "Smart panel, 4-gang switch with scene, dimmer and curtain control",
        extend: [
            tuya.modernExtend.tuyaWeatherForecast({
                includeCurrentWeather: true,
                numberOfForecastDays: 3,
                correctForNegativeValues: false,
                weatherConditionMap: tuya.F3ProTuyaWeatherCondition,
                replyFormat: "requestSequence",
            }),
            tuya.modernExtend.tuyaBase({
                dp: true,
                forceTimeUpdates: true, // the clock resets to 00:00 after a power cut
                queryOnConfigure: true,
                timeStart: "1970",
            }),
        ],
        endpoint: (device) => {
            return { l1: 1, l2: 1, l3: 1, l4: 1 };
        },
        exposes: [
            tuya.exposes.switch().withEndpoint("l1"),
            tuya.exposes.switch().withEndpoint("l2"),
            tuya.exposes.switch().withEndpoint("l3"),
            tuya.exposes.switch().withEndpoint("l4"),
            e.power_on_behavior(["off", "on", "previous"]).withEndpoint("l1"),
            e.power_on_behavior(["off", "on", "previous"]).withEndpoint("l2"),
            e.power_on_behavior(["off", "on", "previous"]).withEndpoint("l3"),
            e.power_on_behavior(["off", "on", "previous"]).withEndpoint("l4"),
            e.text("switch_name", ea.STATE_SET).withEndpoint("l1").withDescription("Name for Switch 1"),
            e.text("switch_name", ea.STATE_SET).withEndpoint("l2").withDescription("Name for Switch 2"),
            e.text("switch_name", ea.STATE_SET).withEndpoint("l3").withDescription("Name for Switch 3"),
            e.text("switch_name", ea.STATE_SET).withEndpoint("l4").withDescription("Name for Switch 4"),
            e.text("scene_name", ea.STATE_SET).withEndpoint("l1").withDescription("Name for Scene 1"),
            e.text("scene_name", ea.STATE_SET).withEndpoint("l2").withDescription("Name for Scene 2"),
            e.text("scene_name", ea.STATE_SET).withEndpoint("l3").withDescription("Name for Scene 3"),
            e.text("scene_name", ea.STATE_SET).withEndpoint("l4").withDescription("Name for Scene 4"),
            e.text("led_switch_name", ea.STATE_SET).withEndpoint("l1").withDescription("Name for LED Switch 1"),
            e.text("led_switch_name", ea.STATE_SET).withEndpoint("l2").withDescription("Name for LED Switch 2"),
            e.text("led_switch_name", ea.STATE_SET).withEndpoint("l3").withDescription("Name for LED Switch 3"),
            e.text("led_switch_name", ea.STATE_SET).withEndpoint("l4").withDescription("Name for LED Switch 4"),
            e.text("cover_name", ea.STATE_SET).withEndpoint("l1").withDescription("Name for Cover 1"),
            e.text("cover_name", ea.STATE_SET).withEndpoint("l2").withDescription("Name for Cover 2"),
            e.text("cover_name", ea.STATE_SET).withEndpoint("l3").withDescription("Name for Cover 3"),
            e.text("cover_name", ea.STATE_SET).withEndpoint("l4").withDescription("Name for Cover 4"),
            e.action(["scene_1", "scene_2", "scene_3", "scene_4", "scene_5", "scene_6", "scene_7", "scene_8"]),
            e.binary("led_switch", ea.ALL, "ON", "OFF").withEndpoint("l1").withDescription("Switch of LED 1"),
            e.numeric("led_warm", ea.STATE_SET).withEndpoint("l1").withDescription("Color temperature of LED 1").withValueMin(1).withValueMax(100),
            e.numeric("led_bright", ea.STATE_SET).withEndpoint("l1").withDescription("Brightness of LED 1").withValueMin(1).withValueMax(100),
            e.binary("led_switch", ea.ALL, "ON", "OFF").withEndpoint("l2").withDescription("Switch of LED 2"),
            e.numeric("led_warm", ea.STATE_SET).withEndpoint("l2").withDescription("Color temperature of LED 2").withValueMin(1).withValueMax(100),
            e.numeric("led_bright", ea.STATE_SET).withEndpoint("l2").withDescription("Brightness of LED 2").withValueMin(1).withValueMax(100),
            e.binary("led_switch", ea.ALL, "ON", "OFF").withEndpoint("l3").withDescription("Switch of LED 3"),
            e.numeric("led_warm", ea.STATE_SET).withEndpoint("l3").withDescription("Color temperature of LED 3").withValueMin(1).withValueMax(100),
            e.numeric("led_bright", ea.STATE_SET).withEndpoint("l3").withDescription("Brightness of LED 3").withValueMin(1).withValueMax(100),
            e.binary("led_switch", ea.ALL, "ON", "OFF").withEndpoint("l4").withDescription("Switch of LED 4"),
            e.numeric("led_warm", ea.STATE_SET).withEndpoint("l4").withDescription("Color temperature of LED 4").withValueMin(1).withValueMax(100),
            e.numeric("led_bright", ea.STATE_SET).withEndpoint("l4").withDescription("Brightness of LED 4").withValueMin(1).withValueMax(100),
            e.enum("cover_state", ea.STATE_SET, ["open", "stop", "close"]).withEndpoint("l1").withDescription("State of Cover 1"),
            e
                .numeric("cover_position", ea.STATE_SET)
                .withEndpoint("l1")
                .withDescription("Position of Cover 1")
                .withUnit("%")
                .withValueMin(0)
                .withValueMax(100),
            e.enum("cover_state", ea.STATE_SET, ["open", "stop", "close"]).withEndpoint("l2").withDescription("State of Cover 2"),
            e
                .numeric("cover_position", ea.STATE_SET)
                .withEndpoint("l2")
                .withDescription("Position of Cover 2")
                .withUnit("%")
                .withValueMin(0)
                .withValueMax(100),
            e.enum("cover_state", ea.STATE_SET, ["open", "stop", "close"]).withEndpoint("l3").withDescription("State of Cover 3"),
            e
                .numeric("cover_position", ea.STATE_SET)
                .withEndpoint("l3")
                .withDescription("Position of Cover 3")
                .withUnit("%")
                .withValueMin(0)
                .withValueMax(100),
            e.enum("cover_state", ea.STATE_SET, ["open", "stop", "close"]).withEndpoint("l4").withDescription("State of Cover 4"),
            e
                .numeric("cover_position", ea.STATE_SET)
                .withEndpoint("l4")
                .withDescription("Position of Cover 4")
                .withUnit("%")
                .withValueMin(0)
                .withValueMax(100),
            e.numeric("temperature_0", ea.STATE_SET).withValueMin(-65).withValueMax(99).withUnit("°C").withDescription("Current temperature"),
            e.numeric("humidity_0", ea.STATE_SET).withValueMin(0).withValueMax(100).withUnit("%").withDescription("Current humidity"),
            e.enum("condition_0", ea.STATE_SET, Object.keys(tuya.F3ProTuyaWeatherCondition)).withDescription("Current weather condition"),
        ],
        meta: {
            multiEndpoint: true,
            tuyaDatapoints: [
                [1, "action", tuya.valueConverter.static("scene_1")],
                [2, "action", tuya.valueConverter.static("scene_2")],
                [3, "action", tuya.valueConverter.static("scene_3")],
                [4, "action", tuya.valueConverter.static("scene_4")],
                [5, "action", tuya.valueConverter.static("scene_5")],
                [6, "action", tuya.valueConverter.static("scene_6")],
                [7, "action", tuya.valueConverter.static("scene_7")],
                [8, "action", tuya.valueConverter.static("scene_8")],
                [24, "state_l1", tuya.valueConverter.onOff],
                [25, "state_l2", tuya.valueConverter.onOff],
                [26, "state_l3", tuya.valueConverter.onOff],
                [27, "state_l4", tuya.valueConverter.onOff],
                [39, "power_on_behavior_l1", tuya.valueConverter.powerOnBehaviorEnum],
                [40, "power_on_behavior_l2", tuya.valueConverter.powerOnBehaviorEnum],
                [41, "power_on_behavior_l3", tuya.valueConverter.powerOnBehaviorEnum],
                [42, "power_on_behavior_l4", tuya.valueConverter.powerOnBehaviorEnum],
                [103, "switch_name_l1", tuya.valueConverter.utf8String],
                [104, "switch_name_l2", tuya.valueConverter.utf8String],
                [105, "switch_name_l3", tuya.valueConverter.utf8String],
                [106, "switch_name_l4", tuya.valueConverter.utf8String],
                [107, "scene_name_l1", tuya.valueConverter.utf8String],
                [108, "scene_name_l2", tuya.valueConverter.utf8String],
                [109, "scene_name_l3", tuya.valueConverter.utf8String],
                [110, "scene_name_l4", tuya.valueConverter.utf8String],
                [111, "led_switch_name_l1", tuya.valueConverter.utf8String],
                [112, "led_switch_name_l2", tuya.valueConverter.utf8String],
                [113, "led_switch_name_l3", tuya.valueConverter.utf8String],
                [114, "led_switch_name_l4", tuya.valueConverter.utf8String],
                [115, "cover_name_l1", tuya.valueConverter.utf8String],
                [116, "cover_name_l2", tuya.valueConverter.utf8String],
                [117, "cover_name_l3", tuya.valueConverter.utf8String],
                [118, "cover_name_l4", tuya.valueConverter.utf8String],
                [119, "cover_state_l1", tuya.valueConverterBasic.lookup({ open: tuya.enum(0), stop: tuya.enum(1), close: tuya.enum(2) })],
                [120, "cover_state_l2", tuya.valueConverterBasic.lookup({ open: tuya.enum(0), stop: tuya.enum(1), close: tuya.enum(2) })],
                [121, "cover_state_l3", tuya.valueConverterBasic.lookup({ open: tuya.enum(0), stop: tuya.enum(1), close: tuya.enum(2) })],
                [122, "cover_state_l4", tuya.valueConverterBasic.lookup({ open: tuya.enum(0), stop: tuya.enum(1), close: tuya.enum(2) })],
                [123, "led_switch_l1", tuya.valueConverter.onOff],
                [124, "led_switch_l2", tuya.valueConverter.onOff],
                [125, "led_switch_l3", tuya.valueConverter.onOff],
                [126, "led_switch_l4", tuya.valueConverter.onOff],
                [127, "led_bright_l1", tuya.valueConverter.raw],
                [128, "led_bright_l2", tuya.valueConverter.raw],
                [129, "led_bright_l3", tuya.valueConverter.raw],
                [130, "led_bright_l4", tuya.valueConverter.raw],
                [131, "led_warm_l1", tuya.valueConverter.raw],
                [132, "led_warm_l2", tuya.valueConverter.raw],
                [133, "led_warm_l3", tuya.valueConverter.raw],
                [134, "led_warm_l4", tuya.valueConverter.raw],
                [135, "cover_position_l1", tuya.valueConverter.raw],
                [136, "cover_position_l2", tuya.valueConverter.raw],
                [137, "cover_position_l3", tuya.valueConverter.raw],
                [138, "cover_position_l4", tuya.valueConverter.raw],
            ],
        },
    },{
        fingerprint: tuya.fingerprint("TS0601", ["_TZE284_7zazvlyn", "_TZE284_idn2htgu"]),
        model: "F3-Pro",
        vendor: "Tuya",
        description: "Smart panel, 4-gang switch with scene, dimmer, and curtain control",
        extend: [
            tuya.modernExtend.tuyaWeatherForecast({
                includeCurrentWeather: true,
                numberOfForecastDays: 3,
                correctForNegativeValues: false,
                weatherConditionMap: tuya.F3ProTuyaWeatherCondition,
            }),
            tuya.modernExtend.tuyaBase({
                dp: true,
                forceTimeUpdates: true,
                queryOnConfigure: true,
                timeStart: "1970", // needed else date/time doesn't sync with z2m > 2.6.2
            }),
        ],
        endpoint: (device) => {
            return { l1: 1, l2: 1, l3: 1, l4: 1, l5: 1, l6: 1, l7: 1, l8: 1 };
        },
        exposes: [
            e.binary("backlight_switch", ea.STATE_SET, "ON", "OFF").withDescription("Panel screen on/off"),
            tuya.exposes.switch().withEndpoint("l1"),
            tuya.exposes.switch().withEndpoint("l2"),
            tuya.exposes.switch().withEndpoint("l3"),
            tuya.exposes.switch().withEndpoint("l4"),
            e.text("switch_name", ea.STATE_SET).withEndpoint("l1").withDescription("Name for Switch 1"),
            e.text("switch_name", ea.STATE_SET).withEndpoint("l2").withDescription("Name for Switch 2"),
            e.text("switch_name", ea.STATE_SET).withEndpoint("l3").withDescription("Name for Switch 3"),
            e.text("switch_name", ea.STATE_SET).withEndpoint("l4").withDescription("Name for Switch 4"),
            e.text("scene_name", ea.STATE_SET).withEndpoint("l1").withDescription("Name for Scene 1"),
            e.text("scene_name", ea.STATE_SET).withEndpoint("l2").withDescription("Name for Scene 2"),
            e.text("scene_name", ea.STATE_SET).withEndpoint("l3").withDescription("Name for Scene 3"),
            e.text("scene_name", ea.STATE_SET).withEndpoint("l4").withDescription("Name for Scene 4"),
            e.text("scene_name", ea.STATE_SET).withEndpoint("l5").withDescription("Name for Scene 5"),
            e.text("scene_name", ea.STATE_SET).withEndpoint("l6").withDescription("Name for Scene 6"),
            e.text("scene_name", ea.STATE_SET).withEndpoint("l7").withDescription("Name for Scene 7"),
            e.text("scene_name", ea.STATE_SET).withEndpoint("l8").withDescription("Name for Scene 8"),
            e.text("cover_name", ea.STATE_SET).withEndpoint("l1").withDescription("Name for Cover 1"),
            e.text("cover_name", ea.STATE_SET).withEndpoint("l2").withDescription("Name for Cover 2"),
            e.text("cover_name", ea.STATE_SET).withEndpoint("l3").withDescription("Name for Cover 3"),
            e.text("cover_name", ea.STATE_SET).withEndpoint("l4").withDescription("Name for Cover 4"),
            e.text("led_switch_name", ea.STATE_SET).withEndpoint("l1").withDescription("Name for LED Switch 1"),
            e.text("led_switch_name", ea.STATE_SET).withEndpoint("l2").withDescription("Name for LED Switch 2"),
            e.text("led_switch_name", ea.STATE_SET).withEndpoint("l3").withDescription("Name for LED Switch 3"),
            e.text("led_switch_name", ea.STATE_SET).withEndpoint("l4").withDescription("Name for LED Switch 4"),
            e.action(["scene_1", "scene_2", "scene_3", "scene_4", "scene_5", "scene_6", "scene_7", "scene_8"]),
            e.binary("led_switch", ea.ALL, "ON", "OFF").withEndpoint("l1").withDescription("Switch of LED 1"),
            e.numeric("led_warm", ea.STATE_SET).withEndpoint("l1").withDescription("Color temperature of LED 1").withValueMin(1).withValueMax(100),
            e.numeric("led_bright", ea.STATE_SET).withEndpoint("l1").withDescription("Brightness of LED 1").withValueMin(1).withValueMax(100),
            e.binary("led_switch", ea.ALL, "ON", "OFF").withEndpoint("l2").withDescription("Switch of LED 2"),
            e.numeric("led_warm", ea.STATE_SET).withEndpoint("l2").withDescription("Color temperature of LED 2").withValueMin(1).withValueMax(100),
            e.numeric("led_bright", ea.STATE_SET).withEndpoint("l2").withDescription("Brightness of LED 2").withValueMin(1).withValueMax(100),
            e.binary("led_switch", ea.ALL, "ON", "OFF").withEndpoint("l3").withDescription("Switch of LED 3"),
            e.numeric("led_warm", ea.STATE_SET).withEndpoint("l3").withDescription("Color temperature of LED 3").withValueMin(1).withValueMax(100),
            e.numeric("led_bright", ea.STATE_SET).withEndpoint("l3").withDescription("Brightness of LED 3").withValueMin(1).withValueMax(100),
            e.binary("led_switch", ea.ALL, "ON", "OFF").withEndpoint("l4").withDescription("Switch of LED 4"),
            e.numeric("led_warm", ea.STATE_SET).withEndpoint("l4").withDescription("Color temperature of LED 4").withValueMin(1).withValueMax(100),
            e.numeric("led_bright", ea.STATE_SET).withEndpoint("l4").withDescription("Brightness of LED 4").withValueMin(1).withValueMax(100),
            e.enum("cover_state", ea.STATE_SET, ["open", "stop", "close"]).withEndpoint("l1").withDescription("State of Cover 1"),
            e
                .numeric("cover_position", ea.STATE_SET)
                .withEndpoint("l1")
                .withDescription("Position of Cover 1")
                .withUnit("%")
                .withValueMin(0)
                .withValueMax(100),
            e.enum("cover_state", ea.STATE_SET, ["open", "stop", "close"]).withEndpoint("l2").withDescription("State of Cover 2"),
            e
                .numeric("cover_position", ea.STATE_SET)
                .withEndpoint("l2")
                .withDescription("Position of Cover 2")
                .withUnit("%")
                .withValueMin(0)
                .withValueMax(100),
            e.enum("cover_state", ea.STATE_SET, ["open", "stop", "close"]).withEndpoint("l3").withDescription("State of Cover 3"),
            e
                .numeric("cover_position", ea.STATE_SET)
                .withEndpoint("l3")
                .withDescription("Position of Cover 3")
                .withUnit("%")
                .withValueMin(0)
                .withValueMax(100),
            e.enum("cover_state", ea.STATE_SET, ["open", "stop", "close"]).withEndpoint("l4").withDescription("State of Cover 4"),
            e
                .numeric("cover_position", ea.STATE_SET)
                .withEndpoint("l4")
                .withDescription("Position of Cover 4")
                .withUnit("%")
                .withValueMin(0)
                .withValueMax(100),
            e.numeric("temperature_1", ea.STATE_SET).withValueMin(-65).withValueMax(99).withDescription("Temperature").withValueStep(0.1),
            e.enum("condition_1", ea.STATE_SET, Object.keys(tuya.F3ProTuyaWeatherCondition)).withDescription("Weather condition"),
        ],
        meta: {
            multiEndpoint: true,
            tuyaDatapoints: [
                [1, "action", tuya.valueConverter.static("scene_1")],
                [2, "action", tuya.valueConverter.static("scene_2")],
                [3, "action", tuya.valueConverter.static("scene_3")],
                [4, "action", tuya.valueConverter.static("scene_4")],
                [5, "action", tuya.valueConverter.static("scene_5")],
                [6, "action", tuya.valueConverter.static("scene_6")],
                [7, "action", tuya.valueConverter.static("scene_7")],
                [8, "action", tuya.valueConverter.static("scene_8")],
                [102, "led_bright_l1", tuya.valueConverter.raw],
                [103, "led_bright_l2", tuya.valueConverter.raw],
                [105, "led_bright_l3", tuya.valueConverter.raw],
                [107, "led_bright_l4", tuya.valueConverter.raw],
                [109, "led_warm_l1", tuya.valueConverter.raw],
                [110, "led_warm_l2", tuya.valueConverter.raw],
                [111, "led_warm_l3", tuya.valueConverter.raw],
                [112, "led_warm_l4", tuya.valueConverter.raw],
                [113, "cover_position_l1", tuya.valueConverter.raw],
                [114, "cover_position_l2", tuya.valueConverter.raw],
                [115, "cover_position_l3", tuya.valueConverter.raw],
                [116, "cover_position_l4", tuya.valueConverter.raw],
                [117, "led_switch_l1", tuya.valueConverter.onOff],
                [118, "led_switch_l2", tuya.valueConverter.onOff],
                [119, "led_switch_l3", tuya.valueConverter.onOff],
                [120, "led_switch_l4", tuya.valueConverter.onOff],
                [121, "state_l1", tuya.valueConverter.onOff],
                [122, "state_l2", tuya.valueConverter.onOff],
                [123, "state_l3", tuya.valueConverter.onOff],
                [124, "state_l4", tuya.valueConverter.onOff],
                [125, "led_switch_name_l1", tuya.valueConverter.utf16BEHexString],
                [126, "led_switch_name_l2", tuya.valueConverter.utf16BEHexString],
                [127, "led_switch_name_l3", tuya.valueConverter.utf16BEHexString],
                [128, "led_switch_name_l4", tuya.valueConverter.utf16BEHexString],
                [129, "cover_name_l1", tuya.valueConverter.utf16BEHexString],
                [130, "cover_name_l2", tuya.valueConverter.utf16BEHexString],
                [131, "cover_name_l3", tuya.valueConverter.utf16BEHexString],
                [132, "cover_name_l4", tuya.valueConverter.utf16BEHexString],
                [133, "cover_state_l1", tuya.valueConverterBasic.lookup({ open: tuya.enum(0), stop: tuya.enum(1), close: tuya.enum(2) })],
                [134, "cover_state_l2", tuya.valueConverterBasic.lookup({ open: tuya.enum(0), stop: tuya.enum(1), close: tuya.enum(2) })],
                [135, "cover_state_l3", tuya.valueConverterBasic.lookup({ open: tuya.enum(0), stop: tuya.enum(1), close: tuya.enum(2) })],
                [136, "cover_state_l4", tuya.valueConverterBasic.lookup({ open: tuya.enum(0), stop: tuya.enum(1), close: tuya.enum(2) })],
                [137, "switch_name_l1", tuya.valueConverter.utf16BEHexString],
                [138, "switch_name_l2", tuya.valueConverter.utf16BEHexString],
                [139, "switch_name_l3", tuya.valueConverter.utf16BEHexString],
                [140, "switch_name_l4", tuya.valueConverter.utf16BEHexString],
                [141, "scene_name_l1", tuya.valueConverter.utf16BEHexString],
                [142, "scene_name_l2", tuya.valueConverter.utf16BEHexString],
                [143, "scene_name_l3", tuya.valueConverter.utf16BEHexString],
                [144, "scene_name_l4", tuya.valueConverter.utf16BEHexString],
                [145, "scene_name_l5", tuya.valueConverter.utf16BEHexString],
                [146, "scene_name_l6", tuya.valueConverter.utf16BEHexString],
                [147, "scene_name_l7", tuya.valueConverter.utf16BEHexString],
                [148, "scene_name_l8", tuya.valueConverter.utf16BEHexString],
                [149, "backlight_switch", tuya.valueConverter.onOff],
            ],
        },
    },{
        fingerprint: tuya.fingerprint("TS0601", ["_TZE284_5m4nchbm"]),
        model: "SMKG-2KNL-SD",
        vendor: "Tuya",
        description: "Smart leakage protector 63a with leakage monitoring",
        extend: [tuya.modernExtend.tuyaBase({ dp: true })],
        exposes: [
            e.switch().setAccess("state", ea.STATE_SET),
            e.voltage(),
            e.current(),
            e.power(),
            e.energy(),
            e.temperature(),
            te.leakageCurrent(),
            e.numeric("over_voltage_threshold", ea.STATE_SET).withUnit("V").withValueMin(220).withValueMax(265),
            e.numeric("under_voltage_threshold", ea.STATE_SET).withUnit("V").withValueMin(76).withValueMax(240),
            e.numeric("over_current_threshold", ea.STATE_SET).withUnit("A").withValueMin(1).withValueMax(63),
            e.numeric("leakage_threshold", ea.STATE_SET).withUnit("mA").withValueMin(10).withValueMax(100),
            e.numeric("temp_threshold", ea.STATE_SET).withUnit("°C").withValueMin(40).withValueMax(150),
            te.circuitBreakerFaults(),
        ],
        meta: {
            tuyaDatapoints: [
                [1, "state", tuya.valueConverter.onOff],
                [20, "voltage", tuya.valueConverter.divideBy10],
                [18, "current", tuya.valueConverter.divideBy100],
                [19, "power", tuya.valueConverter.divideBy10],
                [17, "energy", tuya.valueConverter.divideBy100],
                [47, "temperature", tuya.valueConverter.raw],
                [53, "leakage_current", tuya.valueConverter.raw],
                [41, "leakage_threshold", tuya.valueConverter.raw],
                [42, "over_voltage_threshold", tuya.valueConverter.raw],
                [43, "under_voltage_threshold", tuya.valueConverter.raw],
                [44, "over_current_threshold", tuya.valueConverter.raw],
                [45, "temp_threshold", tuya.valueConverter.raw],
                [9, "faults", tuya.valueConverter.circuitBreakerFaults],
            ],
        },
    },{
        fingerprint: tuya.fingerprint("TS0601", ["_TZE204_mvtclclq", "_TZE284_mvtclclq"]),
        model: "DS-1450WN",
        vendor: "Tuya",
        description: "Smart Zigbee Switch with power monitoring",
        extend: [tuya.modernExtend.tuyaBase({ dp: true })],
        exposes: [
            e.switch().withEndpoint("usb_a"),
            e.switch().withEndpoint("usb_c"),
            e.switch().withEndpoint("plug_1"),
            e.switch().withEndpoint("plug_2"),
            e
                .numeric("countdown_usb_a", ea.STATE_SET)
                .withLabel("USB A Countdown")
                .withValueMin(0)
                .withValueMax(86400)
                .withValueStep(1)
                .withDescription("Countdown timer for USB A")
                .withUnit("s"),
            e
                .numeric("countdown_usb_c", ea.STATE_SET)
                .withLabel("USB C Countdown")
                .withValueMin(0)
                .withValueMax(86400)
                .withValueStep(1)
                .withDescription("Countdown timer for USB C")
                .withUnit("s"),
            e
                .numeric("countdown_plug_1", ea.STATE_SET)
                .withLabel("Plug 1 Countdown")
                .withValueMin(0)
                .withValueMax(86400)
                .withValueStep(1)
                .withDescription("Countdown timer for Plug 1")
                .withUnit("s"),
            e
                .numeric("countdown_plug_2", ea.STATE_SET)
                .withLabel("Plug 2 Countdown")
                .withValueMin(0)
                .withValueMax(86400)
                .withValueStep(1)
                .withDescription("Countdown timer for Plug 2")
                .withUnit("s"),
            e.enum("relay_status", ea.STATE_SET, ["memory", "on", "off"]).withLabel("Relay Status").withDescription("Set the Relay Status"),
            e
                .binary("switch_backlight", ea.STATE_SET, "ON", "OFF")
                .withLabel("Switch Backlight")
                .withDescription("Enables/disables backlight indicator"),
            e.current(),
            e.power(),
            e.voltage(),
            e.produced_energy(),
            e.child_lock(),
        ],
        endpoint: (_) => ({
            default: 1,
            usb_a: 1,
            usb_c: 1,
            plug_1: 1,
            plug_2: 1,
        }),
        meta: {
            multiEndpoint: true,
            tuyaDatapoints: [
                [1, "state_usb_a", tuya.valueConverter.onOff],
                [2, "state_usb_c", tuya.valueConverter.onOff],
                [3, "state_plug_1", tuya.valueConverter.onOff],
                [4, "state_plug_2", tuya.valueConverter.onOff],
                [7, "countdown_usb_a", tuya.valueConverter.countdown],
                [8, "countdown_usb_c", tuya.valueConverter.countdown],
                [9, "countdown_plug_1", tuya.valueConverter.countdown],
                [10, "countdown_plug_2", tuya.valueConverter.countdown],
                [14, "relay_status", tuya.valueConverterBasic.lookup({ memory: tuya.enum(0), on: tuya.enum(1), off: tuya.enum(2) })],
                [16, "switch_backlight", tuya.valueConverter.onOff],
                [21, "current", tuya.valueConverter.divideBy10],
                [22, "power", tuya.valueConverter.divideBy10],
                [23, "voltage", tuya.valueConverter.divideBy10],
                [105, "produced_energy", tuya.valueConverter.divideBy10],
                [106, "child_lock", tuya.valueConverter.lockUnlock],
            ],
        },
    },{
        fingerprint: tuya.fingerprint("TS0601", ["_TZE204_vjpaih9f", "_TZE284_vjpaih9f"]),
        model: "TS0601_thermostat_14",
        vendor: "AVATTO",
        description: "Thermostatic radiator valve",
        extend: [tuya.modernExtend.tuyaBase({ dp: true, forceTimeUpdates: true, timeStart: "1970" })],
        exposes: [
            e
                .climate()
                .withSetpoint("current_heating_setpoint", 5, 35, 0.5, ea.STATE_SET)
                .withLocalTemperature(ea.STATE)
                .withPreset(["manual", "schedule", "eco", "comfort", "frost_protection", "holiday", "off"])
                .withSystemMode(["off", "heat", "auto"], ea.STATE_SET)
                .withRunningState(["idle", "heat"], ea.STATE)
                .withLocalTemperatureCalibration(-9.5, 9.5, 0.5, ea.STATE_SET),
            e.child_lock(),
            e.battery(),
            e.battery_low(),
            e.window_detection(),
            ...tuya.exposes.scheduleAllDays(ea.STATE_SET, "HH:MM/C HH:MM/C HH:MM/C HH:MM/C HH:MM/C HH:MM/C"),
            e.eco_temperature().withValueMin(5).withValueMax(35).withValueStep(0.5),
            e.comfort_temperature().withValueMin(5).withValueMax(35).withValueStep(0.5),
            e.holiday_temperature().withValueMin(5).withValueMax(35).withValueStep(0.5),
            e.binary("window_open", ea.STATE, "OPEN", "CLOSE"),
            e.binary("frost_protection", ea.STATE_SET, "ON", "OFF"),
            e
                .numeric("frost_protection_temperature", ea.STATE_SET)
                .withUnit("°C")
                .withValueMin(5)
                .withValueMax(15)
                .withValueStep(0.5)
                .withDescription("Frost protection: the valve opens when the room temperature falls below this value"),
            e.binary("scale_protection", ea.STATE_SET, "ON", "OFF"),
            e.numeric("error", ea.STATE).withDescription('If NTC is damaged, "Er" will be on the TRV display.'),
            e.binary("boost_heating", ea.STATE_SET, "ON", "OFF").withDescription("Boost Heating: the device will enter the boost heating mode."),
        ],
        meta: {
            tuyaDatapoints: [
                [
                    2,
                    null,
                    tuya.valueConverter.thermostatSystemModeAndPresetMap({
                        fromMap: {
                            0: { deviceMode: "manual", systemMode: "heat", preset: "manual" },
                            1: { deviceMode: "schedule", systemMode: "auto", preset: "schedule" },
                            2: { deviceMode: "eco", systemMode: "heat", preset: "eco" },
                            3: { deviceMode: "comfort", systemMode: "heat", preset: "comfort" },
                            4: { deviceMode: "frost_protection", systemMode: "heat", preset: "frost_protection" },
                            5: { deviceMode: "holiday", systemMode: "heat", preset: "holiday" },
                            6: { deviceMode: "off", systemMode: "off", preset: "off" },
                        },
                    }),
                ],
                [
                    2,
                    "preset",
                    tuya.valueConverter.thermostatSystemModeAndPresetMap({
                        toMap: {
                            manual: tuya.enum(0),
                            schedule: tuya.enum(1),
                            eco: tuya.enum(2),
                            comfort: tuya.enum(3),
                            frost_protection: tuya.enum(4),
                            holiday: tuya.enum(5),
                            off: tuya.enum(6),
                        },
                    }),
                ],
                [
                    2,
                    "system_mode",
                    tuya.valueConverter.thermostatSystemModeAndPresetMap({
                        toMap: {
                            heat: tuya.enum(0),
                            auto: tuya.enum(1),
                            off: tuya.enum(6),
                        },
                    }),
                ],
                [3, "running_state", tuya.valueConverterBasic.lookup({ idle: 0, heat: 1 })],
                [4, "current_heating_setpoint", tuya.valueConverter.divideBy10],
                [5, "local_temperature", tuya.valueConverter.divideBy10],
                [6, "battery", tuya.valueConverter.raw],
                [7, "child_lock", tuya.valueConverter.lockUnlock],
                [14, "window_detection", tuya.valueConverter.onOff],
                [15, "window_open", tuya.valueConverterBasic.lookup({ CLOSE: 0, OPEN: 1 })],
                [21, "holiday_temperature", tuya.valueConverter.divideBy10],
                [28, "schedule_monday", tuya.valueConverter.thermostatScheduleDayMultiDPWithDayNumber(1)],
                [29, "schedule_tuesday", tuya.valueConverter.thermostatScheduleDayMultiDPWithDayNumber(2)],
                [30, "schedule_wednesday", tuya.valueConverter.thermostatScheduleDayMultiDPWithDayNumber(3)],
                [31, "schedule_thursday", tuya.valueConverter.thermostatScheduleDayMultiDPWithDayNumber(4)],
                [32, "schedule_friday", tuya.valueConverter.thermostatScheduleDayMultiDPWithDayNumber(5)],
                [33, "schedule_saturday", tuya.valueConverter.thermostatScheduleDayMultiDPWithDayNumber(6)],
                [34, "schedule_sunday", tuya.valueConverter.thermostatScheduleDayMultiDPWithDayNumber(7)],
                [35, "battery_low", tuya.valueConverter.errorOrBatteryLow],
                [36, "frost_protection", tuya.valueConverter.onOff],
                [47, "local_temperature_calibration", tuya.valueConverter.divideBy10],
                [103, "eco_temperature", tuya.valueConverter.divideBy10],
                [104, "comfort_temperature", tuya.valueConverter.divideBy10],
                [105, "frost_protection_temperature", tuya.valueConverter.divideBy10],
            ],
        },
    },{
        fingerprint: tuya.fingerprint("TS0601", ["_TZE200_snfdqllf"]),
        model: "AETZ01_AC",
        vendor: "Tuya",
        description: "Smart air conditioner",
        extend: [tuya.modernExtend.tuyaBase({ dp: true })],
        exposes: [
            e.binary("state", ea.STATE_SET, "ON", "OFF").withDescription("Turn AC ON/OFF"),
            e
                .climate()
                .withLocalTemperature(ea.STATE)
                .withSetpoint("current_heating_setpoint", 16, 30, 1, ea.STATE_SET)
                .withSystemMode(["cool", "dry", "fan_only"], ea.STATE_SET)
                .withFanMode(["low", "medium", "high", "auto"], ea.STATE_SET)
                .withSwingMode(["off", "on"], ea.STATE_SET),
            e.binary("sleep", ea.STATE_SET, "ON", "OFF").withDescription("Sleep Mode"),
            e.binary("turbo", ea.STATE_SET, "ON", "OFF").withDescription("Turbo Mode"),
            e.binary("quiet", ea.STATE_SET, "ON", "OFF").withDescription("Quiet Mode"),
            e.power(),
            e.energy(),
        ],
        meta: {
            tuyaDatapoints: [
                [1, "state", tuya.valueConverter.onOff],
                [30, "swing_mode", tuya.valueConverter.onOff],
                [2, "current_heating_setpoint", tuya.valueConverter.raw],
                [3, "local_temperature", tuya.valueConverter.raw],
                [4, "system_mode", tuya.valueConverterBasic.lookup({ cool: tuya.enum(0), dry: tuya.enum(1), fan_only: tuya.enum(2) })],
                [5, "fan_mode", tuya.valueConverterBasic.lookup({ low: tuya.enum(0), medium: tuya.enum(1), high: tuya.enum(2), auto: tuya.enum(3) })],
                [25, "sleep", tuya.valueConverter.onOff],
                [102, "turbo", tuya.valueConverter.onOff],
                [103, "quiet", tuya.valueConverter.onOff],
                [116, "power", tuya.valueConverter.raw],
                [117, "energy", tuya.valueConverter.raw],
            ],
        },
    },{
        fingerprint: tuya.fingerprint("TS0601", ["_TZE284_gyzlwu5q"]),
        model: "228WZH",
        vendor: "Tuya",
        description: "Smoke detector with temperature and humidity sensor",
        extend: [tuya.modernExtend.tuyaBase({ dp: true })],
        exposes: [
            e.smoke(),
            e.temperature(),
            e.humidity(),
            tuya.exposes.batteryState(),
            e.enum("self_test", ea.STATE, ["Checking", "Check success", "Check failure"]).withDescription("Test button status"),
            e.enum("silence", ea.STATE_SET, ["ON"]).withDescription("Silence alarm"),
            e.text("version", ea.STATE_GET).withDescription("Device version"),
        ],
        meta: {
            // All datapoints go in here
            tuyaDatapoints: [
                [1, "smoke", tuya.valueConverter.trueFalse0],
                [9, "self_test", tuya.valueConverterBasic.lookup({ checking: 0, check_success: 1, check_failure: 2 })],
                [14, "battery_state", tuya.valueConverter.batteryState],
                [16, "silence", tuya.valueConverter.onOff],
                [23, "temperature", tuya.valueConverter.divideBy10],
                [24, "humidity", tuya.valueConverter.raw],
                [103, "version", tuya.valueConverter.raw], // maybe!?
            ],
        },
    },{
        fingerprint: tuya.fingerprint("TS0601", ["_TZE284_4cqhd2ha", "_TZE200_8ply8mjj"]),
        model: "TZE284_4cqhd2ha",
        vendor: "Girier",
        description: "Vibration sensor",
        extend: [tuya.modernExtend.tuyaBase({ dp: true })],
        whiteLabel: [tuya.whitelabel("Conecto", "COZIGVS", "Vibration sensor", ["_TZE200_8ply8mjj"])],
        exposes: [
            e.vibration(),
            e
                .numeric("sensitivity", ea.STATE)
                .withValueMin(0)
                .withValueMax(2)
                .withDescription("Sensitivity of the sensor (single press the button when muted to switch between" +
                " low (one beep), medium (two beeps) and max (three beeps))"),
            e.text("buzzer_mute", ea.STATE).withDescription("ON when buzzer is muted (double press the button on device to toggle)"),
        ],
        meta: {
            tuyaDatapoints: [
                [1, "vibration", tuya.valueConverter.trueFalse1],
                [101, "sensitivity", tuya.valueConverter.raw],
                [103, "buzzer_mute", tuya.valueConverter.onOff],
            ],
        },
    },{
        fingerprint: tuya.fingerprint("TS0601", ["_TZE200_fodv6bkr"]),
        model: "RM28-LE",
        vendor: "Ronco",
        description: "Zigbee roller shade motor",
        extend: [tuya.modernExtend.tuyaBase({ dp: true })],
        options: [exposes.options.invert_cover()],
        exposes: [
            te.coverPosition(),
            te.slowMode(),
            te.motorDirection(),
            e.binary("auto_power", ea.STATE_SET, true, false).withDescription("Auto-complete open/close when curtain is manually pulled"),
            te.motorState(),
            e.enum("countdown", ea.STATE_SET, ["cancel", "1h", "2h", "3h", "4h"]).withDescription("Countdown timer to trigger open/close"),
            e.numeric("countdown_left", ea.STATE).withUnit("s").withDescription("Remaining countdown time in seconds"),
            e.numeric("time_total", ea.STATE).withUnit("ms").withDescription("Full travel time in ms, populated after calibration"),
            e
                .enum("situation_set", ea.STATE, ["fully_open", "fully_close"])
                .withDescription("Whether motor treats 100% as fully open or fully closed"),
            e.binary("motor_fault", ea.STATE, true, false).withDescription("Motor hardware fault"),
            e.battery(),
            te.coverLimit(),
            te.favoritePosition(),
            te.clickControl(),
        ],
        meta: {
            tuyaDatapoints: [
                [1, "state", tuya.valueConverter.coverAction],
                [2, "position", tuya.valueConverter.coverPosition],
                [3, "position", tuya.valueConverter.coverPosition],
                [4, "slow_mode", tuya.valueConverter.onOffEnumOn1],
                [5, "motor_direction", tuya.valueConverter.tubularMotorDirection],
                [6, "auto_power", tuya.valueConverter.onOff],
                [7, "motor_state", tuya.valueConverter.motorState],
                [
                    8,
                    "countdown",
                    tuya.valueConverterBasic.lookup({
                        cancel: tuya.enum(0),
                        "1h": tuya.enum(1),
                        "2h": tuya.enum(2),
                        "3h": tuya.enum(3),
                        "4h": tuya.enum(4),
                    }),
                ],
                [9, "countdown_left", tuya.valueConverter.raw],
                [10, "time_total", tuya.valueConverter.raw],
                [
                    11,
                    "situation_set",
                    tuya.valueConverterBasic.lookup({
                        fully_open: tuya.enum(0),
                        fully_close: tuya.enum(1),
                    }),
                ],
                [12, "motor_fault", { from: (v) => v !== 0 }],
                [13, "battery", tuya.valueConverter.raw],
                [16, "cover_limit", tuya.valueConverter.coverLimit],
                [19, "favorite_position", tuya.valueConverter.raw],
                [20, "click_control", tuya.valueConverter.clickControl],
            ],
        },
    },{
        fingerprint: tuya.fingerprint("TS0601", ["_TZE284_iwyqtclw"]),
        model: "M9Pro",
        vendor: "Tuya",
        description: "Smart 4 gang switch, curtain, smart light or scene. 1x thermostat control",
        exposes: [
            ...[1, 2, 3, 4].map((i) => e.switch().withEndpoint(`l${i}`).setAccess("state", ea.STATE_SET)),
            ...[1, 2, 3].map((i) => e.enum("mode", ea.STATE_SET, ["switch", "scene", "smart_light", "curtain"]).withEndpoint(`l${i}`).withDescription(`Switch ${i} mode`)),
            e
                .enum("mode", ea.STATE_SET, ["switch", "scene", "smart_light", "curtain", "thermostat"])
                .withEndpoint("l4")
                .withDescription("Switch 4 mode"),
            ...[1, 2, 3, 4].map((i) => e.text("name", ea.STATE_SET).withEndpoint(`l${i}`).withDescription(`Name for Switch ${i} (max 8 chars displayed)`)),
            ...[1, 2, 3, 4].map((i) => e.text("scene_name", ea.STATE_SET).withEndpoint(`l${i}`).withDescription(`Scene name for switch ${i} (max 8 chars displayed)`)),
            ...[1, 2, 3, 4].map((i) => e.text("dimmer_name", ea.STATE_SET).withEndpoint(`l${i}`).withDescription(`Smart Light name for switch ${i} (max 8 chars displayed)`)),
            ...[1, 2, 3, 4].map((i) => exposes.binary("dimmer_switch", ea.STATE_SET, "ON", "OFF").withEndpoint(`l${i}`).withDescription(`Smart Light - toggle switch ${i}`)),
            ...[1, 2, 3, 4].map((i) => e
                .numeric("brightness", ea.STATE_GET)
                .withEndpoint(`l${i}`)
                .withValueMin(0)
                .withValueMax(254)
                .withDescription(`Brightness for endpoint ${i} (Read Only)`)),
            ...[1, 2, 3, 4].map((i) => e
                .numeric("color_temp", ea.STATE_GET)
                .withEndpoint(`l${i}`)
                .withValueMin(0)
                .withValueMax(254)
                .withDescription(`Color temp for endpoint ${i} (Read Only)`)),
            ...[1, 2, 3, 4].map((i) => e.text("curtain_name", ea.STATE_SET).withEndpoint(`l${i}`).withDescription(`Curtain name for switch ${i} (max 8 chars displayed)`)),
            ...[1, 2, 3, 4].map((i) => exposes.binary("curtain_switch", ea.STATE_SET, "ON", "OFF").withEndpoint(`l${i}`).withDescription(`Curtain - toggle switch ${i}`)),
            ...[1, 2, 3, 4].map((i) => e
                .numeric("group_id", ea.STATE_SET)
                .withEndpoint(`l${i}`)
                .withValueMin(1)
                .withValueMax(10000)
                .withDescription(`Group ID to bind to for switch ${i}.`)),
            e.power_on_behavior(["off", "on", "previous"]).withAccess(ea.STATE_SET).withDescription("Whole panel override.").withCategory("config"),
            ...[1, 2, 3, 4].map((i) => e.power_on_behavior(["off", "on", "previous"]).withAccess(ea.STATE_SET).withEndpoint(`l${i}`)),
            exposes.binary("show_weather", ea.STATE_SET, "ON", "OFF").withDescription("Show time and weather (on) or just switch names (off)"),
            exposes.binary("backlight", ea.STATE_SET, "ON", "OFF").withDescription("Button LED backlights"),
            e.enum("show_screen", ea.STATE_SET, ["motion", "on_press", "on"]).withDescription("Screen display mode"),
            // Thermostat - Switch 4 only
            exposes.binary("thermostat", ea.STATE_SET, "ON", "OFF").withDescription("Thermostat - toggle switch"),
            e.text("thermostat_name", ea.STATE_SET).withDescription("Name for Thermostat (max 8 chars displayed)"),
            e
                .numeric("current_heating_setpoint", ea.STATE_GET)
                .withValueMin(16)
                .withValueMax(32)
                .withDescription("Thermostat temperature setting (Read Only)"),
            e.numeric("fan_mode", ea.STATE_GET).withValueMin(0).withValueMax(3).withDescription("Thermostat fan setting (Read Only)"),
            e
                .enum("scene_switch", ea.STATE_SET, [
                "switch_1",
                "switch_2",
                "switch_3",
                "switch_4",
                "switch_5",
                "switch_6",
                "switch_7",
                "switch_8",
                "switch_9",
            ])
                .withDescription("Scene Switch"),
            e.action(["scene_0", "scene_1", "scene_2", "scene_3", "scene_4", "scene_5", "scene_6", "scene_7", "scene_8"]),
            // Set weather
            // Temperature will accept decimal values e.g. 0.1 but display will round off to nearest whole number.
            // Best to handle rounding in HA before passing to z2m.
            e.numeric("temperature_1", ea.STATE_SET).withValueMin(-65).withValueMax(99).withDescription("Temperature").withValueStep(0.1),
            // If you need other values to match your weather provider, map them with a template in HA or
            // add a z2m 'External Extension' to override tuya.M8ProTuyaWeatherCondition.
            e.enum("condition_1", ea.STATE_SET, Object.keys(tuya.M8ProTuyaWeatherCondition)).withDescription("Weather condition"),
        ],
        meta: {
            multiEndpoint: true,
            disableDefaultResponse: true,
            tuyaDatapoints: [
                [1, "action", tuya.valueConverter.static("scene_1")],
                [2, "action", tuya.valueConverter.static("scene_2")],
                [3, "action", tuya.valueConverter.static("scene_3")],
                [4, "action", tuya.valueConverter.static("scene_4")],
                [17, "action", tuya.valueConverter.static("scene_0")],
                [
                    18,
                    "mode_l1",
                    tuya.valueConverterBasic.lookup({
                        switch: tuya.enum(0),
                        scene: tuya.enum(1),
                        smart_light: tuya.enum(2),
                        curtain: tuya.enum(3),
                    }),
                ],
                [
                    19,
                    "mode_l2",
                    tuya.valueConverterBasic.lookup({
                        switch: tuya.enum(0),
                        scene: tuya.enum(1),
                        smart_light: tuya.enum(2),
                        curtain: tuya.enum(3),
                    }),
                ],
                [
                    20,
                    "mode_l3",
                    tuya.valueConverterBasic.lookup({
                        switch: tuya.enum(0),
                        scene: tuya.enum(1),
                        smart_light: tuya.enum(2),
                        curtain: tuya.enum(3),
                    }),
                ],
                [
                    21,
                    "mode_l4",
                    tuya.valueConverterBasic.lookup({
                        switch: tuya.enum(0),
                        scene: tuya.enum(1),
                        smart_light: tuya.enum(2),
                        curtain: tuya.enum(3),
                        thermostat: tuya.enum(4),
                    }),
                ],
                [24, "state_l1", tuya.valueConverter.onOff],
                [25, "state_l2", tuya.valueConverter.onOff],
                [26, "state_l3", tuya.valueConverter.onOff],
                [27, "state_l4", tuya.valueConverter.onOff],
                [36, "show_weather", tuya.valueConverter.onOff],
                // Screen display modes.
                // From Tuya Dev Platform: enum "range": ["relay", "pos", "none"].  These names don't match what's happening on the device
                [
                    37,
                    "show_screen",
                    tuya.valueConverterBasic.lookup({
                        motion: tuya.enum(0), // Screen on/off with motion detection.
                        on_press: tuya.enum(1), // Disable motion detection. Only show screen on physical button press.
                        on: tuya.enum(2), // Screen stays on.
                    }),
                ],
                [38, "power_on_behavior", tuya.valueConverter.powerOnBehaviorEnum], // whole panel
                [39, "power_on_behavior_l1", tuya.valueConverter.powerOnBehaviorEnum],
                [40, "power_on_behavior_l2", tuya.valueConverter.powerOnBehaviorEnum],
                [41, "power_on_behavior_l3", tuya.valueConverter.powerOnBehaviorEnum],
                [42, "power_on_behavior_l4", tuya.valueConverter.powerOnBehaviorEnum],
                [101, "backlight", tuya.valueConverter.onOff], // Buttton backlights
                [
                    102,
                    "scene_switch",
                    tuya.valueConverterBasic.lookup({
                        switch_1: tuya.enum(0),
                        switch_2: tuya.enum(1),
                        switch_3: tuya.enum(2),
                        switch_4: tuya.enum(3),
                        switch_5: tuya.enum(4),
                        switch_6: tuya.enum(5),
                        switch_7: tuya.enum(6),
                        switch_8: tuya.enum(7),
                        switch_9: tuya.enum(8),
                    }),
                ],
                // The M9 Pro only displays first 8 chars of names, but state will hold the whole string.
                // I prefer that the state always equals what is displayed, so trim name to 8 chars.
                // Switch names
                [103, "name_l1", convLocal.nameTrunc],
                [104, "name_l2", convLocal.nameTrunc],
                [105, "name_l3", convLocal.nameTrunc],
                [106, "name_l4", convLocal.nameTrunc],
                // Scene names
                [107, "scene_name_l1", convLocal.nameTrunc],
                [108, "scene_name_l2", convLocal.nameTrunc],
                [109, "scene_name_l3", convLocal.nameTrunc],
                [110, "scene_name_l4", convLocal.nameTrunc],
                // Dimmer names
                [111, "dimmer_name_l1", convLocal.nameTrunc],
                [112, "dimmer_name_l2", convLocal.nameTrunc],
                [113, "dimmer_name_l3", convLocal.nameTrunc],
                [114, "dimmer_name_l4", convLocal.nameTrunc],
                // Curtain names
                [115, "curtain_name_l1", convLocal.nameTrunc],
                [116, "curtain_name_l2", convLocal.nameTrunc],
                [117, "curtain_name_l3", convLocal.nameTrunc],
                [118, "curtain_name_l4", convLocal.nameTrunc],
                [119, "curtain_switch_l1", tuya.valueConverter.onOff],
                [120, "curtain_switch_l2", tuya.valueConverter.onOff],
                [121, "curtain_switch_l3", tuya.valueConverter.onOff],
                [122, "curtain_switch_l4", tuya.valueConverter.onOff],
                [123, "dimmer_switch_l1", tuya.valueConverter.onOff],
                [124, "dimmer_switch_l2", tuya.valueConverter.onOff],
                [125, "dimmer_switch_l3", tuya.valueConverter.onOff],
                [126, "dimmer_switch_l4", tuya.valueConverter.onOff],
                [127, "thermostat", tuya.valueConverter.onOff],
                [128, "thermostat_name", convLocal.nameTrunc],
            ],
        },
        extend: [
            // NOTE: M9 Pro only updates the weather condition and temperature on power cycle and once per hour.
            tuya.modernExtend.tuyaWeatherForecast({ includeCurrentWeather: true, numberOfForecastDays: 3, correctForNegativeValues: false }),
            tuya.modernExtend.tuyaBase({
                dp: true,
                timeStart: "1970", // needed else date/time doesn't sync with z2m > 2.6.2
            }),
            m.deviceEndpoints({ endpoints: { l1: 1, l2: 1, l3: 1, l4: 1 } }),
        ],
        fromZigbee: [fzLocal.TS0601_smart_thermostat_command, fzLocal.TS0601_smart_light_brightness, fzLocal.TS0601_smart_light_color_temp],
        toZigbee: [tzLocal.TS0601_smart_light_group_id],
    },{
        fingerprint: [
            {
                modelID: "TLSR82xx",
                manufacturerName: "TELINK",
                applicationVersion: 0,
                endpoints: [
                    { ID: 1, profileID: 260, deviceID: 0, inputClusters: [0, 3, 1, 6], outputClusters: [4, 5, 4096] },
                    { ID: 2, profileID: 260, deviceID: 0, inputClusters: [0, 3, 6], outputClusters: [] },
                ],
            },
        ],
        model: "TLSR82xx_2btn_remote",
        vendor: "Telink",
        description: "2 button remote",
        fromZigbee: [fzLocal.TLSR82xxAction, fz.battery],
        toZigbee: [],
        configure: async (device, coordinatorEndpoint, logger) => {
            await reporting.bind(device.getEndpoint(1), coordinatorEndpoint, ["genOnOff"]);
            await reporting.bind(device.getEndpoint(2), coordinatorEndpoint, ["genOnOff"]);
        },
        exposes: [e.battery(), e.action(["on_1", "off_1", "on_2", "off_2"])],
    },{
        fingerprint: tuya.fingerprint("ZP-301Z", ["_TZE284_d4h8j2n6", "B3876M9"]),
        model: "ZP-301Z",
        vendor: "Arteco",
        description: "PIR motion sensor light with night light function",
        extend: [tuya.modernExtend.tuyaBase({ dp: true })],
        exposes: [
            e.presence().withDescription("Human presence detected"),
            e.numeric("battery_value", ea.STATE).withDescription("battery value in %").withUnit("%"),
            e.illuminance(),
            e
                .numeric("brightness_value", ea.STATE_SET)
                .withDescription("When the light brightness is activated after the lights are turned on")
                .withUnit("%")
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
                .withValueMax(120)
                .withUnit("s")
                .withValueStep(1),
            e
                .numeric("illuminance_trigger", ea.STATE_SET)
                .withDescription("Detection is only allowed when the illuminance is less than the current value.")
                .withValueMin(0)
                .withValueMax(10000)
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
                [1, "presence", tuya.valueConverter.trueFalse1],
                [14, "battery_value", tuya.valueConverter.raw],
                [20, "illuminance", tuya.valueConverter.raw],
                [100, "brightness_value", tuya.valueConverter.raw],
                [101, "illuminance_trigger", tuya.valueConverter.raw],
                [102, "presence_time", tuya.valueConverter.raw],
                [103, "presence_delay", tuya.valueConverter.raw],
                [104, "detection_cycle", tuya.valueConverter.raw],
            ],
        },
    },{
        fingerprint: tuya.fingerprint("TS0601", ["_TZE200_eqpaxqdv"]),
        model: "PIMS3028",
        vendor: "KnockautX",
        description: "Cover plug-in receiver multi STAK 3/STAS 3",
        extend: [tuya.modernExtend.tuyaBase({ dp: true })],
        exposes: [
            e.enum("state", ea.STATE_SET, ["open", "stop", "close", "lock", "unlock"]).withDescription("Control commands"),
            te.coverPosition(),
            e.enum("mode", ea.STATE_SET, ["up", "up_delete", "remove_up_down"]).withDescription("Set mode"),
            e.enum("control_back", ea.STATE_SET, ["forward", "back"]).withDescription("Set the motor running direction"),
            e.binary("auto_power", ea.STATE_SET, true, false).withDescription("Add wireless remote"),
            e.enum("work_state", ea.STATE, ["opening", "closing", "123"]).withDescription("Work state"),
            e.numeric("time_total", ea.STATE).withValueMin(0).withValueMax(600).withUnit("s").withDescription("Total travel time"),
            e.enum("situation_set", ea.STATE, ["fully_open", "fully_close"]).withDescription("Situation of the blinds"),
            e.binary("fault", ea.STATE, true, false).withDescription("Motor fault"),
            te.coverLimit(),
            te.favoritePosition(),
            e
                .numeric("angle_horizontal", ea.STATE_SET)
                .withValueMin(0)
                .withValueMax(100)
                .withValueStep(25)
                .withUnit("°")
                .withDescription("Set the angle"),
            e.enum("calibration", ea.STATE_SET, ["start", "end"]).withDescription("Calibrate the travel limits"),
            e.numeric("quick_calibration", ea.STATE_SET).withValueMin(0).withValueMax(900).withUnit("s").withDescription("Set quick calibration"),
            e.binary("switch", ea.STATE_SET, true, false).withDescription("Trigger best position"),
            e.enum("reset", ea.STATE_SET, ["reset"]).withDescription("Trigger factory reset"),
        ],
        meta: {
            tuyaDatapoints: [
                [
                    1,
                    "state",
                    tuya.valueConverterBasic.lookup({
                        open: tuya.enum(0),
                        stop: tuya.enum(1),
                        close: tuya.enum(2),
                        lock: tuya.enum(3),
                        unlock: tuya.enum(4),
                    }),
                ],
                [2, "position", tuya.valueConverter.coverPosition],
                [3, "position", tuya.valueConverter.coverPositionInverted],
                [4, "mode", tuya.valueConverterBasic.lookup({ up: tuya.enum(0), up_delete: tuya.enum(1), remove_up_down: tuya.enum(2) })],
                [5, "control_back", tuya.valueConverterBasic.lookup({ forward: tuya.enum(0), back: tuya.enum(1) })],
                [6, "auto_power", tuya.valueConverter.raw],
                [7, "work_state", tuya.valueConverterBasic.lookup({ opening: tuya.enum(0), closing: tuya.enum(1), 123: tuya.enum(2) })],
                [10, "time_total", tuya.valueConverter.raw],
                [11, "situation_set", tuya.valueConverterBasic.lookup({ fully_open: tuya.enum(0), fully_close: tuya.enum(1) })],
                [12, "fault", tuya.valueConverter.raw],
                [16, "cover_limit", tuya.valueConverter.coverLimit],
                [19, "favorite_position", tuya.valueConverter.raw],
                [21, "angle_horizontal", tuya.valueConverter.raw],
                [101, "calibration", tuya.valueConverterBasic.lookup({ start: tuya.enum(0), end: tuya.enum(1) })],
                [102, "quick_calibration", tuya.valueConverter.raw],
                [103, "switch", tuya.valueConverter.raw],
                [104, "reset", tuya.valueConverterBasic.lookup({ reset: tuya.enum(0) })],
            ],
        },
    },{
        fingerprint: tuya.fingerprint("TS0601", ["_TZE284_ajuasrmx", "_TZE200_hyhl5y36", "_TZE284_ozf4e02o"]),
        model: "MSA201Z",
        vendor: "Merrytek",
        description: "24 GHz human presence sensor",
        extend: [tuya.modernExtend.tuyaBase({ dp: true })],
        exposes: [
            e.enum("state", ea.STATE, ["absence", "presence", "disabled"]).withLabel("Status"),
            e.presence(),
            e.enum("current_status", ea.STATE, ["approaching", "departing", "clear"]),
            e.illuminance().withLabel("Luminance"),
            e
                .numeric("hold_delay_time", ea.STATE_SET)
                .withUnit("s")
                .withValueMin(0)
                .withValueMax(300)
                .withValueStep(1)
                .withCategory("config")
                .withDescription(`Delay (seconds) before switching from Presence to Absence after no motion is detected.
            Recommended ≥ 15s to avoid premature Absence switching.`),
            e
                .enum("sensitivity", ea.STATE_SET, ["low", "medium", "high"])
                .withCategory("config")
                .withDescription(`
            Sensitivity of human presence detection:
            • High: suitable for environments with minimal motion interference, such as meeting rooms or cloakrooms away from windows.
            • Medium: suitable for most scenarios, such as living rooms or restaurants.
            • Low: suitable for environments with some minor motion interference, such as bedrooms.
          `),
            e
                .numeric("trigger_distance", ea.STATE_SET)
                .withUnit("m")
                .withValueMin(0.5)
                .withValueMax(4)
                .withValueStep(0.5)
                .withCategory("config")
                .withDescription("Distance within which the sensor detects motion, adjustable from 0.5m to 4m, in 0.5m steps."),
            e
                .numeric("forbidden_area", ea.STATE_SET)
                .withUnit("m")
                .withValueMin(0)
                .withValueMax(1.8)
                .withValueStep(0.1)
                .withCategory("config")
                .withDescription("Distance from the sensor within which motion is ignored to prevent false detection (0-1.8m)."),
            e
                .enum("ai_self_learning", ea.SET, ["AI self-learning"])
                .withLabel("AI environment self-learning")
                .withCategory("config")
                .withDescription(`AI self-learning to help the sensor ignore non-human motion in the environment.
            The learning process takes 1 minute, during which the sensor will blink. Ensure the area is completely empty
            during this time.`),
            e
                .enum("fast_setting", ea.STATE_SET, ["small", "medium", "large"])
                .withCategory("config")
                .withDescription(`
            Fast setting based on the size of the space:
            • Small: area less than 16m², e.g., tea room, bathroom.
            • Medium: area 16–25m², e.g., private office, public toilet, kitchen.
            • Large: area greater than 25m², e.g., open office, large conference room, living room.
          `),
            e
                .binary("indicator", ea.STATE_SET, "ON", "OFF")
                .withLabel("LED indicator")
                .withCategory("config")
                .withDescription("LED indicator providing a visual signal when motion is detected or the sensor changes state."),
            e
                .enum("sensor_mode", ea.STATE_SET, ["presence", "motion"])
                .withCategory("config")
                .withDescription(`
            Operating mode of the radar sensor:
            • Presence: detects micro-movements for continuous occupancy detection.
            • Motion: detects larger movements while ignoring small activity to reduce false triggers.
          `),
            e
                .binary("single_mode", ea.STATE_SET, "ON", "OFF")
                .withCategory("config")
                .withDescription(`Suitable for spaces where only one person is present at a time. The sensor maintains Presence
            while the person is within range and automatically switches to Absence 15 seconds after they leave.`),
            e
                .binary("absence_circling_report", ea.STATE_SET, "ON", "OFF")
                .withCategory("config")
                .withDescription(`Periodic reporting of the Absence state after the sensor switches to Absence, it will
            send regular status updates automatically.`),
            e
                .numeric("absence_circling_interval", ea.STATE_SET)
                .withUnit("min")
                .withValueMin(2)
                .withValueMax(30)
                .withValueStep(1)
                .withCategory("config")
                .withDescription("Interval (minutes) between periodic Absence reports after switching to Absence."),
            // Internal DP; for internal use only, not exposed in UI
            /*
            e
                .binary("status_flip", ea.STATE_SET, "ON", "OFF")
                .withCategory("config")
                .withDescription("Invert reported presence state. When enabled, Presence becomes Absence and vice-versa."),
            */
            e
                .binary("find_device", ea.STATE_SET, "ON", "OFF")
                .withCategory("config")
                .withDescription("Indicator LED flashes to help locate the sensor."),
            e.binary("enable_sensor", ea.STATE_SET, "ON", "OFF").withCategory("config").withDescription("Enable or disable the sensor."),
            e
                .enum("factory_reset", ea.SET, ["factory reset"])
                .withCategory("config")
                .withDescription("Restores factory defaults, removing all customized settings."),
            e
                .enum("lux_mode", ea.STATE_SET, ["threshold", "report"])
                .withCategory("config")
                .withDescription(`
            Lux sensor operation mode:
              • Threshold: triggers based on a fixed daylight level.
              • Report: periodically reports light levels using time-based or change-based intervals.
          `),
            e
                .numeric("daylight_threshold", ea.STATE_SET)
                .withUnit("lux")
                .withValueMin(1)
                .withValueMax(3000)
                .withValueStep(1)
                .withCategory("config")
                .withDescription(`Lux level defining sufficient natural light (daylight), applicable only when Lux mode is set to
            Threshold.`),
            e
                .enum("lux_report_mode", ea.STATE_SET, ["timed", "difference"])
                .withCategory("config")
                .withDescription(`
            Reporting style when Lux mode is set to Report:
            • Timed: sends light level updates at fixed intervals.
            • Difference: (Not implemented on this device) reports only when lux changes exceed a set threshold.
          `),
            e
                .numeric("lux_timed_interval", ea.STATE_SET)
                .withUnit("s")
                .withValueMin(5)
                .withValueMax(3600)
                .withValueStep(5)
                .withCategory("config")
                .withDescription("Interval (seconds) for timed lux reports when Lux report mode is set to Timed."),
            e
                .numeric("lux_difference_threshold", ea.STATE_SET)
                .withUnit("lux")
                .withValueMin(1)
                .withValueMax(2000)
                .withValueStep(1)
                .withCategory("config")
                .withDescription(`
            Lux change required to trigger a report when Lux report mode is set to Difference.
            Note: This device does not support Difference reporting, so this setting has no effect.
          `),
            e
                .numeric("lux_difference_value", ea.STATE)
                .withCategory("diagnostic")
                .withDescription(`
            Reported lux value for Difference mode.
            Note: This device does not support Difference reporting, so this setting has no effect.
          `),
            e
                .text("interference_positions", ea.STATE)
                .withCategory("diagnostic")
                .withDescription("List of distances (m) where non-human interference was detected."),
            e
                .enum("home_environment", ea.STATE, ["normal", "slight", "strong", "severe"])
                .withCategory("diagnostic")
                .withDescription("Environmental interference level detected by the sensor."),
        ],
        meta: {
            tuyaDatapoints: [
                [
                    1,
                    null,
                    {
                        from: (v) => {
                            switch (v) {
                                case 0:
                                    return { state: "absence", presence: false };
                                case 1:
                                    return { state: "presence", presence: true };
                                case 2:
                                    return { state: "disabled", presence: false };
                                default:
                                    console.warn("Unknown DP1 value:", v);
                                    return { state: "absence", presence: false };
                            }
                        },
                        to: (value) => {
                            switch (value.state) {
                                case "presence":
                                    return 1;
                                case "absence":
                                    return 0;
                                case "disabled":
                                    return 2;
                                default:
                                    return 0;
                            }
                        },
                    },
                ],
                [2, "trigger_distance", tuya.valueConverter.divideBy10],
                [101, "illuminance", tuya.valueConverter.raw],
                [102, "lux_difference_value", tuya.valueConverter.raw],
                [
                    103,
                    "ai_self_learning",
                    {
                        from: (v) => ({ 0: "end", 4: "learning" })[v],
                        to: () => 1,
                    },
                ],
                [
                    104,
                    "factory_reset",
                    {
                        from: () => "idle",
                        to: (v) => ({ "factory reset": 1 })[v] || 0,
                    },
                ],
                [
                    105,
                    "fast_setting",
                    {
                        from: (v) => ({ 1: "large", 2: "medium", 3: "small" })[v] ?? "medium",
                        to: (v) => ({ Small: 3, Medium: 2, Large: 1 })[v] ?? 2,
                    },
                ],
                [107, "indicator", tuya.valueConverter.onOff],
                [106, "hold_delay_time", tuya.valueConverter.raw],
                [
                    108,
                    "current_status",
                    tuya.valueConverterBasic.lookup({
                        approaching: tuya.enum(0),
                        departing: tuya.enum(1),
                        clear: tuya.enum(2),
                    }),
                ],
                [109, "enable_sensor", tuya.valueConverter.onOff],
                [
                    110,
                    "sensitivity",
                    tuya.valueConverterBasic.lookup({
                        low: tuya.enum(3),
                        medium: tuya.enum(2),
                        high: tuya.enum(1),
                    }),
                ],
                //[111, 'presence', tuya.valueConverter.trueFalse],
                [112, "status_flip", tuya.valueConverter.onOff],
                [113, "interference_positions", tuya.valueConverter.raw],
                [114, "forbidden_area", tuya.valueConverter.divideBy10],
                [115, "daylight_threshold", tuya.valueConverter.raw],
                [
                    116,
                    "sensor_mode",
                    {
                        from: (v) => ({ 1: "presence", 2: "motion" })[v] ?? "unknown",
                        to: (v) => ({ presence: 1, motion: 2 })[v] ?? 1,
                    },
                ],
                [117, "single_mode", tuya.valueConverter.onOff],
                [118, "find_device", tuya.valueConverter.onOff],
                [
                    119,
                    "lux_mode",
                    tuya.valueConverterBasic.lookup({
                        threshold: tuya.enum(0),
                        report: tuya.enum(1),
                    }),
                ],
                [
                    120,
                    "lux_report_mode",
                    tuya.valueConverterBasic.lookup({
                        timed: tuya.enum(0),
                        difference: tuya.enum(1),
                    }),
                ],
                [121, "lux_difference_threshold", tuya.valueConverter.raw],
                [122, "lux_timed_interval", tuya.valueConverter.raw],
                [123, "absence_circling_report", tuya.valueConverter.onOff],
                [124, "absence_circling_interval", tuya.valueConverter.raw],
                [
                    125,
                    "home_environment",
                    {
                        from: (v) => ({ 0: "normal", 1: "slight", 2: "strong", 3: "severe" })[v] ?? "unknown",
                        to: (v) => ({ normal: 0, slight: 1, strong: 2, severe: 3 })[v] ?? 0,
                    },
                ],
            ],
        },
    },{
        fingerprint: tuya.fingerprint("TS0601", ["_TZE284_grxx6qek"]),
        model: "_TZE284_grxx6qek",
        vendor: "Tuya",
        description: "Temperature & humidity smart switch 16A",
        // timeStart "1970": this MCU sanity-checks the mcuSyncTime answer and only
        // accepts Unix epoch - with the Tuya-2000-epoch answer its sensor reporting
        // freezes after every device reboot (validated on hardware). With no answer
        // at all (default "off") it stops reporting as well.
        extend: [tuya.modernExtend.tuyaBase({ dp: true, timeStart: "1970" })],
        exposes: [e.switch(), e.temperature(), e.humidity()],
        meta: {
            tuyaDatapoints: [
                [
                    2,
                    "state",
                    {
                        // Custom converter instead of tuya.valueConverter.onOff to add
                        // TOGGLE support, resolved against the current state.
                        from: (v) => (v ? "ON" : "OFF"),
                        to: (v, meta) => (v === "TOGGLE" ? meta?.state.state !== "ON" : v === "ON"),
                    },
                    // The MCU reports DP 2 after every change, so the state comes from the
                    // device report instead of an optimistic update (avoids publishing "TOGGLE").
                    { optimistic: false },
                ],
                [27, "temperature", tuya.valueConverter.divideBy10],
                // DP 28 tracks temperature*1.8+32 (Fahrenheit duplicate of DP 27) - not mapped, redundant.
                [46, "humidity", tuya.valueConverter.raw],
            ],
        },
    }];

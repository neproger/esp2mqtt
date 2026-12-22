"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.definitions = void 0;
const node_assert_1 = __importDefault(require("node:assert"));
const zigbee_herdsman_1 = require("zigbee-herdsman");
const fz = __importStar(require("../converters/fromZigbee"));
const tz = __importStar(require("../converters/toZigbee"));
const exposes = __importStar(require("../lib/exposes"));
const m = __importStar(require("../lib/modernExtend"));
const philips = __importStar(require("../lib/philips"));
const reporting = __importStar(require("../lib/reporting"));
const utils = __importStar(require("../lib/utils"));
const e = exposes.presets;
const ea = exposes.access;
const thermostatPositions = {
    quarter_open: 1,
    half_open: 2,
    three_quarters_open: 3,
    fully_open: 4,
};
const tzLocal = {
    quiet_fan: {
        key: ["quiet_fan"],
        convertSet: async (entity, key, value, meta) => {
            (0, node_assert_1.default)(typeof value === "boolean");
            await entity.write("hvacFanCtrl", { 4096: { value: value ? 1 : 0, type: 0x10 } }, { manufacturerCode: zigbee_herdsman_1.Zcl.ManufacturerCode.ATLANTIC_GROUP });
            return { state: { quiet_fan: value } };
        },
    },
    ac_louver_position: {
        key: ["ac_louver_position"],
        convertSet: async (entity, key, value, meta) => {
            utils.assertString(value, "ac_louver_position");
            utils.validateValue(value, Object.keys(thermostatPositions));
            const index = thermostatPositions[value.toLowerCase()];
            await entity.write("hvacThermostat", { 17011: { value: index, type: 0x30 } }, { manufacturerCode: zigbee_herdsman_1.Zcl.ManufacturerCode.ATLANTIC_GROUP });
            return { state: { ac_louver_position: value } };
        },
    },
    preset: {
        key: ["preset"],
        convertSet: async (entity, key, value, meta) => {
            utils.assertString(value, "preset");
            value = value.toLowerCase();
            utils.validateValue(value, ["activity", "boost", "eco", "none"]);
            const activity = value === "activity" ? 1 : 0;
            const boost = value === "boost" ? 1 : 0;
            const eco = value === "eco" ? 4 : 0;
            await entity.write("hvacThermostat", { 17013: { value: activity, type: 0x30 } }, { manufacturerCode: zigbee_herdsman_1.Zcl.ManufacturerCode.ATLANTIC_GROUP });
            await entity.write("hvacThermostat", { programingOperMode: eco });
            await entity.write("hvacThermostat", { 17008: { value: boost, type: 0x10 } }, { manufacturerCode: zigbee_herdsman_1.Zcl.ManufacturerCode.ATLANTIC_GROUP });
            return { state: { preset: value } };
        },
    },
    swingMode: {
        key: ["swing_mode"],
        convertSet: async (entity, key, value, meta) => {
            utils.assertString(value, "swing_mode");
            value = value.toLowerCase();
            utils.validateValue(value, ["on", "off"]);
            await entity.write("hvacThermostat", { 17012: { value: value === "on" ? 1 : 0, type: 0x10 } }, { manufacturerCode: zigbee_herdsman_1.Zcl.ManufacturerCode.ATLANTIC_GROUP });
            return { state: { swing_mode: value } };
        },
    },
};
const atlanticPlusRadiatorExtend = (options) => [
    m.deviceEndpoints({
        endpoints: { "1": 1, "230": 230, "232": 232, ...(options.light ? { "233": 233 } : {}) },
        multiEndpointSkip: [
            "local_temperature",
            "occupied_heating_setpoint",
            "system_mode",
            "running_mode",
            "control_sequence_of_operation",
            "abs_min_heat_setpoint_limit",
            "abs_max_heat_setpoint_limit",
            "min_heat_setpoint_limit",
            "max_heat_setpoint_limit",
            "temperature_setpoint_hold",
            "temperature_setpoint_hold_duration",
            "programming_operation_mode",
            "keypad_lockout",
            "temperature_display_mode",
            "occupancy",
            "power",
            "energy",
        ],
    }),
    m.identify(),
    // runningState and pIHeatingDemand are unsupported
    m.thermostat({
        localTemperature: {},
        setpoints: { values: { occupiedHeatingSetpoint: { min: 7, max: 30, step: 0.5 } } },
        systemMode: { values: ["off", "heat"] },
    }),
    m.occupancy(),
    ...(options.horizontal
        ? [
            // acPowerMultiplier/acPowerDivisor, rmsVoltage and rmsCurrent are unsupported
            m.electricityMeter({
                power: { cluster: "electrical", multiplier: 1, divisor: 1 },
                energy: { multiplier: 1, divisor: 1000, max: "1_HOUR" },
                voltage: false,
                current: false,
            }),
            m.thermostatUi({ endpointNames: ["230"] }),
        ]
        : // instantaneousDemand is unsupported, currentSummDelivered is in Wh while some firmwares report multiplier=1000/divisor=1000
            [m.electricityMeter({ cluster: "metering", power: false, energy: { multiplier: 1, divisor: 1000, max: "1_HOUR" } })]),
    ...(options.light ? [m.light({ endpointNames: ["233"] })] : []),
];
exports.definitions = [
    {
        zigbeeModel: ["Adapter Zigbee FUJITSU"],
        model: "GW003-AS-IN-TE-FC",
        vendor: "Atlantic Group",
        description: "Interface Naviclim for Takao air conditioners",
        fromZigbee: [fz.thermostat, fz.fan],
        extend: [philips.m.addManuSpecificPhilips2Cluster()],
        toZigbee: [
            tzLocal.ac_louver_position,
            tzLocal.preset,
            tzLocal.quiet_fan,
            tzLocal.swingMode,
            tz.fan_mode,
            tz.thermostat_local_temperature,
            tz.thermostat_occupied_cooling_setpoint,
            tz.thermostat_occupied_heating_setpoint,
            tz.thermostat_programming_operation_mode,
            tz.thermostat_system_mode,
        ],
        exposes: [
            e.programming_operation_mode(),
            e
                .climate()
                .withLocalTemperature()
                .withSetpoint("occupied_cooling_setpoint", 18, 30, 0.5)
                .withSetpoint("occupied_heating_setpoint", 16, 30, 0.5)
                .withSystemMode(["off", "heat", "cool", "auto", "dry", "fan_only"])
                .withPreset(["activity", "boost", "eco"])
                .withFanMode(["low", "medium", "high", "auto"])
                .withSwingMode(["on", "off"], ea.STATE_SET),
            e.binary("quiet_fan", ea.STATE_SET, true, false).withDescription("Fan quiet mode"),
            e.enum("ac_louver_position", ea.STATE_SET, Object.keys(thermostatPositions)).withDescription("Ac louver position of this device"),
        ],
        configure: async (device, coordinatorEndpoint) => {
            const endpoint1 = device.getEndpoint(1);
            const binds1 = ["hvacFanCtrl", "genIdentify", "hvacFanCtrl", "hvacThermostat", "manuSpecificPhilips2"];
            await reporting.bind(endpoint1, coordinatorEndpoint, binds1);
            await reporting.thermostatTemperature(endpoint1);
            await reporting.thermostatOccupiedCoolingSetpoint(endpoint1);
            await reporting.thermostatSystemMode(endpoint1);
            const endpoint232 = device.getEndpoint(232);
            await reporting.bind(endpoint232, coordinatorEndpoint, ["haDiagnostic"]);
        },
    },
    {
        zigbeeModel: ["100050060900", "100050060900 "],
        model: "100050060900",
        vendor: "Atlantic Group",
        description: "Galapagos electric radiator",
        fromZigbee: [fz.thermostat, fz.occupancy, fz.metering],
        toZigbee: [tz.thermostat_local_temperature, tz.thermostat_occupied_heating_setpoint, tz.thermostat_system_mode, tz.currentsummdelivered],
        exposes: [
            e.climate().withLocalTemperature().withSetpoint("occupied_heating_setpoint", 5, 30, 0.5).withSystemMode(["off", "heat"]),
            e.occupancy(),
            e.energy().withAccess(ea.STATE_GET),
        ],
        configure: async (device, coordinatorEndpoint) => {
            const endpoint = device.getEndpoint(1);
            await reporting.bind(endpoint, coordinatorEndpoint, ["hvacThermostat", "msOccupancySensing", "seMetering"]);
            await reporting.thermostatTemperature(endpoint);
            await reporting.thermostatOccupiedHeatingSetpoint(endpoint);
            await reporting.thermostatSystemMode(endpoint);
            await reporting.occupancy(endpoint);
            await reporting.currentSummDelivered(endpoint);
            // The device reports seMetering multiplier=1000/divisor=1000 while currentSummDelivered is in Wh
            endpoint.saveClusterAttributeKeyValue("seMetering", { multiplier: 1, divisor: 1000 });
        },
    },
    {
        zigbeeModel: [
            "100052992400",
            "100052992500",
            "100052992700",
            "100050312600",
            "100050312700",
            "100050312800",
            "100050312900",
            "100050313000",
            "100050313100",
        ],
        model: "100052992400",
        vendor: "Atlantic Group",
        description: "Nirvana+ connected radiator horizontal 750W",
        // Firmware appends a NUL character to the modelID, so both variants are needed in the fingerprint
        whiteLabel: [
            {
                model: "100052992500",
                description: "Nirvana+ connected radiator horizontal 1000W",
                fingerprint: [{ modelID: "100052992500" }, { modelID: "100052992500\u0000" }],
            },
            {
                model: "100052992700",
                description: "Nirvana+ connected radiator horizontal 1500W",
                fingerprint: [{ modelID: "100052992700" }, { modelID: "100052992700\u0000" }],
            },
            // Agilia+ horizontal variants.
            {
                model: "100050312600",
                description: "Agilia+ connected radiator horizontal 500W",
                fingerprint: [{ modelID: "100050312600" }, { modelID: "100050312600\u0000" }],
            },
            {
                model: "100050312700",
                description: "Agilia+ connected radiator horizontal 750W",
                fingerprint: [{ modelID: "100050312700" }, { modelID: "100050312700\u0000" }],
            },
            {
                model: "100050312800",
                description: "Agilia+ connected radiator horizontal 1000W",
                fingerprint: [{ modelID: "100050312800" }, { modelID: "100050312800\u0000" }],
            },
            {
                model: "100050312900",
                description: "Agilia+ connected radiator horizontal 1250W",
                fingerprint: [{ modelID: "100050312900" }, { modelID: "100050312900\u0000" }],
            },
            {
                model: "100050313000",
                description: "Agilia+ connected radiator horizontal 1500W",
                fingerprint: [{ modelID: "100050313000" }, { modelID: "100050313000\u0000" }],
            },
            {
                model: "100050313100",
                description: "Agilia+ connected radiator horizontal 2000W",
                fingerprint: [{ modelID: "100050313100" }, { modelID: "100050313100\u0000" }],
            },
        ],
        extend: atlanticPlusRadiatorExtend({ horizontal: true }),
    },
    {
        zigbeeModel: ["100052994200", "100052994300", "100051841900", "100051842100", "100051842200"],
        model: "100052994200",
        vendor: "Atlantic Group",
        description: "Nirvana+ connected radiator vertical 1500W",
        whiteLabel: [
            {
                model: "100052994300",
                description: "Nirvana+ connected radiator vertical 2000W",
                fingerprint: [{ modelID: "100052994300" }, { modelID: "100052994300\u0000" }],
            },
            // Agilia+ vertical variants.
            {
                model: "100051841900",
                description: "Agilia+ connected radiator vertical 1000W",
                fingerprint: [{ modelID: "100051841900" }, { modelID: "100051841900\u0000" }],
            },
            {
                model: "100051842100",
                description: "Agilia+ connected radiator vertical 1500W",
                fingerprint: [{ modelID: "100051842100" }, { modelID: "100051842100\u0000" }],
            },
            {
                model: "100051842200",
                description: "Agilia+ connected radiator vertical 1800W",
                fingerprint: [{ modelID: "100051842200" }, { modelID: "100051842200\u0000" }],
            },
        ],
        extend: atlanticPlusRadiatorExtend({ horizontal: false }),
    },
    {
        zigbeeModel: ["100050768800"],
        model: "100050768800",
        vendor: "Atlantic Group",
        description: "Divali Neo connected radiator vertical with light",
        extend: atlanticPlusRadiatorExtend({ horizontal: false, light: true }),
    },
    {
        zigbeeModel: ["100050072300"],
        model: "100050072300",
        vendor: "Atlantic Group",
        description: "Sauter Kartala connected radiator horizontal 1000W",
        fromZigbee: [
            {
                cluster: "hvacThermostat",
                type: ["attributeReport", "readResponse"],
                convert: (model, msg, publish, options, meta) => {
                    if (msg.data.heatingDemand !== undefined) {
                        return { running_state: msg.data.heatingDemand > 0 ? "heat" : "idle" };
                    }
                },
            },
        ],
        toZigbee: [
            {
                key: ["running_state"],
                convertGet: async (entity, key, meta) => {
                    await entity.read("hvacThermostat", ["heatingDemand"]);
                },
            },
        ],
        extend: [
            m.deviceAddCustomCluster("hvacThermostat", {
                name: "hvacThermostat",
                ID: zigbee_herdsman_1.Zcl.Clusters.hvacThermostat.ID,
                attributes: {
                    windowDetection: {
                        name: "windowDetection",
                        ID: 0x428a,
                        type: zigbee_herdsman_1.Zcl.DataType.BOOLEAN,
                        manufacturerCode: zigbee_herdsman_1.Zcl.ManufacturerCode.ATLANTIC_GROUP,
                        write: true,
                    },
                    windowOpen: { name: "windowOpen", ID: 0x4298, type: zigbee_herdsman_1.Zcl.DataType.BOOLEAN, manufacturerCode: zigbee_herdsman_1.Zcl.ManufacturerCode.ATLANTIC_GROUP },
                    effectiveHeatingSetpoint: {
                        name: "effectiveHeatingSetpoint",
                        ID: 0x42ab,
                        type: zigbee_herdsman_1.Zcl.DataType.INT16,
                        manufacturerCode: zigbee_herdsman_1.Zcl.ManufacturerCode.ATLANTIC_GROUP,
                    },
                    heatingDemand: {
                        name: "heatingDemand",
                        ID: 0x42ac,
                        type: zigbee_herdsman_1.Zcl.DataType.UINT8,
                        manufacturerCode: zigbee_herdsman_1.Zcl.ManufacturerCode.ATLANTIC_GROUP,
                    },
                    internalTemperature: {
                        name: "internalTemperature",
                        ID: 0x42b4,
                        type: zigbee_herdsman_1.Zcl.DataType.INT16,
                        manufacturerCode: zigbee_herdsman_1.Zcl.ManufacturerCode.ATLANTIC_GROUP,
                    },
                },
                commands: {},
                commandsResponse: {},
            }),
            m.identify(),
            // runningState is unsupported and heatingState is only set while heating at full power, running_state is mapped from heatingDemand instead
            m.thermostat({
                localTemperature: {},
                setpoints: { values: { occupiedHeatingSetpoint: { min: 7, max: 28, step: 0.5 } } },
                systemMode: { values: ["off", "heat"] },
                runningState: { values: ["idle", "heat"], toZigbee: { skip: true }, configure: { skip: true } },
            }),
            m.occupancy(),
            m.electricityMeter({
                power: { cluster: "electrical", multiplier: 1, divisor: 1 },
                energy: { multiplier: 1, divisor: 1000, max: "1_HOUR" },
                voltage: false,
                current: false,
            }),
            m.binary({
                name: "window_detection",
                cluster: "hvacThermostat",
                attribute: "windowDetection",
                valueOn: ["ON", 1],
                valueOff: ["OFF", 0],
                reporting: false,
                entityCategory: "config",
                description: "Stops heating when an open window is detected",
            }),
            m.binary({
                name: "window_open",
                cluster: "hvacThermostat",
                attribute: "windowOpen",
                access: "STATE",
                valueOn: [true, 1],
                valueOff: [false, 0],
                description: "Open window detected",
            }),
            m.numeric({
                name: "pi_heating_demand",
                cluster: "hvacThermostat",
                attribute: "heatingDemand",
                access: "STATE",
                unit: "%",
                description: "Heating duty cycle",
            }),
            m.numeric({
                name: "effective_heating_setpoint",
                cluster: "hvacThermostat",
                attribute: "effectiveHeatingSetpoint",
                access: "STATE",
                unit: "°C",
                scale: 100,
                description: "Setpoint actually applied by the radiator (7 °C while a window is open)",
            }),
            m.numeric({
                name: "internal_temperature",
                cluster: "hvacThermostat",
                attribute: "internalTemperature",
                access: "STATE",
                unit: "°C",
                scale: 100,
                entityCategory: "diagnostic",
                description: "Internal temperature of the radiator",
            }),
            m.enumLookup({
                name: "keypad_lockout",
                cluster: "hvacUserInterfaceCfg",
                attribute: "keypadLockout",
                lookup: { unlocked: 0, partial: 1, settings_locked: 2, full: 5 },
                description: "Restricted access, can only be changed over Zigbee: partial = some settings disabled, settings_locked = only temperature adjustable, full = everything locked",
            }),
        ],
    },
    {
        zigbeeModel: ["100042838900", "100042838900 "],
        model: "100042838900",
        vendor: "Atlantic Group",
        description: "Thermor Equateur 5 electric radiator",
        fromZigbee: [fz.thermostat, fz.occupancy, fz.metering],
        toZigbee: [tz.thermostat_local_temperature, tz.thermostat_occupied_heating_setpoint, tz.thermostat_system_mode, tz.currentsummdelivered],
        exposes: [
            e.climate().withLocalTemperature().withSetpoint("occupied_heating_setpoint", 7, 28, 0.5).withSystemMode(["off", "heat"]),
            e.occupancy(),
            e.energy().withAccess(ea.STATE_GET),
        ],
        configure: async (device, coordinatorEndpoint) => {
            const endpoint = device.getEndpoint(1);
            await reporting.bind(endpoint, coordinatorEndpoint, ["hvacThermostat", "msOccupancySensing", "seMetering"]);
            await reporting.thermostatTemperature(endpoint);
            await reporting.thermostatOccupiedHeatingSetpoint(endpoint);
            await reporting.thermostatSystemMode(endpoint);
            await reporting.occupancy(endpoint);
            await reporting.currentSummDelivered(endpoint);
            // The device reports seMetering multiplier=1000/divisor=1000 while currentSummDelivered is in Wh
            endpoint.saveClusterAttributeKeyValue("seMetering", { multiplier: 1, divisor: 1000 });
        },
    },
    {
        zigbeeModel: ["100040070400"],
        model: "100040070400",
        vendor: "Atlantic Group",
        description: "Thermor 400704 thermostat for electric underfloor heating",
        fromZigbee: [
            {
                cluster: "hvacThermostat",
                type: ["attributeReport", "readResponse"],
                convert: (model, msg, publish, options, meta) => {
                    // heatingState (17049) stays at heating while the mat is off, the duty cycle follows the actual heating
                    if (msg.data.heatingDemand !== undefined) {
                        return { running_state: msg.data.heatingDemand > 0 ? "heat" : "idle" };
                    }
                },
            },
        ],
        toZigbee: [
            {
                key: ["running_state"],
                convertGet: async (entity, key, meta) => {
                    await entity.read("hvacThermostat", ["heatingDemand"]);
                },
            },
        ],
        extend: [
            m.deviceAddCustomCluster("hvacThermostat", {
                name: "hvacThermostat",
                ID: zigbee_herdsman_1.Zcl.Clusters.hvacThermostat.ID,
                attributes: {
                    connectedLoad: {
                        name: "connectedLoad",
                        ID: 17030,
                        type: zigbee_herdsman_1.Zcl.DataType.UINT16,
                        manufacturerCode: zigbee_herdsman_1.Zcl.ManufacturerCode.ATLANTIC_GROUP,
                    },
                    windowDetection: {
                        name: "windowDetection",
                        ID: 17034,
                        type: zigbee_herdsman_1.Zcl.DataType.BOOLEAN,
                        manufacturerCode: zigbee_herdsman_1.Zcl.ManufacturerCode.ATLANTIC_GROUP,
                        write: true,
                    },
                    heatingDemand: {
                        name: "heatingDemand",
                        ID: 17068,
                        type: zigbee_herdsman_1.Zcl.DataType.UINT8,
                        manufacturerCode: zigbee_herdsman_1.Zcl.ManufacturerCode.ATLANTIC_GROUP,
                    },
                    powerBoardTemperature: {
                        name: "powerBoardTemperature",
                        ID: 17075,
                        type: zigbee_herdsman_1.Zcl.DataType.INT16,
                        manufacturerCode: zigbee_herdsman_1.Zcl.ManufacturerCode.ATLANTIC_GROUP,
                    },
                },
                commands: {},
                commandsResponse: {},
            }),
            m.identify(),
            // runningState and pIHeatingDemand are unsupported, running_state is mapped from heatingDemand instead
            m.thermostat({
                localTemperature: {},
                setpoints: { values: { occupiedHeatingSetpoint: { min: 7, max: 28, step: 0.5 } } },
                systemMode: { values: ["off", "heat"] },
                runningState: { values: ["idle", "heat"], toZigbee: { skip: true }, configure: { skip: true } },
            }),
            // currentSummDelivered is in Wh while the device reports multiplier=1000/divisor=1000
            m.electricityMeter({ cluster: "metering", power: false, energy: { multiplier: 1, divisor: 1000 } }),
            // Manufacturer specific attributes are not reportable
            m.binary({
                name: "window_detection",
                cluster: "hvacThermostat",
                attribute: "windowDetection",
                valueOn: ["ON", 1],
                valueOff: ["OFF", 0],
                reporting: false,
                entityCategory: "config",
                description: "Stops heating when an open window is detected",
            }),
            m.numeric({
                name: "pi_heating_demand",
                cluster: "hvacThermostat",
                attribute: "heatingDemand",
                access: "STATE_GET",
                reporting: false,
                unit: "%",
                description: "Heating duty cycle",
            }),
            m.numeric({
                name: "connected_load",
                cluster: "hvacThermostat",
                attribute: "connectedLoad",
                access: "STATE_GET",
                reporting: false,
                unit: "W",
                entityCategory: "diagnostic",
                description: "Power of the heating mat set at commissioning",
            }),
            m.numeric({
                name: "device_temperature",
                cluster: "hvacThermostat",
                attribute: "powerBoardTemperature",
                access: "STATE_GET",
                reporting: false,
                unit: "°C",
                scale: 100,
                entityCategory: "diagnostic",
                description: "Temperature of the power board",
            }),
        ],
    },
];
//# sourceMappingURL=atlantic.js.map
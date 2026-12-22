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
Object.defineProperty(exports, "__esModule", { value: true });
exports.definitions = void 0;
const zigbee_herdsman_1 = require("zigbee-herdsman");
const exposes = __importStar(require("../lib/exposes"));
const m = __importStar(require("../lib/modernExtend"));
const e = exposes.presets;
const ea = exposes.access;
const PILOT_WIRE_CLUSTER = "heatzyPilotWire";
const BLE_OTA_CLUSTER = "heatzyBleOta";
const pilotWireModes = {
    off: 0x00,
    comfort: 0x01,
    eco: 0x02,
    frost_protection: 0x03,
    "comfort_-1": 0x04,
    "comfort_-2": 0x05,
};
const bleOtaStates = {
    disabled: 0,
    advertising: 1,
    connected: 2,
    receiving: 3,
    verifying: 4,
};
const bleOtaControl = {
    exposes: [e.binary("ble_ota", ea.ALL, "ON", "OFF").withDescription("Open or close the Bluetooth OTA window")],
    fromZigbee: [
        {
            cluster: BLE_OTA_CLUSTER,
            type: ["attributeReport", "readResponse"],
            convert: (model, msg) => {
                if (msg.data.state === undefined)
                    return;
                return { ble_ota: msg.data.state === bleOtaStates.disabled ? "OFF" : "ON" };
            },
        },
    ],
    toZigbee: [
        {
            key: ["ble_ota"],
            convertSet: async (entity, key, value, meta) => {
                if (value !== "ON" && value !== "OFF") {
                    throw new Error("ble_ota accepts only ON or OFF");
                }
                const endpoint = meta.device.getEndpoint(11);
                if (!endpoint) {
                    throw new Error("BLE OTA endpoint is unavailable; update the device firmware and re-interview it");
                }
                const command = value === "ON" ? "startBleOta" : "stopBleOta";
                await endpoint.command(BLE_OTA_CLUSTER, command, {});
                const state = await endpoint.read(BLE_OTA_CLUSTER, ["state"]);
                return { state: { ble_ota: state.state === bleOtaStates.disabled ? "OFF" : "ON" } };
            },
            convertGet: async (entity, key, meta) => {
                const endpoint = meta.device.getEndpoint(11);
                if (!endpoint) {
                    throw new Error("BLE OTA endpoint is unavailable; update the device firmware and re-interview it");
                }
                await endpoint.read(BLE_OTA_CLUSTER, ["state"]);
            },
        },
    ],
    isModernExtend: true,
};
exports.definitions = [
    {
        fingerprint: [{ type: "Router", manufacturerName: "Heatzy", modelID: "micro-duo" }],
        model: "micro-duo",
        vendor: "Heatzy",
        description: "Pilot wire controller with relay, energy metering and Bluetooth OTA",
        ota: true,
        extend: [
            m.deviceEndpoints({ endpoints: { relay: 10, pilot_wire: 1, ble_ota: 11 } }),
            m.onOff({ endpointNames: ["relay"], powerOnBehavior: false }),
            m.electricityMeter({
                endpointNames: ["relay"],
                voltage: false,
                current: false,
                acFrequency: false,
                powerFactor: false,
                apparentPower: false,
                configureReporting: true,
            }),
            m.deviceAddCustomCluster(PILOT_WIRE_CLUSTER, {
                name: PILOT_WIRE_CLUSTER,
                ID: 0xfc00,
                attributes: {
                    mode: { name: "mode", ID: 0x0000, type: zigbee_herdsman_1.Zcl.DataType.UINT8, write: true },
                },
                commands: {},
                commandsResponse: {},
            }),
            m.enumLookup({
                name: "pilot_wire_mode",
                cluster: PILOT_WIRE_CLUSTER,
                attribute: { ID: 0x0000, type: zigbee_herdsman_1.Zcl.DataType.UINT8 },
                lookup: pilotWireModes,
                description: "Pilot wire mode",
                endpointName: "pilot_wire",
                reporting: { min: "MIN", max: "MAX", change: 1 },
            }),
            m.deviceAddCustomCluster(BLE_OTA_CLUSTER, {
                name: BLE_OTA_CLUSTER,
                ID: 0xfc01,
                attributes: {
                    state: { name: "state", ID: 0x0000, type: zigbee_herdsman_1.Zcl.DataType.UINT8 },
                },
                commands: {
                    startBleOta: { name: "startBleOta", ID: 0x00, parameters: [] },
                    stopBleOta: { name: "stopBleOta", ID: 0x01, parameters: [] },
                },
                commandsResponse: {},
            }),
            m.enumLookup({
                name: "ble_ota_status",
                cluster: BLE_OTA_CLUSTER,
                attribute: { ID: 0x0000, type: zigbee_herdsman_1.Zcl.DataType.UINT8 },
                lookup: bleOtaStates,
                description: "Current Bluetooth OTA state",
                endpointName: "ble_ota",
                access: "STATE_GET",
                reporting: { min: "MIN", max: "MAX", change: 1 },
            }),
            bleOtaControl,
        ],
    },
];
//# sourceMappingURL=heatzy.js.map
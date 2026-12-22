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
const logger_1 = require("../lib/logger");
const m = __importStar(require("../lib/modernExtend"));
const NS = "zhc:nobo";
// Device falls back to a 7 °C setpoint after losing the connection for ~5 minutes without reporting it,
// read the state on start and announce so it isn't stale after a Z2M restart or reconnect.
const readStateOnReconnect = {
    onEvent: [
        async (event) => {
            if (event.type === "start" || event.type === "deviceAnnounce") {
                await event.data.device
                    .getEndpoint(1)
                    .read("hvacThermostat", ["occupiedHeatingSetpoint", "unoccupiedHeatingSetpoint", "systemMode", "runningMode", "localTemp"])
                    .catch((error) => logger_1.logger.warning(`Failed to read thermostat state of '${event.data.options.friendly_name}' (${error})`, NS));
            }
        },
    ],
    isModernExtend: true,
};
exports.definitions = [
    {
        zigbeeModel: ["SWT-IZ"],
        model: "SWT-IZ",
        vendor: "Nobø",
        description: "Smart thermostat for floor heating control",
        extend: [
            m.identify(),
            m.thermostat({
                systemMode: { values: ["off", "heat"] },
                runningMode: { values: ["off", "heat"] },
                setpoints: {
                    values: {
                        occupiedHeatingSetpoint: { min: 7, max: 32, step: 1 },
                        unoccupiedHeatingSetpoint: { min: 7, max: 32, step: 1 },
                    },
                },
                localTemperature: {
                    values: {
                        description: "Current temperature measured by the internal sensor",
                    },
                },
            }),
            readStateOnReconnect,
        ],
    },
    {
        zigbeeModel: ["SPC-IZ"],
        model: "SPC-IZ",
        vendor: "Nobø",
        description: "Control unit for panel heaters",
        extend: [
            m.identify(),
            m.thermostat({
                systemMode: { values: ["off", "heat"] },
                runningMode: { values: ["off", "heat"] },
                setpoints: {
                    values: {
                        occupiedHeatingSetpoint: { min: 7, max: 32, step: 1 },
                        unoccupiedHeatingSetpoint: { min: 7, max: 32, step: 1 },
                    },
                },
                localTemperature: {
                    values: {
                        description: "Current temperature measured by the internal sensor",
                    },
                },
            }),
            readStateOnReconnect,
        ],
    },
];
//# sourceMappingURL=nobo.js.map
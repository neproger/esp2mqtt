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
const exposes = __importStar(require("../lib/exposes"));
const reporting = __importStar(require("../lib/reporting"));
const tuya = __importStar(require("../lib/tuya"));
const utils = __importStar(require("../lib/utils"));
const e = exposes.presets;
const ea = exposes.access;
exports.definitions = [
    {
        fingerprint: tuya.fingerprint("TS0001", ["_TZ3000_majwnphg", "_TZ3000_6axxqqi2", "_TZ3000_zw7yf6yk"]),
        model: "JR-ZDS01",
        vendor: "Girier",
        description: "1 gang mini switch",
        extend: [tuya.modernExtend.tuyaBase(), tuya.modernExtend.tuyaOnOff({ switchType: true })],
        configure: async (device, coordinatorEndpoint) => {
            await reporting.bind(device.getEndpoint(1), coordinatorEndpoint, ["genOnOff"]);
        },
    },
    {
        fingerprint: tuya.fingerprint("TS0601", ["_TZE28C1000000_ntqql63p"]),
        model: "TS0601_GIRIER",
        vendor: "Girier",
        description: "Ceiling presence sensor",
        extend: [tuya.modernExtend.tuyaBase({ dp: true, queryOnConfigure: true })],
        exposes: [
            e.occupancy(),
            e.presence(),
            e.enum("presence_state", ea.STATE, ["absence", "presence", "sensor_close"]).withDescription("Presence state reported by the sensor"),
            e
                .numeric("presence_delay", ea.STATE_SET)
                .withUnit("s")
                .withValueMin(0)
                .withValueMax(1800)
                .withValueStep(1)
                .withDescription("Delay before reporting absence"),
            e
                .numeric("detection_distance", ea.STATE_SET)
                .withUnit("m")
                .withValueMin(0)
                .withValueMax(7)
                .withValueStep(0.7)
                .withDescription("Maximum enabled detection zone in 0.7 m steps; 0 disables all zones"),
        ],
        meta: {
            tuyaSendCommand: "dataRequest",
            tuyaDatapoints: [
                [
                    1,
                    null,
                    {
                        from: (value) => ({
                            presence: value === 1 || value === 2,
                            occupancy: value === 1 || value === 2,
                            presence_state: { 0: "absence", 1: "presence", 2: "sensor_close" }[value],
                        }),
                    },
                ],
                [
                    106,
                    "presence_delay",
                    {
                        from: (value) => value,
                        to: (value) => {
                            utils.assertNumber(value);
                            if (!Number.isInteger(value) || value < 0 || value > 1800) {
                                throw new Error("presence_delay must be an integer between 0 and 1800");
                            }
                            return value;
                        },
                    },
                ],
                [
                    117,
                    "detection_distance",
                    {
                        from: (value) => {
                            const zones = Array.from(value);
                            if (zones.length !== 10 || zones.some((zone) => zone !== 0 && zone !== 1))
                                return null;
                            const count = zones.filter((zone) => zone === 1).length;
                            // A noncontiguous mask is not representable as one maximum distance.
                            if (zones.some((zone, i) => zone !== (i < count ? 1 : 0)))
                                return null;
                            return Math.round(count * 7) / 10;
                        },
                        to: (value) => {
                            utils.assertNumber(value);
                            const count = Math.round(value / 0.7);
                            if (!Number.isFinite(value) || value < 0 || value > 7 || Math.abs(value / 0.7 - count) > 1e-8) {
                                throw new Error("detection_distance must be between 0 and 7 m in 0.7 m steps");
                            }
                            return Array.from({ length: 10 }, (_, i) => (i < count ? 1 : 0));
                        },
                    },
                ],
            ],
        },
    },
];
//# sourceMappingURL=girier.js.map
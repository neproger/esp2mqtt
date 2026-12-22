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
const logger_1 = require("../lib/logger");
const globalStore = __importStar(require("../lib/store"));
const tuya = __importStar(require("../lib/tuya"));
const utils = __importStar(require("../lib/utils"));
const e = exposes.presets;
const ea = exposes.access;
const favoritePositionKey = "sygonix_favorite_position";
exports.definitions = [
    {
        fingerprint: tuya.fingerprint("TS0601", ["_TZE284_hva0ao7p"]),
        model: "SY-6872860",
        vendor: "Sygonix",
        description: "Tubular motor",
        extend: [tuya.modernExtend.tuyaBase({ dp: true, queryOnConfigure: true, queryOnDeviceAnnounce: true })],
        options: [exposes.options.invert_cover()],
        toZigbee: [
            {
                ...tuya.tz.datapoints,
                convertSet: (entity, key, value, meta) => {
                    utils.assertEndpoint(entity);
                    if (["favorite_position", "cover_limit", "motor_direction"].some((property) => property in meta.message)) {
                        globalStore.clearValue(meta.device, favoritePositionKey);
                    }
                    return tuya.tz.datapoints.convertSet(entity, key, value, meta);
                },
                convertGet: async (entity, key, meta) => {
                    utils.assertEndpoint(entity);
                    if (key !== "position")
                        throw new Error(`Getting '${key}' is not supported`);
                    globalStore.clearValue(meta.device, favoritePositionKey);
                    await entity.command("manuSpecificTuya", "dataQuery", {});
                },
            },
        ],
        onEvent: async (event) => {
            if (event.type === "stop") {
                globalStore.clearValue(event.data.ieeeAddr, favoritePositionKey);
            }
            else if (event.type === "start" || event.type === "deviceAnnounce") {
                globalStore.clearValue(event.data.device, favoritePositionKey);
                if (event.type === "start") {
                    await event.data.device.endpoints[0]
                        .command("manuSpecificTuya", "dataQuery", {})
                        .catch((error) => logger_1.logger.warning(`Failed to query Sygonix status on startup: ${error}`, "zhc:sygonix"));
                }
            }
        },
        exposes: [
            e.cover_position(),
            e.battery(),
            tuya.exposes.motorState(),
            tuya.exposes
                .motorDirection()
                .withDescription("Motor rotation direction. Changing direction clears the limit positions and preferred position"),
            e
                .enum("cover_limit", ea.SET, ["up", "down"])
                .withDescription("Move to the desired position, stop, then save it as the upper or lower limit")
                .withCategory("config"),
            tuya.exposes
                .favoritePosition()
                .withDescription("Preferred position in the motor's native scale (not affected by invert_cover); 0 means unset"),
            e
                .enum("goto_favorite", ea.SET, ["recall"])
                .withLabel("Go to favorite")
                .withDescription("Move to the preferred position reported by the motor"),
            e.numeric("travel_time", ea.STATE).withUnit("ms").withDescription("Calibrated travel time").withCategory("diagnostic"),
        ],
        meta: {
            tuyaDatapoints: [
                [
                    1,
                    "motor_state",
                    {
                        from: (value, meta, options) => utils.getFromLookup(options.invert_cover ? 2 - value : value, { 0: "opening", 1: "stopped", 2: "closing" }),
                    },
                ],
                [
                    1,
                    "state",
                    {
                        to: (value, meta) => tuya.valueConverter.coverAction.to(meta.options.invert_cover
                            ? utils.getFromLookup(value, { OPEN: "CLOSE", CLOSE: "OPEN", STOP: "STOP", CONTINUE: "CONTINUE" })
                            : value, meta),
                    },
                    { optimistic: false },
                ],
                // DP2 = set, DP3 = report
                [2, "position", { to: tuya.valueConverter.coverPosition.to }, { optimistic: false }],
                [
                    2,
                    "goto_favorite",
                    {
                        to: (value, meta) => {
                            if (value !== "recall")
                                throw new Error("goto_favorite must be 'recall'");
                            const position = globalStore.getValue(meta.device, favoritePositionKey);
                            if (position === undefined)
                                throw new Error("Favorite position has not been reported; query the current position first");
                            if (!Number.isInteger(position) || position < 1 || position > 100) {
                                throw new Error("Favorite position is unset or invalid; the motor must report an integer from 1 to 100");
                            }
                            return position;
                        },
                    },
                    { optimistic: false },
                ],
                [
                    3,
                    null,
                    {
                        from: (value, meta, options) => {
                            const position = options.invert_cover ? 100 - value : value;
                            return { position, state: position === 0 ? "CLOSE" : "OPEN" };
                        },
                    },
                ],
                [5, "motor_direction", tuya.valueConverter.tubularMotorDirection],
                [10, "travel_time", tuya.valueConverter.raw],
                [13, "battery", tuya.valueConverter.raw],
                [16, "cover_limit", tuya.valueConverterBasic.lookup({ up: tuya.enum(0), down: tuya.enum(1) })],
                [
                    19,
                    "favorite_position",
                    {
                        ...tuya.valueConverter.raw,
                        from: (value, meta) => {
                            // Recall only confirmed native values, never retained or optimistic MQTT state.
                            globalStore.putValue(meta.device, favoritePositionKey, value);
                            return value;
                        },
                    },
                    { optimistic: false },
                ],
            ],
        },
    },
];
//# sourceMappingURL=sygonix.js.map
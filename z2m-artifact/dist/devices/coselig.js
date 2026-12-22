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
const m = __importStar(require("../lib/modernExtend"));
const channels = ["ch1", "ch2", "ch3", "ch4"];
exports.definitions = [
    {
        zigbeeModel: ["H2-ZB-SW-V1"],
        model: "H2-ZB-SW-V1",
        vendor: "Coselig",
        description: "Four-channel switch",
        ota: true,
        extend: [
            m.deviceEndpoints({ endpoints: { ch1: 1, ch2: 2, ch3: 3, ch4: 4 } }),
            m.deviceAddCustomCluster("h2ActionEvent", {
                name: "h2ActionEvent",
                ID: 0xfc10,
                attributes: {},
                commands: {
                    actionEvent: {
                        name: "actionEvent",
                        ID: 0x00,
                        parameters: [
                            { name: "action", type: zigbee_herdsman_1.Zcl.DataType.UINT8 },
                            { name: "sequence", type: zigbee_herdsman_1.Zcl.DataType.UINT16 },
                        ],
                    },
                },
                commandsResponse: {},
            }),
            m.actionEnumLookup({
                cluster: "h2ActionEvent",
                commands: ["commandActionEvent"],
                attribute: "action",
                endpointNames: channels,
                actionLookup: {
                    toggle: 1,
                    brightness_move_up: 2,
                    brightness_move_down: 3,
                    brightness_stop: 4,
                    color_temperature_cool: 5,
                    color_temperature_warm: 6,
                    color_temperature_move_cooler: 7,
                    color_temperature_move_warmer: 8,
                    color_temperature_stop: 9,
                    on: 10,
                    off: 11,
                    scene: 12,
                },
            }),
            ...channels.map((endpointName) => m.enumLookup({
                name: "mode",
                endpointName,
                cluster: "genMultistateValue",
                attribute: "presentValue",
                lookup: { button_multi: 0, button_toggle: 1, button_scene: 2, rocker_toggle: 3, rocker_follow: 4, rocker_reverse: 5 },
                description: "Input mode of the channel",
                reporting: { min: 0, max: "1_HOUR", change: 0 },
                entityCategory: "config",
            })),
        ],
    },
];
//# sourceMappingURL=coselig.js.map
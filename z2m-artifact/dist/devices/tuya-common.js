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
const node_util_1 = require("node:util");
const zigbee_herdsman_1 = require("zigbee-herdsman");
const zcl_1 = require("zigbee-herdsman/dist/zspec/zcl");
const fz = __importStar(require("../converters/fromZigbee"));
const tz = __importStar(require("../converters/toZigbee"));
const libColor = __importStar(require("../lib/color"));
const constants_1 = require("../lib/constants");
const exposes = __importStar(require("../lib/exposes"));
const legacy = __importStar(require("../lib/legacy"));
const logger_1 = require("../lib/logger");
const m = __importStar(require("../lib/modernExtend"));
const reporting = __importStar(require("../lib/reporting"));
const globalStore = __importStar(require("../lib/store"));
const tuya = __importStar(require("../lib/tuya"));
const utils = __importStar(require("../lib/utils"));
const utils_1 = require("../lib/utils");
const zosung = __importStar(require("../lib/zosung"));
const NS = "zhc:tuya";
const { tuyaLight, tuyaBase, tuyaMagicPacket, dpBinary, dpNumeric, dpEnumLookup, tuyaWeatherForecast } = tuya.modernExtend;
const e = exposes.presets;
const ea = exposes.access;
const te = tuya.exposes;
const tvc = tuya.valueConverter;
const t3eAction = (action) => ({ from: (value) => (value === 0 ? { action } : {}) });
const fzZosung = zosung.fzZosung;
const tzZosung = zosung.tzZosung;
const ez = zosung.presetsZosung;
// EARU EAYCBM-Z DP 18: overcurrent (1), overvoltage (3) and undervoltage (4) alarms
const eaycbmThresholds = tuya.valueConverterBasic.thresholdBlocks([
    [1, "over_current"],
    [3, "over_voltage"],
    [4, "under_voltage"],
]);
const storeLocal = {
    getPrivatePJ1203A: (device) => {
        let priv = globalStore.getValue(device, "private_state");
        if (priv === undefined) {
            //
            // The PJ-1203A is sending quick sequences of messages containing a single datapoint.
            // A sequence occurs every `update_frequency` seconds (10s by default)
            //
            // A typical sequence is composed of two identical groups for channel a and b.
            //
            //     102 energy_flow_a
            //     112 voltage
            //     113 current_a
            //     101 power_a
            //     110 power_factor_a
            //     111 ac_frequency
            //     115 power_ab
            //     ---
            //     104 energy_flow_b
            //     112 voltage
            //     114 current_b
            //     105 power_b
            //     121 power_factor_b
            //     111 ac_frequency
            //     115 power_ab
            //
            // It should be noted that when no current is detected on channel x then
            // energy_flow_x is not emitted and current_x==0, power_x==0 and power_factor_x==100.
            //
            // The other datapoints are emitted every few minutes.
            //
            // There is a known issue on the _TZE204_81yrt3lo (with appVersion 74, stackVersion 0 and hwVersion 1).
            // The energy_flow datapoints are (incorrectly) emitted during the next update. This is quite problematic
            // because that means that the direction can be inverted for up to update_frequency seconds.
            //
            // The features implemented here are
            //   - cache the datapoints for each channel and publish them together.
            //   - (OPTIONAL) solve the issue described above by waiting for the next energy flow datapoint
            //     before publishing the cached channel data.
            //   - (OPTIONAL) provide signed power instead of energy flow.
            //   - detect missing or reordered Zigbee message using the Tuya 'seq' attribute and invalidate
            //     cached data accordingly.
            //
            priv = {
                // Cached values for both channels
                sign_a: null,
                sign_b: null,
                power_a: null,
                power_b: null,
                current_a: null,
                current_b: null,
                power_factor_a: null,
                power_factor_b: null,
                timestamp_a: null,
                timestamp_b: null,
                // Used to detect missing or misordered messages.
                last_seq: -99999,
                // Do all PJ-1203A increment seq by 256? If not, then this is
                // the value that will have to be customized.
                seq_inc: 256,
                // Also need to save the last published SIGNED values of
                // power_a and power_b to recompute power_ab on the fly.
                pub_power_a: null,
                pub_power_b: null,
                recompute_power_ab: function (result) {
                    let modified = false;
                    if ("power_a" in result) {
                        this.pub_power_a = result.power_a * (result.energy_flow_a === "producing" ? -1 : 1);
                        modified = true;
                    }
                    if ("power_b" in result) {
                        this.pub_power_b = result.power_b * (result.energy_flow_b === "producing" ? -1 : 1);
                        modified = true;
                    }
                    if (modified) {
                        if (this.pub_power_a !== null && this.pub_power_b !== null) {
                            // Cancel and reapply the scaling by 10 to avoid floating-point rounding errors
                            // such as 79.8 - 37.1 = 42.699999999999996
                            result.power_ab = Math.round(10 * this.pub_power_a + 10 * this.pub_power_b) / 10;
                        }
                    }
                },
                flush: function (result, channel, options) {
                    const sign = this[`sign_${channel}`];
                    const power = this[`power_${channel}`];
                    const current = this[`current_${channel}`];
                    const powerFactor = this[`power_factor_${channel}`];
                    this[`sign_${channel}`] = this[`power_${channel}`] = this[`current_${channel}`] = this[`power_factor_${channel}`] = null;
                    // Only publish if the set is complete otherwise discard everything.
                    if (sign !== null && power !== null && current !== null && powerFactor !== null) {
                        const signedPowerKey = `signed_power_${channel}`;
                        const invertedEnergyFlowKey = `invert_energy_flow_${channel}`;
                        const signedPower = options[signedPowerKey] != null ? options[signedPowerKey] : false;
                        const invertedEnergyFlow = options[invertedEnergyFlowKey] != null ? options[invertedEnergyFlowKey] : false;
                        if (signedPower) {
                            result[`power_${channel}`] = sign * power;
                            result[`energy_flow_${channel}`] = "sign";
                        }
                        else {
                            result[`power_${channel}`] = power;
                            result[`energy_flow_${channel}`] = sign * (invertedEnergyFlow ? -1 : 1) >= 0 ? "consuming" : "producing";
                        }
                        result[`timestamp_${channel}`] = this[`timestamp_${channel}`];
                        result[`current_${channel}`] = current;
                        result[`power_factor_${channel}`] = powerFactor;
                        this.recompute_power_ab(result);
                        return true;
                    }
                    return false;
                },
                // When the device does not detect any flow, it stops sending
                // the energy_flow datapoint (102 and 104) and always set
                // current_x=0, power_x=0 and power_factor_x=100.
                //
                // So if we see a datapoint with current==0 or power==0
                // then we can safely assume that we are in that zero energy state.
                //
                // Also, the publication of a zero energy state is not delayed
                // when option late_energy_flow_a|b is set.
                flushZero: function (result, channel, options) {
                    this[`sign_${channel}`] = +1;
                    this[`power_${channel}`] = 0;
                    this[`timestamp_${channel}`] = new Date().toISOString();
                    this[`current_${channel}`] = 0;
                    this[`power_factor_${channel}`] = 100;
                    this.flush(result, channel, options);
                },
                // Some times the device sends a single zero value (either power or current).
                // This is most likely a glitch. We flush all values but set them to null
                // to indicate that they are not valid.
                //
                flushNull: function (result, channel, options) {
                    this[`sign_${channel}`] = null;
                    this[`power_${channel}`] = null;
                    this[`current_${channel}`] = null;
                    this[`power_factor_${channel}`] = null;
                    this.flush(result, channel, options);
                },
                clear: () => {
                    priv.sign_a = null;
                    priv.sign_b = null;
                    priv.power_a = null;
                    priv.power_b = null;
                    priv.current_a = null;
                    priv.current_b = null;
                    priv.power_factor_a = null;
                    priv.power_factor_b = null;
                    // Used to detect single zero values
                    priv.zero_power_a = null;
                    priv.zero_power_b = null;
                    priv.zero_current_a = null;
                    priv.zero_current_b = null;
                },
            };
            globalStore.putValue(device, "private_state", priv);
        }
        return priv;
    },
};
const convLocal = {
    mgDim02zBrightness: {
        from: (value) => {
            return tvc.scale0_254to0_1000.from(value);
        },
        to: async (value, meta) => {
            utils.assertNumber(value, "brightness");
            const entity = meta.device.endpoints[0];
            if (value <= 0) {
                await tuya.sendDataPointBool(entity, 141, false, "dataRequest", 1);
                return;
            }
            const clamped = Math.min(254, Math.max(1, value));
            if (meta.message.state == null) {
                await tuya.sendDataPointBool(entity, 141, true, "dataRequest", 1);
            }
            return tvc.scale0_254to0_1000.to(clamped);
        },
    },
    novaDigitalToDmBrightness: {
        from: (value) => {
            const clamped = Math.max(10, Math.min(1000, Number(value) || 10));
            return Math.round(((clamped - 10) * 254) / 990);
        },
        to: (value) => {
            const clamped = Math.max(0, Math.min(254, Number(value) || 0));
            return Math.round(10 + (clamped * 990) / 254);
        },
    },
    novaDigitalToDmBrightnessPercent: {
        from: (value) => {
            const clamped = Math.max(10, Math.min(1000, Number(value) || 10));
            return Math.round(clamped / 10);
        },
        to: (value) => {
            const clamped = Math.max(1, Math.min(100, Number(value) || 1));
            return Math.round(clamped * 10);
        },
    },
    novaDigitalToWkInching: {
        from: (value) => {
            const buffer = Buffer.isBuffer(value)
                ? value
                : typeof value === "string"
                    ? Buffer.from(value, "base64")
                    : Array.isArray(value)
                        ? Buffer.from(value)
                        : Buffer.alloc(0);
            if (buffer.length < 3) {
                return 0;
            }
            const enabled = buffer.readUInt8(0) === 1;
            const totalSeconds = buffer.readUInt16BE(1);
            return enabled ? totalSeconds : 0;
        },
        to: (value) => {
            const totalSeconds = Math.max(0, Math.min(3600, Number(value) || 0));
            const buffer = Buffer.alloc(3);
            buffer.writeUInt8(totalSeconds > 0 ? 1 : 0, 0);
            buffer.writeUInt16BE(totalSeconds > 0 ? totalSeconds : 1, 1);
            return buffer.toString("base64");
        },
    },
    novaDigitalToWk2InchingFrom: {
        from: (value) => {
            if (value === undefined || value === null) {
                return {};
            }
            let rawValue = "";
            if (Buffer.isBuffer(value)) {
                rawValue = value.toString("utf8");
            }
            else if (Array.isArray(value)) {
                rawValue = Buffer.from(value).toString("utf8");
            }
            else {
                rawValue = String(value);
            }
            const result = {};
            for (let i = 0; i < rawValue.length; i += 4) {
                const block = rawValue.substring(i, i + 4);
                if (block.length < 4) {
                    continue;
                }
                const buffer = Buffer.from(block, "base64");
                if (buffer.length < 3) {
                    continue;
                }
                const controlByte = buffer.readUInt8(0);
                const seconds = buffer.readUInt16BE(1);
                let channel = 1;
                let enabled = false;
                if (controlByte === 0 || controlByte === 1) {
                    channel = 1;
                    enabled = controlByte === 1;
                }
                else {
                    channel = Math.trunc(Math.log2(controlByte)) + 1;
                    enabled = controlByte % 2 === 1;
                }
                if (channel === 1) {
                    result.inching_l1 = enabled ? seconds : 0;
                }
                if (channel === 2) {
                    result.inching_l2 = enabled ? seconds : 0;
                }
            }
            return result;
        },
    },
    novaDigitalToWk2InchingTo: (channel) => ({
        to: (value) => {
            const totalSeconds = Math.max(0, Math.min(3600, Number(value) || 0));
            let controlByte = totalSeconds > 0 ? 1 : 0;
            if (channel !== 1) {
                controlByte += 2 ** (channel - 1);
            }
            const buffer = Buffer.alloc(3);
            buffer.writeUInt8(controlByte, 0);
            buffer.writeUInt16BE(totalSeconds > 0 ? totalSeconds : 1, 1);
            return buffer.toString("base64");
        },
    }),
    energyFlowPJ1203A: (channel) => {
        return {
            from: (v, meta, options) => {
                const priv = storeLocal.getPrivatePJ1203A(meta.device);
                const result = {};
                priv[`sign_${channel}`] = v === 1 ? -1 : +1;
                const lateEnergyFlowKey = `late_energy_flow_${channel}`;
                const lateEnergyFlow = options[lateEnergyFlowKey] != null ? options[lateEnergyFlowKey] : false;
                if (lateEnergyFlow) {
                    priv.flush(result, channel, options);
                }
                return result;
            },
        };
    },
    powerPJ1203A: (channel) => {
        return {
            from: (v, meta, options) => {
                const priv = storeLocal.getPrivatePJ1203A(meta.device);
                const result = {};
                priv[`power_${channel}`] = v / 10;
                priv[`timestamp_${channel}`] = new Date().toISOString();
                if (v === 0) {
                    const singleZeroRemoveKey = "single_zero_remove";
                    const singleZeroRemove = options[singleZeroRemoveKey] != null ? options[singleZeroRemoveKey] : false;
                    if (singleZeroRemove && !priv[`zero_power_${channel}`]) {
                        logger_1.logger.info("[PJ1203A] power is zero, flushing one time", NS);
                        priv.flushNull(result, channel, options);
                    }
                    else {
                        priv.flushZero(result, channel, options);
                    }
                    priv[`zero_power_${channel}`] = true;
                }
                else {
                    priv[`zero_power_${channel}`] = false;
                }
                return result;
            },
        };
    },
    currentPJ1203A: (channel) => {
        return {
            from: (v, meta, options) => {
                const priv = storeLocal.getPrivatePJ1203A(meta.device);
                const result = {};
                priv[`current_${channel}`] = v / 1000;
                if (v === 0) {
                    const singleZeroRemoveKey = "single_zero_remove";
                    const singleZeroRemove = options[singleZeroRemoveKey] != null ? options[singleZeroRemoveKey] : false;
                    if (singleZeroRemove && !priv[`zero_current_${channel}`]) {
                        logger_1.logger.info("[PJ1203A] current is zero, flushing one time", NS);
                        priv.flushNull(result, channel, options);
                    }
                    else {
                        priv.flushZero(result, channel, options);
                    }
                    priv[`zero_current_${channel}`] = true;
                }
                else {
                    priv[`zero_current_${channel}`] = false;
                }
                return result;
            },
        };
    },
    powerFactorPJ1203A: (channel) => {
        return {
            from: (v, meta, options) => {
                const priv = storeLocal.getPrivatePJ1203A(meta.device);
                const result = {};
                priv[`power_factor_${channel}`] = v;
                const lateEnergyFlowKey = `late_energy_flow_${channel}`;
                const lateEnergyFlow = options[lateEnergyFlowKey] != null ? options[lateEnergyFlowKey] : false;
                if (!lateEnergyFlow) {
                    priv.flush(result, channel, options);
                }
                return result;
            },
        };
    },
    powerAbPJ1203A: () => {
        return {
            // power_ab datapoint is broken and will be recomputed so ignore it.
            from: (v, meta, options) => {
                return {};
            },
        };
    },
    energyForwardPJ1203A: (channel) => {
        return {
            from: (v, meta, options) => {
                const invertedEnergyFlowKey = `invert_energy_flow_${channel}`;
                const result_key = options[invertedEnergyFlowKey] ? `energy_produced_${channel}` : `energy_${channel}`;
                const result = {};
                result[result_key] = v / 100;
                return result;
            },
        };
    },
    energyReversePJ1203A: (channel) => {
        return {
            from: (v, meta, options) => {
                const invertedEnergyFlowKey = `invert_energy_flow_${channel}`;
                const result_key = options[invertedEnergyFlowKey] ? `energy_${channel}` : `energy_produced_${channel}`;
                const result = {};
                result[result_key] = v / 100;
                return result;
            },
        };
    },
    sceneCubeAction: () => {
        const lookup = ["side_1", "side_2", "side_3", "side_4", "knock", "shake"];
        const expose = e.action(lookup);
        return [
            tuya.modernExtend.dpEnumLookup({
                dp: 0x01,
                name: "action",
                type: tuya.dataTypes.bool,
                readOnly: true,
                expose: expose,
                lookup: { side_1: 0 },
            }),
            tuya.modernExtend.dpEnumLookup({
                dp: 0x02,
                name: "action",
                type: tuya.dataTypes.bool,
                readOnly: true,
                expose: expose,
                lookup: { side_2: 0 },
            }),
            tuya.modernExtend.dpEnumLookup({
                dp: 0x03,
                name: "action",
                type: tuya.dataTypes.bool,
                readOnly: true,
                expose: expose,
                lookup: { side_3: 0 },
            }),
            tuya.modernExtend.dpEnumLookup({
                dp: 0x04,
                name: "action",
                type: tuya.dataTypes.bool,
                readOnly: true,
                expose: expose,
                lookup: { side_4: 0 },
            }),
            tuya.modernExtend.dpEnumLookup({
                dp: 0x05,
                name: "action",
                type: tuya.dataTypes.bool,
                readOnly: true,
                expose: expose,
                lookup: { knock: 0 },
            }),
            tuya.modernExtend.dpEnumLookup({
                dp: 0x06,
                name: "action",
                type: tuya.dataTypes.bool,
                readOnly: true,
                expose: expose,
                lookup: { shake: 0 },
            }),
        ];
    },
    name: {
        to: (v, meta) => {
            const utf8bytes = new node_util_1.TextEncoder().encode(v);
            return Array.from(utf8bytes, (utf8bytes) => utf8bytes.toString(16).padStart(4, "0")).join("");
        },
        from: (v, meta) => {
            const bytes = [];
            for (let i = 0; i < v.length; i += 4) {
                bytes.push(Number.parseInt(v.slice(i, i + 4), 16));
            }
            const hexToBytes = Uint8Array.from(bytes);
            return new node_util_1.TextDecoder("utf-8").decode(hexToBytes);
        },
    },
    nameTrunc: {
        to: (v, meta, len = 8) => {
            const truncated = v.slice(0, len);
            const utf8bytes = new node_util_1.TextEncoder().encode(truncated);
            return Array.from(utf8bytes, (utf8bytes) => utf8bytes.toString(16).padStart(4, "0")).join("");
        },
        from: (v, meta) => {
            const bytes = [];
            for (let i = 0; i < v.length; i += 4) {
                bytes.push(Number.parseInt(v.slice(i, i + 4), 16));
            }
            const hexToBytes = Uint8Array.from(bytes);
            return new node_util_1.TextDecoder("utf-8").decode(hexToBytes);
        },
    },
};
// TS0601_smart_scene_knob constants and helpers //
// 4 physical buttons with knob rotation, 3 modes: Scene (DP 1-4), Light (ZCL), Curtain (DP broadcast)
// Mode switch: hold button 2 or 4 for 5 seconds (only cycles through bound modes)
// Group ID pattern: base + (button-1) * 20, detected from first button press
const modeScene = 0x01;
const modeLight = 0x03;
const modeCurtain = 0x04;
const groupIdOffset = 20;
const statusUnassigned = "unassigned";
const statusWaiting = "waiting_button_1";
const statusReady = "ready";
const getButtonFromGroupId = (groupId, baseGroupId) => {
    if (!baseGroupId || !groupId)
        return null;
    const offset = groupId - baseGroupId;
    if (offset >= 0 && offset % groupIdOffset === 0) {
        const button = Math.floor(offset / groupIdOffset) + 1;
        if (button >= 1 && button <= 4)
            return button;
    }
    return null;
};
// DP 102 payload: [0x01, 0x01, mode, ...name(12 bytes), ...suffix(4 bytes)]
// Suffix: slot number at position (slot-1), rest 0xff
const bindSlotTS0601SmartSceneKnob = async (entity, slot, mode) => {
    const modeNames = { [modeScene]: "Scene", [modeLight]: "Light", [modeCurtain]: "Curtain" };
    const slotName = `${modeNames[mode] || "Scene"} ${slot}`;
    const nameBuffer = Buffer.alloc(12, 0);
    nameBuffer.write(slotName, "utf8");
    const suffix = Buffer.from([0xff, 0xff, 0xff, 0xff]);
    suffix[slot - 1] = slot;
    const payload = Buffer.concat([Buffer.from([0x01, 0x01, mode]), nameBuffer, suffix]);
    await tuya.sendDataPointRaw(entity, 102, payload, "dataRequest", 0x10 + (slot - 1));
};
// The BAC-001 reports its power state (dp 1) and its operating mode (dp 2) on separate datapoints,
// combine both into a single `system_mode` in which the power state maps to `off`.
const bac001SystemMode = (meta) => meta.state.power_state_device === false ? "off" : (meta.state.system_mode_device ?? "cool");
const trv603ScheduleConverter = (dayNumber) => {
    return {
        from: (value) => {
            const buf = Buffer.isBuffer(value)
                ? value
                : Array.isArray(value)
                    ? Buffer.from(value)
                    : value && typeof value === "object" && "data" in value
                        ? Buffer.from(value.data)
                        : null;
            if (!buf || buf.length < 17)
                return;
            const schedule = [];
            for (let i = 1; i <= 13; i += 4) {
                const hh = buf[i];
                const mm = buf[i + 1];
                const tempRaw = (buf[i + 2] << 8) | buf[i + 3];
                const temp = (tempRaw / 10).toFixed(1);
                if (hh > 23 || mm > 59)
                    return;
                schedule.push(`${hh.toString().padStart(2, "0")}:${mm.toString().padStart(2, "0")}/${temp}`);
            }
            return schedule.join(" ");
        },
        to: (value) => {
            const parts = value.split(" ");
            const buf = Buffer.alloc(17);
            buf[0] = dayNumber;
            parts.forEach((part, index) => {
                if (index < 4) {
                    const [time, temp] = part.split("/");
                    const [hh, mm] = time.split(":");
                    const offset = 1 + index * 4;
                    const tempVal = Math.round(Number.parseFloat(temp) * 10);
                    buf[offset] = Number.parseInt(hh, 10);
                    buf[offset + 1] = Number.parseInt(mm, 10);
                    buf[offset + 2] = (tempVal >> 8) & 0xff;
                    buf[offset + 3] = tempVal & 0xff;
                }
            });
            return Array.from(buf);
        },
    };
};
const zht002ProgrammingModeConverter = {
    from: (v) => v,
    to: (v, meta) => {
        let existing = {};
        if (meta?.state?.programming_mode && typeof meta.state.programming_mode === "object") {
            existing = { ...meta.state.programming_mode };
        }
        const merged = { ...existing, ...v };
        const buffer = [];
        for (let i = 0; i < 48; i++) {
            buffer[i] = merged[i.toString()] || 0;
        }
        return buffer;
    },
};
// AR331 Pro (DP 106): holiday start/end as 9-byte LE: [prefix, ts_start_LE4, ts_end_LE4]
const ar331ProHolidayTimeConverter = {
    from: (v) => {
        if (!v || v.length < 9)
            return "";
        const readLE32 = (arr, offset) => (arr[offset] | (arr[offset + 1] << 8) | (arr[offset + 2] << 16) | (arr[offset + 3] * 16777216)) >>> 0;
        const startTS = readLE32(v, 1);
        const endTS = readLE32(v, 5);
        const fmt = (ts) => {
            const d = new Date(ts * 1000);
            const pad = (n) => String(n).padStart(2, "0");
            return `${d.getUTCFullYear()}/${pad(d.getUTCMonth() + 1)}/${pad(d.getUTCDate())} ${pad(d.getUTCHours())}:${pad(d.getUTCMinutes())}`;
        };
        return `${fmt(startTS)} | ${fmt(endTS)}`;
    },
    to: (v) => {
        const [startStr, endStr] = v.split("|").map((s) => s.trim());
        const parseTS = (s) => {
            const [datePart, timePart] = s.split(" ");
            const [y, m, d] = datePart.split("/").map(Number);
            const [h, min] = timePart.split(":").map(Number);
            const ts = Math.floor(Date.UTC(y, m - 1, d, h, min) / 1000);
            return [ts & 0xff, (ts >> 8) & 0xff, (ts >> 16) & 0xff, (ts >> 24) & 0xff];
        };
        return [0, ...parseTS(startStr), ...parseTS(endStr)];
    },
};
const sixGangIndicatorEndpoints = ["button_1", "button_2", "button_3", "button_4", "button_5", "button_6"];
const sixGangIndicatorColorExpose = (endpoint, property, label) => new exposes.Composite("color_hs", property, ea.STATE_SET)
    .withLabel(label)
    .withFeature(e.numeric("hue", ea.STATE_SET).withValueMin(0).withValueMax(360))
    .withFeature(e.numeric("saturation", ea.STATE_SET).withValueMin(0).withValueMax(100))
    .withEndpoint(endpoint)
    .withCategory("config");
// DP107: byte 0 is the colour mode (0 = single, 1 = multi), followed by 10 bytes per button:
// ON brightness, hue (u16), saturation (u16, x10), then the same for OFF.
const sixGangIndicatorPayload = (state, endpoint, key, value) => {
    const payload = Buffer.alloc(61);
    payload[0] = (key === "indicator_color_mode" ? value : state.indicator_color_mode) === "multi" ? 1 : 0;
    for (const [index, indicatorEndpoint] of sixGangIndicatorEndpoints.entries()) {
        const pick = (property) => (key === property && endpoint === indicatorEndpoint ? value : state[`${property}_${indicatorEndpoint}`]);
        const offset = 1 + index * 10;
        // Without an OFF colour, the OFF half mirrors the ON colour.
        for (const [halfOffset, brightnessKey, defaultBrightness, colorValue] of [
            [0, "brightness_on", 100, pick("color")],
            [5, "brightness_off", 10, pick("color_off") ?? pick("color")],
        ]) {
            const brightnessValue = pick(brightnessKey);
            const brightness = brightnessValue === undefined ? defaultBrightness : utils.toNumber(brightnessValue, brightnessKey);
            const parsedColor = libColor.Color.fromConverterArg(colorValue ?? { hue: 0, saturation: 100 });
            if (parsedColor.isRGB())
                parsedColor.hsv = parsedColor.rgb.gammaCorrected().toXY().toHSV();
            payload[offset + halfOffset] = utils.numberWithinRange(brightness, 0, 100);
            payload.writeUInt16BE(Math.round(parsedColor.hsv.hue), offset + halfOffset + 1);
            payload.writeUInt16BE(Math.round(parsedColor.hsv.saturation * 10), offset + halfOffset + 3);
        }
    }
    return payload;
};
const sixGangIndicatorValueConverter = {
    from: (value) => {
        const result = {};
        const data = Buffer.from(value);
        if (data.length !== 61)
            return result;
        result.indicator_color_mode = data[0] === 1 ? "multi" : "single";
        for (const [index, endpoint] of sixGangIndicatorEndpoints.entries()) {
            const offset = 1 + index * 10;
            result[`brightness_on_${endpoint}`] = data[offset];
            result[`brightness_off_${endpoint}`] = data[offset + 5];
            result[`color_${endpoint}`] = {
                hue: data.readUInt16BE(offset + 1),
                saturation: data.readUInt16BE(offset + 3) / 10,
            };
            result[`color_off_${endpoint}`] = {
                hue: data.readUInt16BE(offset + 6),
                saturation: data.readUInt16BE(offset + 8) / 10,
            };
        }
        return result;
    },
};
const sixGangIndicatorToValueConverter = (key) => ({
    to: (value, meta) => {
        const endpoint = meta.endpoint_name;
        if (key !== "indicator_color_mode" && !sixGangIndicatorEndpoints.includes(endpoint)) {
            throw new Error(`Unknown indicator endpoint '${endpoint}'`);
        }
        if (key.startsWith("brightness"))
            utils.assertNumber(value, key);
        return [...sixGangIndicatorPayload(meta.state ?? {}, endpoint, key, value)];
    },
});
const sixGangIndicatorDatapoints = [
    [107, null, sixGangIndicatorValueConverter],
    [107, "indicator_color_mode", sixGangIndicatorToValueConverter("indicator_color_mode")],
    ...sixGangIndicatorEndpoints.flatMap((endpoint) => [
        [107, `color_${endpoint}`, sixGangIndicatorToValueConverter("color")],
        [107, `color_off_${endpoint}`, sixGangIndicatorToValueConverter("color_off")],
        [107, `brightness_on_${endpoint}`, sixGangIndicatorToValueConverter("brightness_on")],
        [107, `brightness_off_${endpoint}`, sixGangIndicatorToValueConverter("brightness_off")],
    ]),
];
// TS0601_cover_1 variants with a slat angle (0-180°) on DP21, https://github.com/Koenkk/zigbee2mqtt/issues/27188
const ts0601Cover1TiltManufacturers = ["_TZE204_wzre8hu2"];
function setupSpm01v25Polling(device, intervalSeconds = 10) {
    const endpoint = device.endpoints[0];
    clearInterval(globalStore.getValue(device.ieeeAddr, "query_interval"));
    const sec = Math.max(5, Math.min(3600, Math.round(Number(intervalSeconds) || 10)));
    const timer = setInterval(() => {
        // _TZE200_iwn0gpzz ignores dataQuery, it requires DP 35 instead
        const query = device.manufacturerName === "_TZE200_iwn0gpzz"
            ? tuya.sendDataPointEnum(endpoint, 35, 1)
            : endpoint.command("manuSpecificTuya", "dataQuery", {});
        query.catch(() => { });
    }, sec * 1000).unref();
    globalStore.putValue(device.ieeeAddr, "query_interval", timer);
}
const spm01v25Thresholds = {
    from: (v, meta) => {
        const buf = Buffer.isBuffer(v) ? v : Buffer.from(v, "base64");
        const onOffLookup = { 0: "OFF", 1: "ON" };
        const result = {};
        for (let i = 0; i < buf.length; i += 4) {
            const id = buf[i];
            const enabled = onOffLookup[buf[i + 1]] ?? "OFF";
            const val = buf.readUInt16BE(i + 2);
            switch (id) {
                case 1:
                    result.over_current_alarm = enabled;
                    result.over_current_threshold = val;
                    break;
                case 3:
                    result.over_voltage_alarm = enabled;
                    result.over_voltage_threshold = val;
                    break;
                case 4:
                    result.under_voltage_alarm = enabled;
                    result.under_voltage_threshold = val;
                    break;
                case 7:
                    result.reverse_energy_alarm = enabled;
                    break;
                case 8: {
                    const curDur = meta?.state?.data_report_duration != null ? Number(meta.state.data_report_duration) : undefined;
                    if (curDur !== undefined && (curDur < 30 || (val === 50 && curDur !== 50))) {
                        // Keep user-configured software polling interval (< 30s) or setting after MCU bootloader 50s reset
                    }
                    else {
                        result.data_report_duration = val;
                    }
                    break;
                }
                case 9:
                    result.device_locating = enabled;
                    break;
            }
        }
        return result;
    },
    to: (v, meta) => {
        const msg = meta.message ?? {};
        const state = meta.state ?? {};
        const curAlarm = msg.over_current_alarm ?? state.over_current_alarm ?? "ON";
        const curThresh = msg.over_current_threshold ?? state.over_current_threshold ?? 60;
        const ovAlarm = msg.over_voltage_alarm ?? state.over_voltage_alarm ?? "ON";
        const ovThresh = msg.over_voltage_threshold ?? state.over_voltage_threshold ?? 253;
        const uvAlarm = msg.under_voltage_alarm ?? state.under_voltage_alarm ?? "OFF";
        const uvThresh = msg.under_voltage_threshold ?? state.under_voltage_threshold ?? 180;
        const revAlarm = msg.reverse_energy_alarm ?? state.reverse_energy_alarm ?? "ON";
        const durVal = msg.data_report_duration ?? state.data_report_duration ?? 10;
        const dur = Math.max(5, Math.min(3600, Math.round(Number(durVal) || 10)));
        if (meta.device && ("data_report_duration" in msg || !globalStore.hasValue(meta.device.ieeeAddr, "query_interval"))) {
            setupSpm01v25Polling(meta.device, dur);
        }
        const locate = msg.device_locating ?? state.device_locating ?? "OFF";
        const onOff = (val) => (val === "ON" || val === true || val === 1 ? 1 : 0);
        const buf = Buffer.alloc(24);
        buf.writeUInt8(1, 0);
        buf.writeUInt8(onOff(curAlarm), 1);
        buf.writeUInt16BE(Number(curThresh), 2);
        buf.writeUInt8(3, 4);
        buf.writeUInt8(onOff(ovAlarm), 5);
        buf.writeUInt16BE(Number(ovThresh), 6);
        buf.writeUInt8(4, 8);
        buf.writeUInt8(onOff(uvAlarm), 9);
        buf.writeUInt16BE(Number(uvThresh), 10);
        buf.writeUInt8(7, 12);
        buf.writeUInt8(onOff(revAlarm), 13);
        buf.writeUInt16BE(0, 14);
        buf.writeUInt8(8, 16);
        buf.writeUInt8(1, 17);
        buf.writeUInt16BE(Math.max(30, dur), 18);
        buf.writeUInt8(9, 20);
        buf.writeUInt8(onOff(locate), 21);
        buf.writeUInt16BE(0, 22);
        return Array.from(buf);
    },
};
const spm02Thresholds = {
    from: (v) => {
        const buf = Buffer.isBuffer(v) ? v : Buffer.from(v, "base64");
        const onOffLookup = { 0: "OFF", 1: "ON" };
        const result = {};
        for (let i = 0; i < buf.length; i += 4) {
            const id = buf[i];
            const enabled = onOffLookup[buf[i + 1]] ?? "OFF";
            const val = buf.readUInt16BE(i + 2);
            switch (id) {
                case 1:
                    result.over_current_alarm = enabled;
                    result.over_current_threshold = val;
                    break;
                case 2:
                    result.unbalanced_load_alarm = enabled;
                    result.unbalanced_load_threshold = val;
                    break;
                case 3:
                    result.over_voltage_alarm = enabled;
                    result.over_voltage_threshold = val;
                    break;
                case 4:
                    result.under_voltage_alarm = enabled;
                    result.under_voltage_threshold = val;
                    break;
                case 5:
                    result.phase_loss_alarm = enabled;
                    break;
                case 7:
                    result.reverse_energy_alarm = enabled;
                    break;
                case 9:
                    result.device_locating = enabled;
                    break;
            }
        }
        return result;
    },
    to: (v, meta) => {
        const msg = meta.message ?? {};
        const state = meta.state ?? {};
        const curAlarm = msg.over_current_alarm ?? state.over_current_alarm ?? "ON";
        const curThresh = msg.over_current_threshold ?? state.over_current_threshold ?? 60;
        const unbAlarm = msg.unbalanced_load_alarm ?? state.unbalanced_load_alarm ?? "OFF";
        const unbThresh = msg.unbalanced_load_threshold ?? state.unbalanced_load_threshold ?? 10;
        const ovAlarm = msg.over_voltage_alarm ?? state.over_voltage_alarm ?? "ON";
        const ovThresh = msg.over_voltage_threshold ?? state.over_voltage_threshold ?? 253;
        const uvAlarm = msg.under_voltage_alarm ?? state.under_voltage_alarm ?? "OFF";
        const uvThresh = msg.under_voltage_threshold ?? state.under_voltage_threshold ?? 180;
        const lossAlarm = msg.phase_loss_alarm ?? state.phase_loss_alarm ?? "ON";
        const revAlarm = msg.reverse_energy_alarm ?? state.reverse_energy_alarm ?? "ON";
        const locate = msg.device_locating ?? state.device_locating ?? "OFF";
        const onOff = (val) => (val === "ON" || val === true || val === 1 ? 1 : 0);
        const buf = Buffer.alloc(28);
        buf.writeUInt8(1, 0);
        buf.writeUInt8(onOff(curAlarm), 1);
        buf.writeUInt16BE(Number(curThresh), 2);
        buf.writeUInt8(2, 4);
        buf.writeUInt8(onOff(unbAlarm), 5);
        buf.writeUInt16BE(Number(unbThresh), 6);
        buf.writeUInt8(3, 8);
        buf.writeUInt8(onOff(ovAlarm), 9);
        buf.writeUInt16BE(Number(ovThresh), 10);
        buf.writeUInt8(4, 12);
        buf.writeUInt8(onOff(uvAlarm), 13);
        buf.writeUInt16BE(Number(uvThresh), 14);
        buf.writeUInt8(5, 16);
        buf.writeUInt8(onOff(lossAlarm), 17);
        buf.writeUInt16BE(0, 18);
        buf.writeUInt8(7, 20);
        buf.writeUInt8(onOff(revAlarm), 21);
        buf.writeUInt16BE(0, 22);
        buf.writeUInt8(9, 24);
        buf.writeUInt8(onOff(locate), 25);
        buf.writeUInt16BE(0, 26);
        return Array.from(buf);
    },
};
const tzLocal = {
    dualRailDatapoints: {
        convertSet: async (entity, key, value, meta) => {
            const entries = Object.entries(meta.message);
            const positionKey = (attr) => (attr === "position" && meta.endpoint_name ? `position_${meta.endpoint_name}` : attr);
            for (const [attr, target] of entries) {
                if (["position_top", "position_bottom"].includes(positionKey(attr))) {
                    utils.assertNumber(target, "position");
                    if (!Number.isFinite(target) || target < 0 || target > 100)
                        throw new Error("Position must be between 0 and 100");
                }
            }
            const top = entries.find(([attr]) => positionKey(attr) === "position_top");
            const bottom = entries.find(([attr]) => positionKey(attr) === "position_bottom");
            if (entries.length === 2 && top && bottom) {
                // Zigbee2MQTT can put the selected endpoint's position last; send top first regardless.
                return await tuya.tz.datapoints.convertSet(entity, key, value, { ...meta, message: Object.fromEntries([top, bottom]) });
            }
            return tuya.tz.datapoints.convertSet(entity, key, value, meta);
        },
    },
    // biome-ignore lint/style/useNamingConvention: ignored using `--suppress`
    TS0301_dual_rail_2: {
        key: ["state", "position"],
        options: [
            e
                .binary("invert_top_rail", ea.SET, true, false)
                .withDescription("Invert the top rail so that 'open' (position 100) raises the rail instead of lowering it; default false keeps the upstream convention (position 100 = down)."),
        ],
        convertSet: async (entity, key, value, meta) => {
            const ep = meta.endpoint_name;
            const invertTop = meta.options?.invert_top_rail === true;
            const goTo = async (lift) => await entity.command("closuresWindowCovering", "goToLiftPercentage", { percentageliftvalue: Math.max(0, Math.min(100, Math.round(lift))) }, utils.getOptions(meta.mapped, entity));
            if (key === "position") {
                utils.assertNumber(value, key);
                let lift;
                if (ep === "bottom")
                    lift = value === 0 ? 0 : utils.mapNumberRange(value, 0, 100, 50, 100);
                else if (ep === "top")
                    lift = utils.mapNumberRange(invertTop ? 100 - value : value, 0, 100, 0, 50);
                else
                    lift = value;
                await goTo(lift);
                return;
            }
            const cmd = String(value).toUpperCase();
            if (cmd === "STOP") {
                await entity.command("closuresWindowCovering", "stop", {}, utils.getOptions(meta.mapped, entity));
                return;
            }
            const open = cmd === "OPEN";
            if (ep === "bottom")
                await goTo(open ? 100 : 0);
            else if (ep === "top")
                await goTo(utils.mapNumberRange(invertTop ? (open ? 0 : 100) : open ? 100 : 0, 0, 100, 0, 50));
            else
                await entity.command("closuresWindowCovering", open ? "upOpen" : "downClose", {}, utils.getOptions(meta.mapped, entity));
        },
        convertGet: async (entity, key, meta) => {
            await entity.read("closuresWindowCovering", ["currentPositionLiftPercentage"]);
        },
    },
    acmelec_ae720k_state_double_on: {
        key: ["state"],
        convertSet: async (entity, key, value, meta) => {
            const on = String(value).toLowerCase() === "on";
            if (!on) {
                await tuya.sendDataPointBool(entity, 1, false);
                return { state: { state: "OFF" } };
            }
            // AE-720K requires ON twice (similar to pressing ON twice on device)
            await tuya.sendDataPointBool(entity, 1, true);
            await utils.sleep(220);
            await tuya.sendDataPointBool(entity, 1, true);
            return { state: { state: "ON" } };
        },
    },
    ts0049_countdown: {
        key: ["water_countdown"],
        convertSet: async (entity, key, value, meta) => {
            utils.assertNumber(value);
            const data = Buffer.alloc(5);
            const scaledValue = value * 60; //
            data.writeUInt32BE(scaledValue, 1); //
            data[0] = 0x0b; //
            await entity.command("manuSpecificTuyaE001", "setCountdown", { data });
        },
    },
    ts110eCountdown: {
        key: ["countdown"],
        convertSet: async (entity, key, value, meta) => {
            utils.assertNumber(value);
            const data = Buffer.alloc(4);
            data.writeUInt32LE(value);
            await entity.command("genOnOff", "tuyaCountdown", { data });
        },
    },
    // biome-ignore lint/style/useNamingConvention: ignored using `--suppress`
    TS030F_border: {
        key: ["border"],
        convertSet: async (entity, key, value, meta) => {
            const lookup = { up: 0, down: 1, up_delete: 2, down_delete: 3 };
            await entity.write(0xe001, {
                57345: { value: utils.getFromLookup(value, lookup), type: 0x30 },
            });
        },
    },
    // biome-ignore lint/style/useNamingConvention: ignored using `--suppress`
    TS0726_switch_mode: {
        key: ["switch_mode"],
        convertSet: async (entity, key, value, meta) => {
            await entity.write(0xe001, {
                53280: {
                    value: utils.getFromLookup(value, { switch: 0, scene: 1 }),
                    type: 0x30,
                },
            });
            return { state: { switch_mode: value } };
        },
    },
    led_control: {
        key: ["brightness", "color", "color_temp", "transition"],
        options: [exposes.options.color_sync()],
        convertSet: async (entity, _key, _value, meta) => {
            const newState = {};
            // The color mode encodes whether the light is using its white LEDs or its color LEDs
            let colorMode = meta.state.color_mode ?? constants_1.colorModeLookup[constants_1.ColorMode.ColorTemp];
            // Color mode switching is done by setting color temperature (switch to white LEDs) or setting color (switch
            // to color LEDs)
            if ("color_temp" in meta.message)
                colorMode = constants_1.colorModeLookup[constants_1.ColorMode.ColorTemp];
            if ("color" in meta.message)
                colorMode = constants_1.colorModeLookup[constants_1.ColorMode.HS];
            if (colorMode !== meta.state.color_mode) {
                newState.color_mode = colorMode;
                // To switch between white mode and color mode, we have to send a special command:
                const rgbMode = colorMode === constants_1.colorModeLookup[constants_1.ColorMode.HS] ? 1 : 0;
                await entity.command("lightingColorCtrl", "tuyaRgbMode", {
                    enable: rgbMode,
                });
            }
            // A transition time of 0 would be treated as about 1 second, probably some kind of fallback/default
            // transition time, so for "no transition" we use 1 (tenth of a second).
            const transtime = typeof meta.message.transition === "number" ? meta.message.transition * 10 : 0.1;
            if (colorMode === constants_1.colorModeLookup[constants_1.ColorMode.ColorTemp]) {
                if ("brightness" in meta.message) {
                    await entity.command("genLevelCtrl", "moveToLevel", { level: Number(meta.message.brightness), transtime, optionsMask: 0, optionsOverride: 0 }, utils.getOptions(meta.mapped, entity));
                    newState.brightness = meta.message.brightness;
                }
                if ("color_temp" in meta.message) {
                    await entity.command("lightingColorCtrl", "moveToColorTemp", {
                        colortemp: meta.message.color_temp,
                        transtime: transtime,
                        optionsMask: 0,
                        optionsOverride: 0,
                    }, utils.getOptions(meta.mapped, entity));
                    newState.color_temp = meta.message.color_temp;
                }
            }
            else if (colorMode === constants_1.colorModeLookup[constants_1.ColorMode.HS]) {
                if ("brightness" in meta.message || "color" in meta.message) {
                    // We ignore the brightness of the color and instead use the overall brightness setting of the lamp
                    // for the brightness because I think that's the expected behavior and also because the color
                    // conversion below always returns 100 as brightness ("value") even for very dark colors, except
                    // when the color is completely black/zero.
                    // Load current state or defaults
                    const newSettings = {
                        brightness: meta.state.brightness ?? 254, //      full brightness
                        // @ts-expect-error ignore
                        hue: meta.state.color?.hue ?? 0, //          red
                        // @ts-expect-error ignore
                        saturation: meta.state.color?.saturation ?? 100, // full saturation
                    };
                    // Apply changes
                    if ("brightness" in meta.message) {
                        newSettings.brightness = meta.message.brightness;
                        newState.brightness = meta.message.brightness;
                    }
                    if ("color" in meta.message) {
                        // The Z2M UI sends `{ hex:'#xxxxxx' }`.
                        // Home Assistant sends `{ h: xxx, s: xxx }`.
                        // We convert the former into the latter.
                        const c = libColor.Color.fromConverterArg(meta.message.color);
                        if (c.isRGB()) {
                            // https://github.com/Koenkk/zigbee2mqtt/issues/13421#issuecomment-1426044963
                            c.hsv = c.rgb.gammaCorrected().toXY().toHSV();
                        }
                        const color = c.hsv;
                        newSettings.hue = color.hue;
                        newSettings.saturation = color.saturation;
                        newState.color = {
                            hue: color.hue,
                            saturation: color.saturation,
                        };
                    }
                    // Convert to device specific format and send
                    const brightness = utils.toNumber(newSettings.brightness, "brightness");
                    const zclData = {
                        brightness: utils.mapNumberRange(brightness, 0, 254, 0, 1000),
                        hue: newSettings.hue,
                        saturation: utils.mapNumberRange(newSettings.saturation, 0, 100, 0, 1000),
                    };
                    // This command doesn't support a transition time
                    await entity.command("lightingColorCtrl", "tuyaMoveToHueAndSaturationBrightness2", zclData, utils.getOptions(meta.mapped, entity));
                }
            }
            // If we're in white mode, calculate a matching display color for the set color temperature. This also kind
            // of works in the other direction.
            Object.assign(newState, libColor.syncColorState(newState, meta.state, entity, meta.options));
            return { state: newState };
        },
        convertGet: async (entity, key, meta) => {
            await entity.read("genLevelCtrl", ["currentLevel"]);
            await entity.read("lightingColorCtrl", [
                "currentHue",
                "currentSaturation",
                "tuyaRgbMode",
                "colorTemperature",
            ]);
        },
    },
    // biome-ignore lint/style/useNamingConvention: ignored using `--suppress`
    TS0504B_color: {
        key: ["color"],
        convertSet: async (entity, key, value, meta) => {
            const color = libColor.Color.fromConverterArg(value);
            const enableWhite = (color.isRGB() && color.rgb.red === 1 && color.rgb.green === 1 && color.rgb.blue === 1) ||
                // Zigbee2MQTT frontend white value
                (color.isXY() && (color.xy.x === 0.3125 || color.xy.y === 0.32894736842105265)) ||
                // Home Assistant white color picker value
                (color.isXY() && (color.xy.x === 0.323 || color.xy.y === 0.329));
            if (enableWhite) {
                await entity.command("lightingColorCtrl", "tuyaRgbMode", { enable: 0 });
                const newState = { color_mode: "xy" };
                if (color.isXY()) {
                    newState.color = color.xy;
                }
                else {
                    newState.color = color.rgb.gammaCorrected().toXY().rounded(4);
                }
                return {
                    state: libColor.syncColorState(newState, meta.state, entity, meta.options),
                };
            }
            return await tz.light_color.convertSet(entity, key, value, meta);
        },
        convertGet: tz.light_color.convertGet,
    },
    TS0224: {
        key: ["light", "duration", "volume"],
        convertSet: async (entity, key, value, meta) => {
            if (key === "light") {
                utils.assertString(value, "light");
                await entity.command("genOnOff", value.toLowerCase() === "on" ? "on" : "off", {}, utils.getOptions(meta.mapped, entity));
            }
            else if (key === "volume") {
                const lookup = { mute: 0, low: 10, medium: 30, high: 50 };
                utils.assertString(value, "volume");
                const lookupValue = lookup[value];
                value = value.toLowerCase();
                utils.validateValue(value, Object.keys(lookup));
                await entity.write("ssIasWd", { 2: { value: lookupValue, type: 0x0a } }, utils.getOptions(meta.mapped, entity));
            }
            return { state: { [key]: value } };
        },
    },
    temperature_unit: {
        key: ["temperature_unit"],
        convertSet: async (entity, key, value, meta) => {
            switch (key) {
                case "temperature_unit": {
                    utils.assertString(value, "temperature_unit");
                    await entity.write("manuSpecificTuya2", {
                        "57355": { value: { celsius: 0, fahrenheit: 1 }[value], type: 48 },
                    });
                    break;
                }
                default: // Unknown key
                    logger_1.logger.warning(`Unhandled key ${key}`, NS);
            }
        },
    },
    ts011f_5_power_outage_memory: {
        key: ["power_outage_memory"],
        // Responds with UNSUPPORTED_ATTRIBUTE but does apply the write
        // https://github.com/Koenkk/zigbee2mqtt/issues/33471
        convertSet: async (entity, key, value, meta) => {
            await utils.ignoreUnsupportedAttribute(async () => {
                await tuya.tz.power_on_behavior_1.convertSet(entity, key, value, meta);
            }, "power_outage_memory");
            return { state: { [key]: value } };
        },
        convertGet: async (entity, key, meta) => {
            await utils.ignoreUnsupportedAttribute(() => tuya.tz.power_on_behavior_1.convertGet(entity, key, meta), "power_outage_memory");
        },
    },
    // biome-ignore lint/style/useNamingConvention: ignored using `--suppress`
    TS011F_threshold: {
        key: [
            "temperature_threshold",
            "temperature_breaker",
            "power_threshold",
            "power_breaker",
            "over_current_threshold",
            "over_current_breaker",
            "over_voltage_threshold",
            "over_voltage_breaker",
            "under_voltage_threshold",
            "under_voltage_breaker",
        ],
        convertSet: async (entity, key, value, meta) => {
            const onOffLookup = { on: 1, off: 0 };
            switch (key) {
                case "temperature_threshold": {
                    const state = meta.state.temperature_breaker;
                    const buf = Buffer.from([5, utils.getFromLookup(state, onOffLookup), 0, utils.toNumber(value, "temperature_threshold")]);
                    await entity.command("manuSpecificTuya3", "setOptions2", {
                        data: buf,
                    });
                    break;
                }
                case "temperature_breaker": {
                    const threshold = meta.state.temperature_threshold;
                    const number = utils.toNumber(threshold, "temperature_threshold");
                    const buf = Buffer.from([5, utils.getFromLookup(value, onOffLookup), 0, number]);
                    await entity.command("manuSpecificTuya3", "setOptions2", {
                        data: buf,
                    });
                    break;
                }
                case "power_threshold": {
                    const state = meta.state.power_breaker;
                    const buf = Buffer.from([7, utils.getFromLookup(state, onOffLookup), 0, utils.toNumber(value, "power_breaker")]);
                    await entity.command("manuSpecificTuya3", "setOptions2", {
                        data: buf,
                    });
                    break;
                }
                case "power_breaker": {
                    const threshold = meta.state.power_threshold;
                    const number = utils.toNumber(threshold, "power_breaker");
                    const buf = Buffer.from([7, utils.getFromLookup(value, onOffLookup), 0, number]);
                    await entity.command("manuSpecificTuya3", "setOptions2", {
                        data: buf,
                    });
                    break;
                }
                case "over_current_threshold": {
                    const state = meta.state.over_current_breaker;
                    const buf = Buffer.from([1, utils.getFromLookup(state, onOffLookup), 0, utils.toNumber(value, "over_current_threshold")]);
                    await entity.command("manuSpecificTuya3", "setOptions3", {
                        data: buf,
                    });
                    break;
                }
                case "over_current_breaker": {
                    const threshold = meta.state.over_current_threshold;
                    const number = utils.toNumber(threshold, "over_current_threshold");
                    const buf = Buffer.from([1, utils.getFromLookup(value, onOffLookup), 0, number]);
                    await entity.command("manuSpecificTuya3", "setOptions3", {
                        data: buf,
                    });
                    break;
                }
                case "over_voltage_threshold": {
                    const state = meta.state.over_voltage_breaker;
                    const buf = Buffer.alloc(4);
                    buf.writeUInt8(3, 0);
                    buf.writeUInt8(utils.getFromLookup(state, onOffLookup), 1);
                    buf.writeUInt16BE(utils.toNumber(value, "over_voltage_threshold"), 2);
                    await entity.command("manuSpecificTuya3", "setOptions3", {
                        data: buf,
                    });
                    break;
                }
                case "over_voltage_breaker": {
                    const threshold = meta.state.over_voltage_threshold;
                    const number = utils.toNumber(threshold, "over_voltage_threshold");
                    const buf = Buffer.from([3, utils.getFromLookup(value, onOffLookup), 0, number]);
                    await entity.command("manuSpecificTuya3", "setOptions3", {
                        data: buf,
                    });
                    break;
                }
                case "under_voltage_threshold": {
                    const state = meta.state.under_voltage_breaker;
                    const buf = Buffer.from([4, utils.getFromLookup(state, onOffLookup), 0, utils.toNumber(value, "under_voltage_threshold")]);
                    await entity.command("manuSpecificTuya3", "setOptions3", {
                        data: buf,
                    });
                    break;
                }
                case "under_voltage_breaker": {
                    const threshold = meta.state.under_voltage_threshold;
                    const number = utils.toNumber(threshold, "under_voltage_breaker");
                    const buf = Buffer.from([4, utils.getFromLookup(value, onOffLookup), 0, number]);
                    await entity.command("manuSpecificTuya3", "setOptions3", {
                        data: buf,
                    });
                    break;
                }
                default: // Unknown key
                    logger_1.logger.warning(`Unhandled key ${key}`, NS);
            }
        },
    },
    // biome-ignore lint/style/useNamingConvention: ignored using `--suppress`
    TS0601_rcbo_threshold: {
        key: [
            "over_temperature_threshold",
            "over_temperature_trip",
            "over_temperature_alarm",
            "over_voltage_threshold",
            "over_voltage_trip",
            "over_voltage_alarm",
            "under_voltage_threshold",
            "under_voltage_trip",
            "under_voltage_alarm",
            "over_current_threshold",
            "over_current_trip",
            "over_current_alarm",
            "over_leakage_current_threshold",
            "over_leakage_current_trip",
            "over_leakage_current_alarm",
        ],
        convertSet: async (entity, key, value, meta) => {
            // Each of these datapoints packs several settings into one raw payload, so the
            // settings which are not being changed have to be resent from the reported state.
            const state = { ...meta.state, [key]: value };
            const num = (property, fallback) => utils.toNumber(state[property] ?? fallback, property);
            const flag = (property) => (state[property] === "ON" ? 1 : 0);
            if (key.includes("temperature")) {
                const threshold = num("over_temperature_threshold", 80);
                const payload = Buffer.from([
                    threshold < 0 ? Math.abs(threshold) + 128 : threshold,
                    flag("over_temperature_trip"),
                    flag("over_temperature_alarm"),
                ]);
                await tuya.sendDataPointRaw(entity, legacy.dataPoints.hochTemperatureThreshold, payload, "sendData");
            }
            else if (key.includes("voltage")) {
                const payload = Buffer.alloc(8);
                payload.writeUInt16BE(Math.round(num("over_voltage_threshold", 280) * 10), 0);
                payload.writeUInt8(flag("over_voltage_trip"), 2);
                payload.writeUInt8(flag("over_voltage_alarm"), 3);
                payload.writeUInt16BE(Math.round(num("under_voltage_threshold", 150) * 10), 4);
                payload.writeUInt8(flag("under_voltage_trip"), 6);
                payload.writeUInt8(flag("under_voltage_alarm"), 7);
                await tuya.sendDataPointRaw(entity, legacy.dataPoints.hochVoltageThreshold, payload, "sendData");
            }
            else if (key.includes("leakage")) {
                const payload = Buffer.alloc(8);
                payload.writeUInt8(num("self_test_auto_days", 0), 0);
                payload.writeUInt8(num("self_test_auto_hours", 0), 1);
                payload.writeUInt8(flag("self_test_auto"), 2);
                payload.writeUInt16BE(num("over_leakage_current_threshold", 30), 3);
                payload.writeUInt8(flag("over_leakage_current_trip"), 5);
                payload.writeUInt8(flag("over_leakage_current_alarm"), 6);
                // Byte 7 starts a trip test, never re-trigger one when only thresholds change
                payload.writeUInt8(0, 7);
                await tuya.sendDataPointRaw(entity, legacy.dataPoints.hochLeakageParameters, payload, "sendData");
            }
            else {
                const payload = Buffer.alloc(5);
                payload.writeUIntBE(Math.round(num("over_current_threshold", 63) * 1000), 0, 3);
                payload.writeUInt8(flag("over_current_trip"), 3);
                payload.writeUInt8(flag("over_current_alarm"), 4);
                await tuya.sendDataPointRaw(entity, legacy.dataPoints.hochCurrentThreshold, payload, "sendData");
            }
            return { state: { [key]: value } };
        },
    },
    invert_cover_percent_fix: {
        key: ["state", "position"],
        convertSet: async (entity, key, value, meta) => {
            const shouldInvert = key === "position" && meta.options.cover_position_percent_fix;
            const newValue = shouldInvert ? 100 - Number(value) : value;
            return await legacy.toZigbee.tuya_cover_control.convertSet(entity, key, newValue, meta);
        },
    },
    // biome-ignore lint/style/useNamingConvention: ignored using `--suppress`
    TS0505B_1_transitionFixesOnOffBrightness: {
        ...tz.light_onoff_brightness,
        convertSet: async (entity, key, value, meta) => {
            // This light has two issues:
            // 1. If passing transition = 0, it will behave as if transition = 1s.
            // 2. If turning off with a transition, and turning on during the transition, it will turn off
            //    at the end of the first transition timer, despite order to turn on
            // Workaround for issue 1: patch transition in input message
            const transition = utils.getTransition(entity, "brightness", meta);
            let transitionSeconds = transition.time / 10;
            let newMeta = meta;
            if (transitionSeconds === 0) {
                const { message } = meta;
                const wantedState = message.state != null ? (typeof message.state === "string" ? message.state.toLowerCase() : null) : undefined;
                newMeta = { ...meta }; // Clone meta to avoid modifying the original
                if (wantedState === "off") {
                    // Erase transition because that way we get actual instant turn off
                    newMeta.message = { state: "OFF" };
                }
                else {
                    // Best we can do is set the transition to 0.1 seconds
                    // That is the same thing as is done for TS0505B_2
                    transitionSeconds = 0.1;
                    newMeta.message = { ...message, transition: transitionSeconds }; // Will get re-parsed by original light_onoff_brightness
                }
            }
            const ret = await tz.light_onoff_brightness.convertSet(entity, key, value, newMeta);
            // Workaround for issue 2:
            // Get the current state of the light after transition time + 0.1s
            // This won't fix the light's state, but at least it will make us aware that it's off,
            // allowing user apps to turn it on again if needed.
            // This could probably be improved by actually turning it on again if necessary.
            if (transitionSeconds !== 0) {
                setTimeout(() => {
                    tz.on_off.convertGet(entity, "state", meta).catch((error) => {
                        logger_1.logger.warning(`Error getting state of TS0505B_1 after transition: ${error.message}`, NS);
                    });
                }, transitionSeconds * 1000 + 100).unref();
            }
            return ret;
        },
    },
    // biome-ignore lint/style/useNamingConvention: ignored using `--suppress`
    TS0601_knob_dimmer_switch_group_id: {
        key: ["group_id"],
        convertSet: async (entity, key, value, meta) => {
            // The device uses custom group command known from miboxer switches to bind to a group.
            await entity.command("genGroups", "miboxerSetZones", {
                zones: [{ zoneNum: 1, groupId: Number(value) }],
            });
        },
    },
    // biome-ignore lint/style/useNamingConvention: ignored using `--suppress`
    TS0601_smart_light_group_id: {
        key: ["group_id"],
        convertSet: async (entity, key, value, meta) => {
            // The device uses custom group command known from miboxer switches to bind to a group.
            const zone_map = Object.fromEntries(Object.keys(meta.state)
                .filter((key) => key.startsWith("group_id"))
                .map((k) => [k.replace("group_id_l", ""), meta.state[k]]));
            zone_map[meta.endpoint_name.replace("l", "")] = value;
            await entity.command("genGroups", "miboxerSetZones", {
                zones: Object.entries(zone_map).map(([k, v]) => {
                    return { zoneNum: Number(k), groupId: Number(v) };
                }),
            });
            return { state: { group_id: value } };
        },
    },
    // biome-ignore lint/style/useNamingConvention: ignored using `--suppress`
    TS0004_backlight_mode: {
        key: ["backlight_mode"],
        convertSet: async (entity, key, value, meta) => {
            const lookup = { red_when_on: 0, pink_when_on: 1, red_on_blue_off: 2, pink_on_blue_off: 3 };
            const modeValue = utils.getFromLookup(value, lookup);
            await entity.write("genOnOff", { tuyaBacklightMode: modeValue });
            return { state: { backlight_mode: value } };
        },
    },
    // TS0601_smart_scene_knob //
    // biome-ignore lint/style/useNamingConvention: ignored using `--suppress`
    TS0601_smart_scene_knob_bind_all: {
        key: ["bind_all_scene", "bind_all_light", "bind_all_curtain"],
        convertSet: async (entity, key, value, meta) => {
            const modes = {
                bind_all_scene: modeScene,
                bind_all_light: modeLight,
                bind_all_curtain: modeCurtain,
            };
            const mode = modes[key];
            for (let slot = 1; slot <= 4; slot++) {
                await bindSlotTS0601SmartSceneKnob(entity, slot, mode);
                if (slot < 4) {
                    await utils.sleep(500);
                }
            }
            // Scene mode doesn't use Group ID
            if (key === "bind_all_scene") {
                return {};
            }
            const currentStatus = meta.state?.assignment_status;
            const baseGroupId = meta.state?.base_group_id;
            if (currentStatus !== statusReady || !baseGroupId) {
                return { state: { assignment_status: statusWaiting } };
            }
            return {};
        },
    },
    // biome-ignore lint/style/useNamingConvention: ignored using `--suppress`
    TS0601_smart_scene_knob_assign_button_1: {
        key: ["assign_button_1"],
        convertSet: (entity, key, value, meta) => {
            return { state: { assignment_status: statusWaiting } };
        },
    },
    // biome-ignore lint/style/useNamingConvention: ignored using `--suppress`
    TS0601_smart_scene_knob_set_base_group_id: {
        key: ["set_base_group_id"],
        convertSet: (entity, key, value, meta) => {
            const baseGroupId = Number.parseInt(value, 10);
            if (Number.isNaN(baseGroupId) || baseGroupId < 1 || baseGroupId > 65000)
                return {};
            return {
                state: {
                    base_group_id: baseGroupId,
                    assignment_status: statusReady,
                },
            };
        },
    },
    ts0201_temperature_humidity_alarm: {
        key: ["alarm_humidity_max", "alarm_humidity_min", "alarm_temperature_max", "alarm_temperature_min"],
        convertSet: async (entity, key, value, meta) => {
            switch (key) {
                case "alarm_temperature_max":
                case "alarm_temperature_min":
                case "alarm_humidity_max":
                case "alarm_humidity_min": {
                    // await entity.write('manuSpecificTuya2', {[key]: value});
                    // instead write as custom attribute to override incorrect herdsman dataType from uint16 to int16
                    // https://github.com/Koenkk/zigbee-herdsman/blob/v0.13.191/src/zcl/definition/cluster.ts#L4235
                    const keyToAttributeLookup = {
                        alarm_temperature_max: 0xd00a,
                        alarm_temperature_min: 0xd00b,
                        alarm_humidity_max: 0xd00d,
                        alarm_humidity_min: 0xd00e,
                    };
                    const payload = { [keyToAttributeLookup[key]]: { value: value, type: zigbee_herdsman_1.Zcl.DataType.INT16 } };
                    await entity.write("manuSpecificTuya2", payload);
                    break;
                }
                default: // Unknown key
                    logger_1.logger.warning(`Unhandled key ${key}`, NS);
            }
        },
    },
    // biome-ignore lint/style/useNamingConvention: ignored using `--suppress`
    ZM35HQ_attr: {
        key: ["sensitivity", "keep_time"],
        convertSet: async (entity, key, value, meta) => {
            switch (key) {
                case "sensitivity":
                    await entity.write("ssIasZone", { currentZoneSensitivityLevel: utils.getFromLookup(value, { low: 0, medium: 1, high: 2 }) });
                    break;
                case "keep_time":
                    await entity.write("ssIasZone", { 61441: { value: utils.getFromLookup(value, { 30: 0, 60: 1, 120: 2 }), type: 0x20 } });
                    break;
                default: // Unknown key
                    throw new Error(`Unhandled key ${key}`);
            }
        },
        convertGet: async (entity, key, meta) => {
            // Apparently, reading values may interfere with a commandStatusChangeNotification for changed occupancy.
            // Therefore, read "zoneStatus" as well.
            await entity.read("ssIasZone", ["currentZoneSensitivityLevel", 61441, "zoneStatus"]);
        },
    },
    // biome-ignore lint/style/useNamingConvention: ignored using `--suppress`
    TS0210_sensitivity: {
        key: ["sensitivity"],
        convertSet: async (entity, key, value, meta) => {
            value = utils.toNumber(value, "sensitivity");
            await entity.write("ssIasZone", { currentZoneSensitivityLevel: value });
            return { state: { sensitivity: value } };
        },
    },
    // For B4Z TS130F capture the start position BEFORE the standard converter publishes the target as
    // optimistic state; the fromZigbee workaround needs the original position to detect a stale STOP report.
    // https://github.com/Koenkk/zigbee-herdsman-converters/pull/12887
    // biome-ignore lint/style/useNamingConvention: existing
    TS130F_cover_position_tilt: {
        ...tz.cover_position_tilt,
        convertSet: async (entity, key, value, meta) => {
            if (meta.device?.manufacturerName === "_TZ3000_yruungrl" &&
                key === "position" &&
                utils.isEndpoint(entity) &&
                utils.isNumber(value) &&
                utils.isNumber(meta.state.position)) {
                globalStore.putValue(entity, ts130fPositionKey, { start: meta.state.position, target: value });
            }
            return await tz.cover_position_tilt.convertSet(entity, key, value, meta);
        },
    },
    // biome-ignore lint/style/useNamingConvention: ignored using `--suppress`
    TS0601_cover_1_tilt: {
        key: ["tilt", "flip_angle"],
        convertSet: async (entity, key, value, meta) => {
            utils.assertNumber(value, key);
            const angle = Math.min(180, Math.max(0, Math.round(key === "tilt" ? (value * 180) / 100 : value)));
            await tuya.sendDataPointValue(entity, 21, angle);
            return { state: { tilt: Math.round((angle * 100) / 180), flip_angle: angle } };
        },
    },
};
const ts130fPositionKey = "ts130f_position";
// SDM01 variants share the same fingerprint and applicationVersion, the newer one (v2) is detected from datapoints only it reports.
const sdm01V2Only = (converter) => ({
    from: (value, meta, options, publish, msg) => {
        if (!meta.device.meta.sdm01V2) {
            meta.device.meta.sdm01V2 = true;
            meta.device.save();
        }
        return converter.from(value, meta, options, publish, msg);
    },
});
const sdm01Variant = (v1Key, v1, v2Key, v2) => ({
    from: (value, meta, options, publish, msg) => meta.device.meta.sdm01V2 ? { [v2Key]: v2.from(value, meta, options, publish, msg) } : { [v1Key]: v1.from(value, meta, options, publish, msg) },
});
const dualRailPosition = (rail) => ({
    from: (_value, meta, options, _publish, msg) => {
        const dp = rail === "top" ? 3 : 102;
        // The decoded value loses the datatype and length. Use the last valid raw report for this rail.
        const entries = msg?.data.dpValues ?? [];
        const report = entries.findLast((entry) => entry.dp === dp &&
            entry.datatype === tuya.dataTypes.number &&
            entry.data.length === 4 &&
            Buffer.from(entry.data).readUInt32BE(0) <= 100);
        if (!report)
            return null;
        const converter = rail === "top" ? tuya.valueConverter.coverPosition : tuya.valueConverter.coverPositionInverted;
        const state = {};
        const position = converter.from(tuya.getDataValue(report), meta, options, ({ state: value }) => {
            state[`state_${rail}`] = value;
        });
        return { ...state, [`position_${rail}`]: position };
    },
});
const fzLocal = {
    // FUT035Z+ (_TZB210_ue01a0s2) reports RF color temperature changes
    // as raw lightingColorCtrl frames without updating colorTemperature.
    FUT035ZrfColorTemp: {
        cluster: "lightingColorCtrl",
        type: "raw",
        convert: (model, msg, publish, options, meta) => {
            if (meta.device.manufacturerName !== "_TZB210_ue01a0s2")
                return;
            if (!Buffer.isBuffer(msg.data) || msg.data.length < 2)
                return;
            const raw = msg.data.readUInt16LE(msg.data.length - 2);
            if (raw < 0 || raw > 1000)
                return;
            return {
                color_temp: Math.round(500 - (raw * 347) / 1000),
            };
        },
    },
    // biome-ignore lint/style/useNamingConvention: ignored using `--suppress`
    TS0301_dual_rail_2: {
        cluster: "closuresWindowCovering",
        type: ["attributeReport", "readResponse"],
        options: [
            e
                .binary("invert_top_rail", ea.SET, true, false)
                .withDescription("Invert the top rail so that 'open' (position 100) raises the rail instead of lowering it; default false keeps the upstream convention (position 100 = down)."),
        ],
        convert: (model, msg, publish, options, meta) => {
            const N = msg.data.currentPositionLiftPercentage;
            if (N === undefined || N > 100)
                return;
            const bottom = N < 50 ? 0 : Math.round(utils.mapNumberRange(N, 50, 100, 0, 100));
            let top = N > 50 ? 0 : Math.round(utils.mapNumberRange(N, 0, 50, 0, 100));
            if (options?.invert_top_rail === true)
                top = 100 - top;
            return {
                position: N,
                state: N === 0 ? "CLOSE" : "OPEN",
                position_bottom: bottom,
                state_bottom: bottom === 0 ? "CLOSE" : "OPEN",
                position_top: top,
                state_top: top === 0 ? "CLOSE" : "OPEN",
            };
        },
    },
    // ZT08 (_TZE284_hodyryli) — LCD weather station with clock.
    // The MCU expects mcuSyncTime in raw Unix seconds (8 bytes: UTC + local),
    // followed by a DP 17 write ~500 ms later that commits the new time to the LCD.
    // Without the DP 17 commit the MCU silently ignores the sync and the clock stays at 00:xx.
    // See: https://github.com/Koenkk/zigbee2mqtt/issues/29627
    zt08ClockSync: {
        cluster: "manuSpecificTuya",
        type: ["commandMcuSyncTime"],
        convert: (model, msg, publish, options, meta) => {
            void (async () => {
                try {
                    const ep = msg.endpoint;
                    const now = new Date();
                    const utcTime = Math.round(now.getTime() / 1000);
                    const localTime = utcTime - now.getTimezoneOffset() * 60;
                    const be4 = (n) => [(n >>> 24) & 0xff, (n >>> 16) & 0xff, (n >>> 8) & 0xff, n & 0xff];
                    const payload = [...be4(utcTime), ...be4(localTime)];
                    await ep.command("manuSpecificTuya", "mcuSyncTime", { payloadSize: 8, payload }, { disableDefaultResponse: true });
                    await utils.sleep(500);
                    try {
                        await tuya.sendDataPointBool(ep, 17, false);
                    }
                    catch {
                        /* DP 17 may not exist on no-clock siblings; safe to ignore */
                    }
                }
                catch {
                    /* time sync best-effort */
                }
            })();
        },
    },
    TLSR82xxAction: {
        cluster: "genOnOff",
        type: ["attributeReport", "readResponse"],
        convert: (model, msg, publish, options, meta) => {
            if (Object.hasOwn(msg.data, "onOff")) {
                const btn = msg.endpoint.ID;
                const state = msg.data["onOff"] === 1 ? "on" : "off";
                return { action: `${state}_${btn}` };
            }
        },
    },
    // biome-ignore lint/style/useNamingConvention: ignored using `--suppress`
    TS0726_action: {
        cluster: "genOnOff",
        type: ["commandTuyaAction"],
        convert: (model, msg, publish, options, meta) => {
            return { action: `scene_${msg.endpoint.ID}` };
        },
    },
    // biome-ignore lint/style/useNamingConvention: ignored using `--suppress`
    TS0222_humidity: {
        ...fz.humidity,
        convert: (model, msg, publish, options, meta) => {
            const result = fz.humidity.convert(model, msg, publish, options, meta);
            if (result)
                result.humidity *= 10;
            return result;
        },
    },
    scene_recall: {
        cluster: "genScenes",
        type: "commandRecall",
        convert: (model, msg, publish, options, meta) => {
            if ((0, utils_1.hasAlreadyProcessedMessage)(msg, model))
                return;
            const payload = {
                action: (0, utils_1.postfixWithEndpointName)(`scene_${msg.data.sceneid}`, msg, model, meta),
            };
            (0, utils_1.addActionGroup)(payload, msg, model);
            return payload;
        },
    },
    scenes_recall_scene_65029: {
        cluster: "65029",
        type: ["raw", "attributeReport"],
        convert: (model, msg, publish, options, meta) => {
            const id = meta.device.modelID === "005f0c3b" ? msg.data[0] : msg.data[msg.data.length - 1];
            return { action: `scene_${id}` };
        },
    },
    // biome-ignore lint/style/useNamingConvention: ignored using `--suppress`
    TS0201_battery: {
        cluster: "genPowerCfg",
        type: ["attributeReport", "readResponse"],
        convert: (model, msg, publish, options, meta) => {
            // https://github.com/Koenkk/zigbee2mqtt/issues/11470
            // https://github.com/Koenkk/zigbee-herdsman-converters/pull/8246
            if (msg.data.batteryPercentageRemaining === 200 &&
                msg.data.batteryVoltage < 30 &&
                !["_TZ3000_lqmvrwa2"].includes(meta.device.manufacturerName))
                return;
            return fz.battery.convert(model, msg, publish, options, meta);
        },
    },
    // biome-ignore lint/style/useNamingConvention: ignored using `--suppress`
    TS0201_humidity: {
        ...fz.humidity,
        convert: (model, msg, publish, options, meta) => {
            if (["_TZ3210_ncw88jfq", "_TZ3000_ywagc4rj", "_TZ3000_isw9u95y", "_TZ3000_yupc0pb7", "_TZ3000_wol32olt"].includes(meta.device.manufacturerName)) {
                msg.data.measuredValue *= 10;
            }
            return fz.humidity.convert(model, msg, publish, options, meta);
        },
    },
    ts0201_temperature_humidity_alarm: {
        cluster: "manuSpecificTuya2",
        type: ["attributeReport", "readResponse"],
        convert: (model, msg, publish, options, meta) => {
            const result = {};
            if (msg.data.alarmTemperatureMax !== undefined) {
                result.alarm_temperature_max = msg.data.alarmTemperatureMax;
            }
            if (msg.data.alarmTemperatureMin !== undefined) {
                result.alarm_temperature_min = msg.data.alarmTemperatureMin;
            }
            if (msg.data.alarmHumidityMax !== undefined) {
                result.alarm_humidity_max = msg.data.alarmHumidityMax;
            }
            if (msg.data.alarmHumidityMin !== undefined) {
                result.alarm_humidity_min = msg.data.alarmHumidityMin;
            }
            if (msg.data.alarmHumidity !== undefined) {
                const sensorAlarmLookup = { "0": "below_min_humdity", "1": "over_humidity", "2": "off" };
                result.alarm_humidity = sensorAlarmLookup[msg.data.alarmHumidity];
            }
            if (msg.data.alarmTemperature !== undefined) {
                const sensorAlarmLookup = { "0": "below_min_temperature", "1": "over_temperature", "2": "off" };
                result.alarm_temperature = sensorAlarmLookup[msg.data.alarmTemperature];
            }
            return result;
        },
    },
    humidity10: {
        cluster: "msRelativeHumidity",
        type: ["attributeReport", "readResponse"],
        convert: (model, msg, publish, options, meta) => {
            const humidity = msg.data.measuredValue / 10.0;
            if (humidity >= 0 && humidity <= 100) {
                return { humidity };
            }
        },
    },
    temperature_unit: {
        cluster: "manuSpecificTuya2",
        type: ["attributeReport", "readResponse"],
        convert: (model, msg, publish, options, meta) => {
            const result = {};
            if (msg.data["57355"] !== undefined) {
                result.temperature_unit = utils.getFromLookup(msg.data["57355"], {
                    "0": "celsius",
                    "1": "fahrenheit",
                });
            }
            return result;
        },
    },
    // biome-ignore lint/style/useNamingConvention: ignored using `--suppress`
    TS011F_threshold: {
        cluster: "manuSpecificTuya3",
        type: "raw",
        convert: (model, msg, publish, options, meta) => {
            const splitToAttributes = (value) => {
                const result = {};
                const len = value.length;
                let i = 0;
                while (i < len) {
                    const key = value.readUInt8(i);
                    result[key] = [value.readUInt8(i + 1), value.readUInt16BE(i + 2)];
                    i += 4;
                }
                return result;
            };
            const lookup = { 0: "OFF", 1: "ON" };
            const command = msg.data[2];
            const data = msg.data.slice(3);
            if (command === 0xe6) {
                const value = splitToAttributes(data);
                const result = {};
                if (0x05 in value) {
                    result.temperature_threshold = value[0x05][1];
                    result.temperature_breaker = lookup[value[0x05][0]];
                }
                if (0x07 in value) {
                    result.power_threshold = value[0x07][1];
                    result.power_breaker = lookup[value[0x07][0]];
                }
                return result;
            }
            if (command === 0xe7) {
                const value = splitToAttributes(data);
                return {
                    over_current_threshold: value[0x01][1],
                    over_current_breaker: lookup[value[0x01][0]],
                    over_voltage_threshold: value[0x03][1],
                    over_voltage_breaker: lookup[value[0x03][0]],
                    under_voltage_threshold: value[0x04][1],
                    under_voltage_breaker: lookup[value[0x04][0]],
                };
            }
        },
    },
    // biome-ignore lint/style/useNamingConvention: ignored using `--suppress`
    PJ1203A_sync_time_increase_seq: {
        cluster: "manuSpecificTuya",
        type: ["commandMcuSyncTime"],
        convert: (model, msg, publish, options, meta) => {
            const priv = storeLocal.getPrivatePJ1203A(meta.device);
            priv.last_seq += priv.seq_inc;
        },
    },
    pj1203aIgnoreProprietary: {
        cluster: "manuSpecificPJ1203A",
        type: ["commandUnknownD0", "commandUnknownD2"],
        convert: () => { },
    },
    // biome-ignore lint/style/useNamingConvention: ignored using `--suppress`
    PJ1203A_strict_fz_datapoints: {
        ...tuya.fz.datapoints,
        convert: (model, msg, publish, options, meta) => {
            // Uncomment the next line to test the behavior when random messages are lost
            // if ( Math.random() < 0.05 ) return;
            const priv = storeLocal.getPrivatePJ1203A(meta.device);
            // Detect missing or re-ordered messages but allow duplicate messages (should we?).
            const expectedSeq = (priv.last_seq + priv.seq_inc) & 0xffff;
            if (msg.data.seq !== expectedSeq && msg.data.seq !== priv.last_seq) {
                logger_1.logger.debug(`[PJ1203A] Missing or re-ordered message detected: Got seq=${msg.data.seq}, expected ${priv.next_seq}`, NS);
                priv.clear();
            }
            priv.last_seq = msg.data.seq;
            // And finally, process the datapoint using tuya.fz.datapoints
            return tuya.fz.datapoints.convert(model, msg, publish, options, meta);
        },
    },
    ts020cIlluminance: {
        cluster: "manuSpecificTuya2",
        type: ["attributeReport"],
        convert: (model, msg, publish, options, meta) => {
            const result = {};
            if ("57345" in msg.data) {
                result.illuminance = msg.data["57345"];
            }
            return result;
        },
    },
    ts0049_countdown: {
        cluster: "manuSpecificTuyaE001",
        type: "raw",
        convert: (model, msg, publish, options, meta) => {
            const len = msg.data.length;
            const command = msg.data[2];
            if (len > 10 && command === 0x0a && msg.data[7] === 0x0b && (msg.data[6] === 0x05 || msg.data[6] === 0x06)) {
                const data = msg.data.slice(8);
                const value = data.readUInt32BE(0);
                return {
                    countdown: value / 60,
                };
            }
        },
    },
    // biome-ignore lint/style/useNamingConvention: ignored using `--suppress`
    TS0004_backlight_mode: {
        cluster: "genOnOff",
        type: ["attributeReport", "readResponse"],
        convert: (model, msg, publish, options, meta) => {
            if (msg.data.tuyaBacklightMode !== undefined) {
                const backlightLookup = { 0: "red_when_on", 1: "pink_when_on", 2: "red_on_blue_off", 3: "pink_on_blue_off" };
                return { backlight_mode: backlightLookup[msg.data.tuyaBacklightMode] };
            }
        },
    },
    // TS0601_smart_scene_knob //
    // biome-ignore lint/style/useNamingConvention: ignored using `--suppress`
    TS0601_smart_scene_knob_light_onoff: {
        cluster: "genOnOff",
        type: ["commandOn", "commandOff"],
        convert: (model, msg, publish, options, meta) => {
            const groupId = msg.groupID;
            if (!groupId)
                return;
            const baseGroupId = meta.state?.base_group_id;
            const status = meta.state?.assignment_status || statusUnassigned;
            const command = msg.type === "commandOn" ? "on" : "off";
            if (status === statusWaiting) {
                return {
                    base_group_id: groupId,
                    assignment_status: statusReady,
                    action: `light_1_${command}`,
                    action_group: groupId,
                    action_button: 1,
                };
            }
            if (status === statusReady && baseGroupId) {
                const button = getButtonFromGroupId(groupId, baseGroupId);
                if (!button)
                    return;
                return {
                    action: `light_${button}_${command}`,
                    action_group: groupId,
                    action_button: button,
                };
            }
            return { action_group: groupId, assignment_status: statusUnassigned };
        },
    },
    // biome-ignore lint/style/useNamingConvention: ignored using `--suppress`
    TS0601_smart_scene_knob_light_brightness: {
        cluster: "genLevelCtrl",
        type: ["commandMoveToLevelWithOnOff", "commandMoveToLevel"],
        convert: (model, msg, publish, options, meta) => {
            const groupId = msg.groupID;
            if (!groupId)
                return;
            const baseGroupId = meta.state?.base_group_id;
            const status = meta.state?.assignment_status || statusUnassigned;
            const level = msg.data.level;
            const prevBrightness = meta.state?.brightness;
            const prevDirection = meta.state?.brightness_direction;
            let direction = "";
            if (prevBrightness !== undefined) {
                if (level > prevBrightness)
                    direction = "_up";
                else if (level < prevBrightness)
                    direction = "_down";
                else
                    direction = prevDirection || "";
            }
            if (status === statusWaiting) {
                return {
                    base_group_id: groupId,
                    assignment_status: statusReady,
                    action: `light_1_brightness${direction}`,
                    action_group: groupId,
                    action_button: 1,
                    brightness: level,
                    brightness_direction: direction,
                };
            }
            if (status === statusReady && baseGroupId) {
                const button = getButtonFromGroupId(groupId, baseGroupId);
                if (!button)
                    return;
                return {
                    action: `light_${button}_brightness${direction}`,
                    action_group: groupId,
                    action_button: button,
                    brightness: level,
                    brightness_direction: direction,
                };
            }
            return { action_group: groupId, brightness: level };
        },
    },
    // biome-ignore lint/style/useNamingConvention: ignored using `--suppress`
    TS0601_smart_scene_knob_light_colortemp: {
        // Direction: higher mired = warmer = down, lower mired = cooler = up
        cluster: "lightingColorCtrl",
        type: ["commandMoveToColorTemp"],
        convert: (model, msg, publish, options, meta) => {
            const groupId = msg.groupID;
            if (!groupId)
                return;
            const baseGroupId = meta.state?.base_group_id;
            const status = meta.state?.assignment_status || statusUnassigned;
            const colortemp = msg.data.colortemp;
            const prevColortemp = meta.state?.color_temp;
            const prevDirection = meta.state?.color_temp_direction;
            let direction = "";
            if (prevColortemp !== undefined) {
                if (colortemp > prevColortemp)
                    direction = "_down";
                else if (colortemp < prevColortemp)
                    direction = "_up";
                else
                    direction = prevDirection || "";
            }
            if (status === statusWaiting) {
                return {
                    base_group_id: groupId,
                    assignment_status: statusReady,
                    action: `light_1_colortemp${direction}`,
                    action_group: groupId,
                    action_button: 1,
                    color_temp: colortemp,
                    color_temp_direction: direction,
                };
            }
            if (status === statusReady && baseGroupId) {
                const button = getButtonFromGroupId(groupId, baseGroupId);
                if (!button)
                    return;
                return {
                    action: `light_${button}_colortemp${direction}`,
                    action_group: groupId,
                    action_button: button,
                    color_temp: colortemp,
                    color_temp_direction: direction,
                };
            }
            return { action_group: groupId, color_temp: colortemp };
        },
    },
    // biome-ignore lint/style/useNamingConvention: ignored using `--suppress`
    TS0601_smart_scene_knob_curtain_command: {
        // DP 1: 0=start, 2=stop (1=init rotation, ignored)
        // DP 2: 4-byte big-endian position 0-100%
        cluster: "manuSpecificTuya",
        type: ["commandDataRequest"],
        convert: (model, msg, publish, options, meta) => {
            const groupId = msg.groupID;
            if (!groupId)
                return;
            const baseGroupId = meta.state?.base_group_id;
            const status = meta.state?.assignment_status || statusUnassigned;
            const dpValues = msg.data.dpValues;
            if (!dpValues || dpValues.length === 0)
                return;
            const dp = dpValues[0].dp;
            const data = dpValues[0].data;
            let action = null;
            let position = null;
            if (dp === 1) {
                const commands = { 0: "start", 2: "stop" };
                action = commands[data[0]] || null;
            }
            else if (dp === 2) {
                position = (data[0] << 24) | (data[1] << 16) | (data[2] << 8) | data[3];
                const prevPosition = meta.state?.curtain_position;
                const prevDirection = meta.state?.curtain_position_direction;
                if (prevPosition !== undefined) {
                    if (position > prevPosition)
                        action = "position_open";
                    else if (position < prevPosition)
                        action = "position_close";
                    else
                        action = prevDirection ? `position${prevDirection}` : "position";
                }
                else {
                    action = "position";
                }
            }
            if (!action)
                return;
            const result = { action_group: groupId };
            if (position !== null) {
                result.curtain_position = position;
                if (action.includes("_open"))
                    result.curtain_position_direction = "_open";
                else if (action.includes("_close"))
                    result.curtain_position_direction = "_close";
            }
            if (status === statusWaiting) {
                return {
                    ...result,
                    base_group_id: groupId,
                    assignment_status: statusReady,
                    action: `curtain_1_${action}`,
                    action_button: 1,
                };
            }
            if (status === statusReady && baseGroupId) {
                const button = getButtonFromGroupId(groupId, baseGroupId);
                if (!button)
                    return;
                return {
                    ...result,
                    action: `curtain_${button}_${action}`,
                    action_button: button,
                };
            }
            return result;
        },
    },
    // biome-ignore lint/style/useNamingConvention: ignored using `--suppress`
    TS0601_smart_light_brightness: {
        cluster: "genLevelCtrl",
        type: ["commandMoveToLevel", "commandMoveToLevelWithOnOff"],
        convert: (model, msg, publish, options, meta) => {
            const zone_map = Object.fromEntries(Object.keys(meta.state)
                .filter((key) => key.startsWith("group_id"))
                .map((k) => [meta.state[k], k.replace("group_id_l", "")]));
            var endppointN = zone_map[msg.groupID];
            if (!endppointN) {
                return;
            }
            return {
                [`brightness_l${endppointN}`]: msg.data?.level,
            };
        },
    },
    // biome-ignore lint/style/useNamingConvention: ignored using `--suppress`
    TS0601_smart_light_color_temp: {
        cluster: "lightingColorCtrl",
        type: ["commandMoveToColorTemp"],
        convert: (model, msg, publish, options, meta) => {
            const zone_map = Object.fromEntries(Object.keys(meta.state)
                .filter((key) => key.startsWith("group_id"))
                .map((k) => [meta.state[k], k.replace("group_id_l", "")]));
            var endppointN = zone_map[msg.groupID];
            if (!endppointN) {
                return;
            }
            return {
                [`color_temp_l${endppointN}`]: msg.data?.colortemp,
            };
        },
    },
    // biome-ignore lint/style/useNamingConvention: ignored using `--suppress`
    TS0601_smart_thermostat_command: {
        cluster: "manuSpecificTuya",
        type: ["commandDataRequest"],
        convert: (model, msg, publish, options, meta) => {
            const dpValues = msg.data.dpValues;
            if (!dpValues || dpValues.length === 0)
                return;
            const dp = dpValues[0].dp;
            const data = dpValues[0].data;
            if (dp === 1) {
                logger_1.logger.info(JSON.stringify(data[0]), NS);
                return {
                    thermostat: data[0] ? "ON" : "OFF",
                };
            }
            if (dp === 2) {
                return {
                    current_heating_setpoint: data[3],
                };
            }
            if (dp === 5) {
                return {
                    fan_mode: data[0],
                };
            }
        },
    },
    // AR331 Pro (DP 114): corrects out-of-range override_temperature written by the device
    // (signed int16 underflow when knob is turned below 5°C). Uses a 2-sec debounce because
    // the device echoes DP114 twice per change. Writes back the clamped minimum.
    ar331ProDp114Corrector: {
        cluster: "manuSpecificTuya",
        type: ["commandDataReport", "commandDataResponse"],
        convert: (model, msg, _publish, _options, _meta) => {
            const dpValues = msg.data.dpValues;
            if (!dpValues)
                return;
            for (const dpValue of dpValues) {
                if (dpValue.dp !== 114)
                    continue;
                const buf = dpValue.data;
                let raw;
                if (dpValue.datatype === 2) {
                    // value type: 4-byte unsigned BE integer
                    raw = buf.readUInt32BE(0);
                    if (raw > 32767)
                        raw -= 65536;
                }
                else if (dpValue.datatype === 0) {
                    // raw type: 2-byte LE (device quirk)
                    if (buf.length < 2)
                        continue;
                    raw = buf.readUInt16LE(0);
                    if (raw > 32767)
                        raw -= 65536;
                }
                else {
                    continue;
                }
                const temp = raw / 10;
                if (temp >= 5 && temp <= 40)
                    continue;
                const now = Date.now();
                const lastCorrection = globalStore.getValue(msg.device, "ar331ProDp114CorrectionTime", 0);
                if (now - lastCorrection < 2000)
                    continue;
                globalStore.putValue(msg.device, "ar331ProDp114CorrectionTime", now);
                const corrected = Math.round(Math.max(5, Math.min(40, temp)) * 10);
                tuya.sendDataPointValue(msg.endpoint, 114, corrected).catch(() => { });
            }
        },
    },
    // biome-ignore lint/style/useNamingConvention: ignored using `--suppress`
    TS0601_cover_1_tilt: {
        cluster: "manuSpecificTuya",
        type: ["commandDataReport", "commandDataResponse", "commandActiveStatusReport"],
        convert: (model, msg, publish, options, meta) => {
            if (!ts0601Cover1TiltManufacturers.includes(meta.device.manufacturerName))
                return;
            const dpValue = msg.data.dpValues.find((v) => v.dp === 21);
            if (!dpValue || dpValue.data.length < 1 || dpValue.data.length > 4)
                return;
            const angle = Math.min(180, dpValue.data.readUIntBE(0, dpValue.data.length));
            return { tilt: Math.round((angle * 100) / 180), flip_angle: angle };
        },
    },
    // biome-ignore lint/style/useNamingConvention: ignored using `--suppress`
    ZM35HQ_attr: {
        cluster: "ssIasZone",
        type: ["attributeReport", "readResponse"],
        convert: (model, msg, publish, options, meta) => {
            let result = {};
            const data = msg.data;
            if (data && data.zoneStatus !== undefined) {
                const result1 = fz.ias_occupancy_alarm_1_report.convert(model, msg, publish, options, meta);
                result = { ...result1 };
            }
            if (data && data.currentZoneSensitivityLevel !== undefined) {
                const senslookup = { 0: "low", 1: "medium", 2: "high" };
                result.sensitivity = senslookup[data.currentZoneSensitivityLevel];
            }
            if (data && data["61441"] !== undefined) {
                const keeptimelookup = { 0: 30, 1: 60, 2: 120 };
                result.keep_time = keeptimelookup[data["61441"]];
            }
            return result;
        },
    },
    command_stop_move_raw: {
        cluster: "lightingColorCtrl",
        type: "raw",
        convert: (model, msg, publish, options, meta) => {
            // commandStopMove without params
            if (msg.data[2] !== 71)
                return;
            if ((0, utils_1.hasAlreadyProcessedMessage)(msg, model))
                return;
            const movestop = "stop";
            const action = (0, utils_1.postfixWithEndpointName)(`hue_${movestop}`, msg, model, meta);
            const payload = { action };
            (0, utils_1.addActionGroup)(payload, msg, model);
            return payload;
        },
    },
    // The Nous B4Z reports the position it started the movement from instead of the position it
    // reached when reporting `moving: STOP`, publish the last position reported while moving instead.
    // https://github.com/Koenkk/zigbee-herdsman-converters/pull/12887
    // biome-ignore lint/style/useNamingConvention: existing
    TS130F_cover_position_tilt: {
        ...fz.cover_position_tilt,
        convert: (model, msg, publish, options, meta) => {
            const result = fz.cover_position_tilt.convert(model, msg, publish, options, meta);
            const property = (0, utils_1.postfixWithEndpointName)("position", msg, model, meta);
            const position = result?.[property];
            const moving = msg.data.tuyaMovingState;
            if (meta.device.manufacturerName !== "_TZ3000_yruungrl" || moving === undefined || !utils.isNumber(position))
                return result;
            if (moving !== 1 /* STOP */) {
                // Remember the position the movement started from and the position reported while moving.
                const moved = globalStore.getValue(msg.endpoint, ts130fPositionKey);
                const start = moved?.start ?? meta.state[property];
                // For commanded positions, only remember reports that acknowledge the target. A later stale report
                // of the start position while still moving must not replace the target before the STOP report.
                if (moved?.target === undefined || position === moved.target) {
                    globalStore.putValue(msg.endpoint, ts130fPositionKey, {
                        ...moved,
                        start,
                        position,
                        raw: msg.data.currentPositionLiftPercentage,
                    });
                }
                return result;
            }
            const moved = globalStore.getValue(msg.endpoint, ts130fPositionKey);
            globalStore.clearValue(msg.endpoint, ts130fPositionKey);
            // Only correct when the reported position is exactly the one the movement started from,
            // any other position is a legitimate (e.g. manual) stop.
            if (utils.isNumber(moved?.position) && utils.isNumber(moved.raw) && position === moved.start && position !== moved.position) {
                logger_1.logger.debug(`Correcting stale position ${position} to ${moved.position}`, NS);
                result[property] = moved.position;
                result[(0, utils_1.postfixWithEndpointName)("state", msg, model, meta)] = moved.position === 0 ? "CLOSE" : "OPEN";
                // Also correct the position on the device itself, it keeps reporting the stale one otherwise.
                msg.endpoint
                    .write("closuresWindowCovering", { currentPositionLiftPercentage: moved.raw }, utils.getOptions(model, msg.endpoint))
                    .catch((error) => logger_1.logger.warning(`Failed to correct stale position: ${error}`, NS));
            }
            return result;
        },
    },
};
// MS032Z stair light controller - DP 125, the six running-light effects.
const ms032zEffects = { running_water: 1, septum: 2, full_bright: 3, following: 4, colorful: 5, smear: 6 };
// MS032Z - DP 103, colour channel order of the addressable strip.
const ms032zColorOrder = {
    RGB: tuya.enum(0),
    RBG: tuya.enum(1),
    GRB: tuya.enum(2),
    GBR: tuya.enum(3),
    BRG: tuya.enum(4),
    BGR: tuya.enum(5),
};
// MS032Z - DP 112, LED driver chip. Tuya only names the first three, the rest are
// numbered. All values have to be listed, otherwise reading a device set to one of
// the unnamed types throws.
const ms032zLedChips = {
    WS2811: tuya.enum(0),
    DMX512: tuya.enum(1),
    FW1935: tuya.enum(2),
    type_3: tuya.enum(3),
    type_4: tuya.enum(4),
    type_5: tuya.enum(5),
    type_6: tuya.enum(6),
    type_7: tuya.enum(7),
    type_8: tuya.enum(8),
    type_9: tuya.enum(9),
    type_10: tuya.enum(10),
    type_11: tuya.enum(11),
    type_12: tuya.enum(12),
    type_13: tuya.enum(13),
    type_14: tuya.enum(14),
    type_15: tuya.enum(15),
};
// Payload: day bitmask, followed by [slot, hour, minute, temperature (2 bytes)] per transition
const thermosphereScheduleDays = ["monday", "tuesday", "wednesday", "thursday", "friday", "saturday", "sunday"];
const thermosphereScheduleDatapoints = [
    [
        16,
        null,
        {
            from: (v, meta) => {
                const result = {};
                for (const [i, day] of thermosphereScheduleDays.entries()) {
                    if (!(v[0] & (1 << i)))
                        continue;
                    const key = `schedule_${day}`;
                    const transitions = (meta.state[key] ?? Array(4).fill("00:00/16.0").join(" ")).split(" ");
                    for (let o = 1; o + 4 < v.length && v[o] < 4; o += 5) {
                        const time = `${String(v[o + 1]).padStart(2, "0")}:${String(v[o + 2]).padStart(2, "0")}`;
                        transitions[v[o]] = `${time}/${(v.readUInt16BE(o + 3) / 10).toFixed(1)}`;
                    }
                    result[key] = transitions.join(" ");
                }
                return result;
            },
        },
    ],
    ...thermosphereScheduleDays.map((day, i) => [
        16,
        `schedule_${day}`,
        {
            to: async (v, meta) => {
                const data = tuya.valueConverter.thermostatScheduleDayMultiDP.to(v);
                // Sent as one transition per message
                for (let slot = 0; slot < 4; slot++) {
                    const payload = Buffer.from([1 << i, slot, ...data.slice(1 + slot * 4, 5 + slot * 4)]);
                    await tuya.sendDataPointRaw(meta.device.endpoints[0], 16, payload);
                }
            },
        },
    ]),
];
const ts0601Wsek35umModeSetpointConverter = {
    cluster: "manuSpecificTuya",
    type: ["commandDataReport"],
    convert: (model, msg) => {
        const mode = msg.data.dpValues?.find((dp) => dp.dp === 2);
        if (mode?.data?.[0] === 0) {
            return { current_heating_setpoint: 5 };
        }
    },
};
const ts0601Wsek35umChildrenLockConverter = {
    from: (value) => value === true,
};
// for https://www.zigbee2mqtt.io/devices/TO-Q-SYS-JZT.html
const Tze2846ocnqlhnlcdBrightnessConverter = {
    from: (value) => value * 20,
    to: (value) => Math.round(value / 20),
};
const Tze2846ocnqlhnfrequencyConverter = {
    from: (value) => {
        return value > 100 ? value / 100 : value;
    },
    to: (value) => value,
};
const moesZm108mManufacturerName = "_TZ3210_mldzab8w";
// This model reports its external wall-switch mode through manuSpecificTuya3, not closuresWindowCovering.
const ts130fCoverSwitchType = tuya.modernExtend.tuyaCoverSwitchType();
const [ts130fCoverSwitchTypeExpose] = ts130fCoverSwitchType.exposes;
ts130fCoverSwitchType.exposes = [(device) => (device.manufacturerName === moesZm108mManufacturerName ? [] : [ts130fCoverSwitchTypeExpose])];
const sp107eLedChips = {
    WS2811: tuya.enum(0),
    DMX512: tuya.enum(1),
    FW1935: tuya.enum(2),
    APA102: tuya.enum(3),
    SC6803: tuya.enum(4),
    WS2801: tuya.enum(5),
    UCS1903: tuya.enum(6),
    TM1812: tuya.enum(7),
    TM1814: tuya.enum(8),
    SK6812: tuya.enum(9),
};
// On both ME201WZ variants DP 21 is the full-tank depth (bottom to full level), and the level percentage is relative to it.
const me201wzLiquidDepthMax = () => te.liquidDepthMax().withDescription("Maximum liquid depth, from the tank bottom up to the full level (the level percentage is relative to it)");
// The ME201WZ regularly picks up false echoes (e.g. -1.1 m, 5 m, 0.24 m), sometimes for hours. A real level changes
// gradually, so drop readings outside the tank or jumping > 5 cm, unless the new level has been read steadily for 12 hours.
// Small or pump-filled tanks really change faster than that, so the jump check is opt-in (readings outside the tank are always
// dropped).
const me201wzWithInstallationHeight = ["_TZE284_kyyu8rbj", "_TZE2841000000_kyyu8rbj", "_TZE2841000000_7uqwvoua"];
const me201wzFilterGlitches = (result, state, device, filterJumps) => {
    const depth = result.liquid_depth;
    const percent = result.liquid_level_percent;
    const lastDepth = state.liquid_depth;
    const height = me201wzWithInstallationHeight.includes(device.manufacturerName)
        ? (result.installation_height ?? state.installation_height)
        : undefined;
    const depthMax = (result.liquid_depth_max ?? state.liquid_depth_max);
    let glitch = false;
    if (depth !== undefined) {
        if (depth < 0 || (height !== undefined && depth > height)) {
            glitch = true;
        }
        else if (filterJumps && lastDepth !== undefined && Math.abs(depth - lastDepth) > 0.05) {
            const candidate = globalStore.getValue(device, "me201wzCandidate");
            if (candidate && Math.abs(depth - candidate.depth) <= 0.03) {
                glitch = Date.now() - candidate.since < 12 * 60 * 60 * 1000;
            }
            else {
                globalStore.putValue(device, "me201wzCandidate", { depth, since: Date.now() });
                glitch = true;
            }
        }
        if (!glitch)
            globalStore.clearValue(device, "me201wzCandidate");
    }
    else if (filterJumps && percent !== undefined && lastDepth !== undefined && depthMax) {
        glitch = Math.abs(percent - Math.min(100, (lastDepth / depthMax) * 100)) > 5 / depthMax;
    }
    if (glitch) {
        delete result.liquid_depth;
        delete result.liquid_level_percent;
        delete result.liquid_state;
        return result;
    }
    // Hold back a liquid state that doesn't match the level, publish it once an accepted level matches it.
    const minSet = (result.min_set ?? state.min_set);
    const maxSet = (result.max_set ?? state.max_set);
    const level = (percent ?? state.liquid_level_percent);
    if (minSet === undefined || maxSet === undefined || level === undefined)
        return result;
    const matches = (s) => (s === "low" && level <= minSet + 1) ||
        (s === "high" && level >= maxSet - 1) ||
        (s === "normal" && level >= minSet - 1 && level <= maxSet + 1);
    if (result.liquid_state !== undefined && !matches(result.liquid_state)) {
        globalStore.putValue(device, "me201wzPendingState", result.liquid_state);
        delete result.liquid_state;
    }
    else if (result.liquid_state === undefined && percent !== undefined) {
        const pending = globalStore.getValue(device, "me201wzPendingState");
        if (pending !== undefined && pending !== state.liquid_state && matches(pending))
            result.liquid_state = pending;
    }
    if (result.liquid_state !== undefined)
        globalStore.clearValue(device, "me201wzPendingState");
    return result;
};
const me201wzComputedPercent = ["_TZE284_mxujdmxo"];
// Shared by the liquid state, depth and percent datapoints, which are filtered together once per message.
const me201wzFiltered = new WeakMap();
const me201wzLevel = {
    from: (v, meta, options, publish, msg) => {
        if (!me201wzFiltered.has(msg)) {
            const dp = Object.fromEntries(msg.data.dpValues.map((d) => [d.dp, tuya.getDataValue(d)]));
            const result = {};
            if (dp[1] !== undefined)
                result.liquid_state = tvc.level.from(dp[1], meta, options);
            // Firmware ME201Z.x reports the depth on DP114 instead of DP2
            const depth = dp[2] ?? dp[114];
            if (depth !== undefined)
                result.liquid_depth = depth / 100;
            if (me201wzComputedPercent.includes(meta.device.manufacturerName)) {
                // The ME202WZ never reports DP22, so compute the percentage from the depth, relative to liquid_depth_max (DP21)
                const depthMax = meta.state.liquid_depth_max;
                if (result.liquid_depth !== undefined && depthMax) {
                    result.liquid_level_percent = Math.min(100, Math.max(0, Math.round((result.liquid_depth / depthMax) * 100)));
                }
            }
            else if (dp[22] !== undefined) {
                result.liquid_level_percent = dp[22];
            }
            me201wzFiltered.set(msg, me201wzFilterGlitches(result, meta.state, meta.device, options?.filter_level_jumps === true));
        }
        return me201wzFiltered.get(msg);
    },
};
// Firmware ME201Z.x uses DP115/DP116 instead of DP19/DP21 for the installation height and max depth, write both.
const me201wzSetting = (newDp) => ({
    from: (v) => v / 100,
    to: async (v, meta) => {
        const endpoint = meta.device.getEndpoint(1);
        await tuya.sendDataPointValue(endpoint, newDp, Math.round(v * 100), "dataRequest", 1);
        return Math.round(v * 100);
    },
});
const hhst001DeadzoneScale = (device) => ["_TZE284_6l44ypoc", "_TZE284_qvmmpbye"].includes(device?.manufacturerName) ? 10 : 1;
function hhst001Schedule(day) {
    const converters = {
        celsius: tvc.thermostatScheduleDayMultiDPWithDayNumber(day, 4, { maxTemperature: 45 }),
        fahrenheit: tvc.thermostatScheduleDayMultiDPWithDayNumber(day, 4, { scale: 1, minTemperature: 32, maxTemperature: 104 }),
    };
    return {
        from: (value, meta, _options, _publish, msg) => {
            const reportedUnit = msg?.data.dpValues.find((dpValue) => dpValue.dp === 46);
            const unit = reportedUnit ? (tuya.getDataValue(reportedUnit) === 1 ? "fahrenheit" : "celsius") : meta?.state?.temperature_scale;
            return converters[unit === "fahrenheit" ? "fahrenheit" : "celsius"].from(value);
        },
        to: (value, meta) => {
            const unit = meta.message.temperature_scale ?? meta.state.temperature_scale;
            if (unit !== "celsius" && unit !== "fahrenheit") {
                throw new Error("Select a temperature unit and wait for its report before editing a schedule");
            }
            return converters[unit].to(value);
        },
    };
}
const am43OpeningMode = tuya.valueConverterBasic.lookup({ tilt: tuya.enum(0), lift: tuya.enum(1) });
const am43Position = (converter) => ({
    from: (v, meta, options, publish, msg) => {
        const value = converter.from(v, meta, options, publish, msg);
        return { [meta.device.meta.openingMode === "tilt" ? "tilt" : "position"]: value, state: value === 0 ? "CLOSE" : "OPEN" };
    },
});

module.exports = {NS,Tze2846ocnqlhnfrequencyConverter,Tze2846ocnqlhnlcdBrightnessConverter,__createBinding,__importStar,__setModuleDefault,am43OpeningMode,am43Position,ar331ProHolidayTimeConverter,bac001SystemMode,bindSlotTS0601SmartSceneKnob,constants_1,convLocal,dpBinary,dpEnumLookup,dpNumeric,dualRailPosition,e,ea,eaycbmThresholds,exposes,ez,fz,fzLocal,fzZosung,getButtonFromGroupId,globalStore,groupIdOffset,hhst001DeadzoneScale,hhst001Schedule,legacy,libColor,logger_1,m,me201wzComputedPercent,me201wzFilterGlitches,me201wzFiltered,me201wzLevel,me201wzLiquidDepthMax,me201wzSetting,me201wzWithInstallationHeight,modeCurtain,modeLight,modeScene,moesZm108mManufacturerName,ms032zColorOrder,ms032zEffects,ms032zLedChips,node_util_1,reporting,sdm01V2Only,sdm01Variant,setupSpm01v25Polling,sixGangIndicatorColorExpose,sixGangIndicatorDatapoints,sixGangIndicatorEndpoints,sixGangIndicatorPayload,sixGangIndicatorToValueConverter,sixGangIndicatorValueConverter,sp107eLedChips,spm01v25Thresholds,spm02Thresholds,statusReady,statusUnassigned,statusWaiting,storeLocal,t3eAction,te,thermosphereScheduleDatapoints,thermosphereScheduleDays,trv603ScheduleConverter,ts0601Cover1TiltManufacturers,ts0601Wsek35umChildrenLockConverter,ts0601Wsek35umModeSetpointConverter,ts130fCoverSwitchType,ts130fCoverSwitchTypeExpose,ts130fPositionKey,tuya,tuyaBase,tuyaLight,tuyaMagicPacket,tuyaWeatherForecast,tvc,tz,tzLocal,tzZosung,utils,utils_1,zcl_1,zht002ProgrammingModeConverter,zigbee_herdsman_1,zosung};

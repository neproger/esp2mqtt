import { type NumericArgs } from "./modernExtend";
import type { ModernExtend } from "./types";
export interface DevelcoGenBasic {
    attributes: {
        develcoPrimarySwVersion: Buffer;
        develcoPrimaryHwVersion: Buffer;
        develcoLedControl: number;
        develcoTxPower: number;
    };
    commands: never;
    commandResponses: never;
}
export interface DevelcoAirQuality {
    attributes: {
        measuredValue: number;
        minMeasuredValue: number;
        maxMeasuredValue: number;
        resolution: number;
    };
    commands: never;
    commandResponses: never;
}
export interface DevelcoIasZone {
    attributes: {
        develcoZoneStatusInterval: number;
        develcoAlarmOffDelay: number;
    };
    commands: never;
    commandResponses: never;
}
export interface DevelcoSeMetering {
    attributes: {
        develcoPulseConfiguration: number;
        develcoCurrentSummation: number;
        develcoInterfaceMode?: number;
    };
    commands: never;
    commandResponses: never;
}
interface DevelcoVocArgs extends Partial<NumericArgs<"manuSpecificDevelcoAirQuality", DevelcoAirQuality>> {
    /** Upper end of the sensor's measurement range in ppb, as read from maxMeasuredValue. */
    maxPpb?: number;
}
export declare const develcoModernExtend: {
    addCustomClusterManuSpecificDevelcoGenBasic: () => ModernExtend;
    addCustomClusterManuSpecificDevelcoIasZone: () => ModernExtend;
    addCustomClusterManuSpecificDevelcoAirQuality: () => ModernExtend;
    addCustomDevelcoSeMeteringCluster: () => ModernExtend;
    readGenBasicPrimaryVersions: () => ModernExtend;
    voc: (args?: Partial<DevelcoVocArgs>) => ModernExtend;
    airQuality: () => ModernExtend;
    batteryLowAA: () => ModernExtend;
    temperature: (args?: Partial<NumericArgs<"msTemperatureMeasurement">>) => ModernExtend;
    deviceTemperature: (args?: Partial<NumericArgs<"genDeviceTempCfg">>) => ModernExtend;
    currentSummation: (args?: Partial<NumericArgs<"seMetering">>) => ModernExtend;
    pulseConfiguration: (args?: Partial<NumericArgs<"seMetering">>) => ModernExtend;
    ledControl: () => ModernExtend;
    txPower: () => ModernExtend;
    zoneStatusInterval: () => ModernExtend;
    acConnected: () => ModernExtend;
    customPulseTrigger: (options?: {
        endpointNames?: string[];
    }) => ModernExtend;
    faultStatus: () => ModernExtend;
};
export {};
//# sourceMappingURL=develco.d.ts.map
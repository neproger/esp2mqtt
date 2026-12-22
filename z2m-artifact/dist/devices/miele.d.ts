import type { DefinitionWithExtend } from "../lib/types";
type ZoneLayout = {
    id: number;
    recordOffset: number;
    programOffset: number;
    maxPower: number;
};
type Zone = {
    id: number;
    state: "ON" | "OFF";
    power: number;
    mode: string;
    maxPower: number;
    raw: number;
    flags: number;
    zoneFlags: number;
    program: number;
};
type Aggregate = Record<"zone_count" | "active_zones" | "hob_power" | "extractor_demand", number>;
export declare function buildSequentialZoneLayout(zoneCount: number, options?: {
    recordStart?: number;
    recordSize?: number;
    programStart?: number;
    maxPower?: number;
}): ZoneLayout[];
export declare function decodeZone(data: Buffer, zoneLayout: ZoneLayout): Zone;
export declare function decodeZones(data: Buffer, zoneLayouts: ZoneLayout[]): Zone[];
export declare function aggregateZones(zones: Zone[]): Aggregate;
export declare const definitions: DefinitionWithExtend[];
export {};
//# sourceMappingURL=miele.d.ts.map
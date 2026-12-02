// ============================================================================
// WORLD'S SMARTEST: FIFTY MILLION WATCHING (v7.0 Gold Master — Wave 2 Ultra-HD)
// `src/v7/engine/StageWorldsV7.ts`
// All 10 Bespoke 1966 "IN LIVING COLOR" Soundstages + 3 Live Booth Coup Regimes
//  - Zero copy-paste walls, zero occluded hero sets, zero giant floor cogs!
//  - Every stage (STAGE_01..STAGE_10) owns unmistakable 1960s architectural wings,
//    open center proscenium, sculptural hero centerpiece & gradient cyclorama
//  - Glossy clearcoated broadcast stage floor + smooth beveled brass/neon rings
//    + warm/cool dual additive studio light pools + gentle volumetric spot sweep
//  - Live animated twin 1966 RCA TK-41 pedestal cameras w/ alternating tally cuts!
// ============================================================================

import * as THREE from 'three';
import type {
  CoupRegimeIdV7,
  CrowdMoodV9,
  ReactiveSignIdV9,
  SeasonIdV7,
  StageWorldIdV7,
  StageWorldSpecV7,
} from '../contracts_v7';
import { resolveContestantProfileV12 } from '../../v12/ContestantProfileV12';
import {
  type AntiMoireFloorKindV7,
  create24KGoldMaterial,
  createAcrylitePanelMaterial,
  createAnodizedAluminumMaterial,
  createAntiMoireFloorMaterial,
  createBluedSteelMaterial,
  createBorosilicateGlassMaterial,
  createChamferedArch,
  createChamferedBox,
  createCircularPortraitMedallionRig,
  createContactShadowDisc,
  createCurvedParabolicCove,
  createFilletedShaft,
  createGrandFeuEnamelMaterial,
  createInvoluteGear,
  createMidCenturyBoomerangPylon,
  createMidCenturyStarburst,
  createNotchedBezel,
  createObsidianMaterial,
  createSmoothBeveledRing,
  createTheaterVelvetMaterial,
  createTungstenBulbHaloSprite,
  createTurnedOrb,
  createVolumetricLightCone,
  createWaistUpStandeeRig1966,
  createWalnutMaterial,
  disposeObject3DTree,
  getBrushedAnodizedTexture,
  getTungstenBulbHaloTexture,
} from './HorologicalCAD';

// ----------------------------------------------------------------------------
// 1. Canonical 1966 Living Color Specs for All 10 Soundstages
// ----------------------------------------------------------------------------

export const STAGE_WORLD_SPECS_V7: Record<StageWorldIdV7, StageWorldSpecV7> = {
  STAGE_01_IBC_DAYTIME_FUNK: {
    stageId: 'STAGE_01_IBC_DAYTIME_FUNK',
    code: 'STG-01',
    name: '30 Rock Studio 6A — 1966 Living Color',
    eraLabel: '1966 IBC Living Color',
    subtitle: 'Starburst Acrylite Fan Pavilion, Sunlit Walnut Slats & Chasing Marquee',
    isSealedVault: false,
    bpm: 108,
    timeSig: '4/4',
    keyLightHex: 0xffe8c2,
    coveLightHex: 0x00bcd0,
    cycBaseHex: 0x1a110c,
    floorBaseHex: 0x24160e,
    tableBedHex: 0x4e2917,
    trimVeneerHex: '#6E3B23',
    trimAccentHex: '#F4A91F',
  },
  STAGE_02_IBC_PRIMETIME_JUBILEE: {
    stageId: 'STAGE_02_IBC_PRIMETIME_JUBILEE',
    code: 'STG-02',
    name: 'IBC Television City — Primetime Jubilee',
    eraLabel: '1966 Primetime Sweeps',
    subtitle: '24K Atomic Starburst Rotunda, Carnaby Cerise & Harvest Gold Chevrons',
    isSealedVault: false,
    bpm: 122,
    timeSig: '4/4',
    keyLightHex: 0xfff3dc,
    coveLightHex: 0xff6b35,
    cycBaseHex: 0xd97228,
    floorBaseHex: 0x8a5232,
    tableBedHex: 0x5c301b,
    trimVeneerHex: '#6E3B23',
    trimAccentHex: '#FFD166',
  },
  STAGE_03_1926_VAUDEVILLE_PIT: {
    stageId: 'STAGE_03_1926_VAUDEVILLE_PIT',
    code: 'STG-03',
    name: '1966 Burbank Pop-Art Carnival',
    eraLabel: '1966 Burbank Pop-Art',
    subtitle: 'Mondrian Color Shutters, Flower-Power Starbursts & Carnaby Blocks',
    isSealedVault: false,
    bpm: 132,
    timeSig: '4/4',
    keyLightHex: 0xfff2da,
    coveLightHex: 0xe63b7a,
    cycBaseHex: 0xc83b6c,
    floorBaseHex: 0x6e4228,
    tableBedHex: 0x4e2815,
    trimVeneerHex: '#6E3B23',
    trimAccentHex: '#F4A91F',
  },
  STAGE_04_1958_ISOLATION_VAULT: {
    stageId: 'STAGE_04_1958_ISOLATION_VAULT',
    code: 'STG-04',
    name: '1964 "$64,000" Teak & Teal Isolation Booth',
    eraLabel: '1964 Network Isolation',
    subtitle: 'Sunlit American Teak Mullions, Peacock Teal Acoustic Glass & Relay Desk',
    isSealedVault: true,
    bpm: 98,
    timeSig: '4/4',
    keyLightHex: 0xf7f4eb,
    coveLightHex: 0x0096a6,
    cycBaseHex: 0x006b75,
    floorBaseHex: 0x6b4024,
    tableBedHex: 0x3e2012,
    trimVeneerHex: '#6E3B23',
    trimAccentHex: '#0096A6',
  },
  STAGE_05_1984_LARSON_CRT_LAB: {
    stageId: 'STAGE_05_1984_LARSON_CRT_LAB',
    code: 'STG-05',
    name: '1967 Apollo-Era Master Color Control Pavilion',
    eraLabel: '1967 Apollo Broadcast Era',
    subtitle: 'Curved Cream & Cobalt Consoles, Orbital Telemetry & RCA Color Bars',
    isSealedVault: false,
    bpm: 126,
    timeSig: '4/4',
    keyLightHex: 0xf4f8ff,
    coveLightHex: 0x1e56c5,
    cycBaseHex: 0x1e56c5,
    floorBaseHex: 0x6e4228,
    tableBedHex: 0x3e2012,
    trimVeneerHex: '#1E56C5',
    trimAccentHex: '#FF6738',
  },
  STAGE_06_ATLANTIC_CITY_PIER: {
    stageId: 'STAGE_06_ATLANTIC_CITY_PIER',
    code: 'STG-06',
    name: 'Atlantic City Steel Pier Pavilion',
    eraLabel: '1965 Boardwalk Roadshow',
    subtitle: 'Gilded Wurlitzer Pipe Fan, Riviera Turquoise Coves & Carnival Arches',
    isSealedVault: false,
    bpm: 128,
    timeSig: '4/4',
    keyLightHex: 0xffeece,
    coveLightHex: 0x00c2b8,
    cycBaseHex: 0x008b94,
    floorBaseHex: 0x744728,
    tableBedHex: 0x006b75,
    trimVeneerHex: '#6A3820',
    trimAccentHex: '#FFD166',
  },
  STAGE_07_1969_MONTE_CARLO_CASINO: {
    stageId: 'STAGE_07_1969_MONTE_CARLO_CASINO',
    code: 'STG-07',
    name: '1969 Monte Carlo Royale',
    eraLabel: '1969 Riviera High Stakes',
    subtitle: 'Ken Adam Ivory-Gold Ribs, Crystal Baccarat Sunburst & Emerald Terrazzo',
    isSealedVault: false,
    bpm: 118,
    timeSig: '5/4',
    keyLightHex: 0xfff0d4,
    coveLightHex: 0xf2a922,
    cycBaseHex: 0x8a3224,
    floorBaseHex: 0x15803d,
    tableBedHex: 0x4f2917,
    trimVeneerHex: '#4F2917',
    trimAccentHex: '#F4C144',
  },
  STAGE_08_WORLDS_FAIR_GEODESIC: {
    stageId: 'STAGE_08_WORLDS_FAIR_GEODESIC',
    code: 'STG-08',
    name: '1965 World’s Fair Pavilion of Tomorrow',
    eraLabel: '1965 Flushing Meadows',
    subtitle: 'Alabaster Unisphere Arches, Googie Boomerang Pylons & Orbiting Dish',
    isSealedVault: false,
    bpm: 120,
    timeSig: '4/4',
    keyLightHex: 0xf4f9ff,
    coveLightHex: 0x3b82e6,
    cycBaseHex: 0x1e56c5,
    floorBaseHex: 0x7a5c44,
    tableBedHex: 0x1e56c5,
    trimVeneerHex: '#1E56C5',
    trimAccentHex: '#52CCFF',
  },
  STAGE_09_CHANNEL_83_UHF_BARGE: {
    stageId: 'STAGE_09_CHANNEL_83_UHF_BARGE',
    code: 'STG-09',
    name: 'Offshore Pirate Radio Ship — M/V Cassandra',
    eraLabel: '1967 Swingin’ High Seas',
    subtitle: 'Spun Aluminum Bridge, Glowing 50kW Klystron Tubes & Ocean Portholes',
    isSealedVault: false,
    bpm: 134,
    timeSig: '4/4',
    keyLightHex: 0xfff0d8,
    coveLightHex: 0x00def0,
    cycBaseHex: 0x008b94,
    floorBaseHex: 0x6e3b23,
    tableBedHex: 0x006b75,
    trimVeneerHex: '#6E3B23',
    trimAccentHex: '#00E5FF',
  },
  STAGE_10_SOVEREIGN_SANCTUM: {
    stageId: 'STAGE_10_SOVEREIGN_SANCTUM',
    code: 'STG-10',
    name: 'Network Executive Penthouse — 38th Floor 30 Rock',
    eraLabel: '1966 Midnight Finale',
    subtitle: 'Champagne Skyline Lancet Windows, 24K Escapement & Astrolabe Marble',
    isSealedVault: false,
    bpm: 108,
    timeSig: '5/4',
    keyLightHex: 0xffecc4,
    coveLightHex: 0xf4a91f,
    cycBaseHex: 0x1e56c5,
    floorBaseHex: 0x6e3b23,
    tableBedHex: 0x4e2815,
    trimVeneerHex: '#6E3B23',
    trimAccentHex: '#FFD166',
  },
};

const STAGE_FLOOR_MAP_V7: Record<StageWorldIdV7, AntiMoireFloorKindV7> = {
  STAGE_01_IBC_DAYTIME_FUNK: 'GRANITE',
  STAGE_02_IBC_PRIMETIME_JUBILEE: 'HERRINGBONE_OAK',
  STAGE_03_1926_VAUDEVILLE_PIT: 'HERRINGBONE_OAK',
  STAGE_04_1958_ISOLATION_VAULT: 'HERRINGBONE_OAK',
  STAGE_05_1984_LARSON_CRT_LAB: 'DIAMOND_PLATE_STEEL',
  STAGE_06_ATLANTIC_CITY_PIER: 'PARQUET',
  STAGE_07_1969_MONTE_CARLO_CASINO: 'TOURMALINE_BAIZE',
  STAGE_08_WORLDS_FAIR_GEODESIC: 'GRANITE',
  STAGE_09_CHANNEL_83_UHF_BARGE: 'DIAMOND_PLATE_STEEL',
  STAGE_10_SOVEREIGN_SANCTUM: 'GRANITE',
};

interface StagePaletteTriad {
  readonly acrylite: readonly [number, number, number];
  readonly cycZenith: string;
  readonly cycMid: string;
  readonly cycHorizon: string;
  readonly ringGlowHex: number;
  readonly warmPoolHex: number;
  readonly coolPoolHex: number;
  readonly spotTintHex: number;
  readonly signText: string;
}

const STAGE_LIVING_COLOR_PALETTES: Record<StageWorldIdV7, StagePaletteTriad> = {
  STAGE_01_IBC_DAYTIME_FUNK: {
    acrylite: [0x00b4c8, 0xf6b224, 0xe8427c],
    cycZenith: '#18100B',
    cycMid: '#2E1B11',
    cycHorizon: '#5C331B',
    ringGlowHex: 0xd4a039,
    warmPoolHex: 0xffcf70,
    coolPoolHex: 0x1896ab,
    spotTintHex: 0xffdf9a,
    signText: 'IBC STUDIO 6A · IN LIVING COLOR',
  },
  STAGE_02_IBC_PRIMETIME_JUBILEE: {
    acrylite: [0xf6b224, 0xe83b7c, 0xff6b35],
    cycZenith: '#C84E24',
    cycMid: '#F2A922',
    cycHorizon: '#FFF3D6',
    ringGlowHex: 0xffc845,
    warmPoolHex: 0xffe082,
    coolPoolHex: 0xe6397a,
    spotTintHex: 0xffe0a0,
    signText: 'STARBURST PALACE · LIVING COLOR',
  },
  STAGE_03_1926_VAUDEVILLE_PIT: {
    acrylite: [0xe63b7a, 0xf4a91f, 0x0096a6],
    cycZenith: '#9B2454',
    cycMid: '#E6397A',
    cycHorizon: '#FAF2DF',
    ringGlowHex: 0xe63b7a,
    warmPoolHex: 0xf4a91f,
    coolPoolHex: 0x0096a6,
    spotTintHex: 0xf7eedb,
    signText: 'BURBANK POP · IN LIVING COLOR',
  },
  STAGE_04_1958_ISOLATION_VAULT: {
    acrylite: [0x0096a6, 0xf4a91f, 0x1e56c5],
    cycZenith: '#5C301B',
    cycMid: '#007B85',
    cycHorizon: '#FAF2DF',
    ringGlowHex: 0x00b8c8,
    warmPoolHex: 0xf4a91f,
    coolPoolHex: 0x00b4c8,
    spotTintHex: 0xf7eedb,
    signText: 'ISOLATION BOOTH · IN LIVING COLOR',
  },
  STAGE_05_1984_LARSON_CRT_LAB: {
    acrylite: [0x1e56c5, 0xff6738, 0x0096a6],
    cycZenith: '#1E56C5',
    cycMid: '#3B82E6',
    cycHorizon: '#FAF2DF',
    ringGlowHex: 0x38c8ff,
    warmPoolHex: 0xff6738,
    coolPoolHex: 0x1e88e5,
    spotTintHex: 0xf7eedb,
    signText: 'APOLLO CONTROL · IN LIVING COLOR',
  },
  STAGE_06_ATLANTIC_CITY_PIER: {
    acrylite: [0x00d2e6, 0xff7838, 0xffd147],
    cycZenith: '#007B85',
    cycMid: '#00A3AE',
    cycHorizon: '#FAF2DF',
    ringGlowHex: 0x18dcf0,
    warmPoolHex: 0xffbe5c,
    coolPoolHex: 0x00dcf0,
    spotTintHex: 0xdff8ff,
    signText: 'STEEL PIER · IN LIVING COLOR',
  },
  STAGE_07_1969_MONTE_CARLO_CASINO: {
    acrylite: [0x15803d, 0xf4c144, 0xd9a441],
    cycZenith: '#6B1C20',
    cycMid: '#B85424',
    cycHorizon: '#FAF2DF',
    ringGlowHex: 0xf2a922,
    warmPoolHex: 0xffd56b,
    coolPoolHex: 0x18e0a8,
    spotTintHex: 0xfff0c6,
    signText: 'GOLD VAULT · IN LIVING COLOR',
  },
  STAGE_08_WORLDS_FAIR_GEODESIC: {
    acrylite: [0x00bef4, 0xf6bc2e, 0xff6b35],
    cycZenith: '#1E56C5',
    cycMid: '#3B82E6',
    cycHorizon: '#FAF2DF',
    ringGlowHex: 0x4cd8ff,
    warmPoolHex: 0xffcf6a,
    coolPoolHex: 0x38d0ff,
    spotTintHex: 0xe6f4ff,
    signText: 'WORLD’S FAIR · IN LIVING COLOR',
  },
  STAGE_09_CHANNEL_83_UHF_BARGE: {
    acrylite: [0x00d8ea, 0xff6738, 0xffd147],
    cycZenith: '#006B75',
    cycMid: '#0096A6',
    cycHorizon: '#FAF2DF',
    ringGlowHex: 0x00ebff,
    warmPoolHex: 0xff8d4c,
    coolPoolHex: 0x10e8ff,
    spotTintHex: 0xcff8ff,
    signText: 'CHANNEL 83 · PIRATE LIVING COLOR',
  },
  STAGE_10_SOVEREIGN_SANCTUM: {
    acrylite: [0xf4a91f, 0x1e56c5, 0xe63b7a],
    cycZenith: '#1E56C5',
    cycMid: '#3B82E6',
    cycHorizon: '#FAF2DF',
    ringGlowHex: 0xffcf54,
    warmPoolHex: 0xffd166,
    coolPoolHex: 0x4cb8ff,
    spotTintHex: 0xffe6b0,
    signText: 'KALEIDOSCOPE · IN LIVING COLOR',
  },
};

export interface SeasonStageOverrideV9 {
  readonly season: SeasonIdV7;
  readonly cycZenith: string;
  readonly cycMid: string;
  readonly cycHorizon: string;
  readonly cycBaseHex: number;
  readonly floorBaseHex: number;
  readonly coveLightHex: number;
  readonly keyLightHex: number;
  readonly warmPoolHex: number;
  readonly coolPoolHex: number;
  readonly ringGlowHex: number;
  readonly tableBedHex: number;
  readonly trimVeneerHex: string;
  readonly trimAccentHex: string;
  readonly pillarStyle: 'WALNUT' | 'CREAM_CHROME' | 'GOLD' | 'ALUMINUM_COBALT';
  readonly floorKind: AntiMoireFloorKindV7;
  readonly signText: string;
}

export const SEASON_STAGE_OVERRIDES_V9: Record<SeasonIdV7, SeasonStageOverrideV9> = {
  1: {
    season: 1,
    cycZenith: '#0D1B2A',
    cycMid: '#0F3D5E',
    cycHorizon: '#FAF2DF',
    cycBaseHex: 0x0d1b2a,
    floorBaseHex: 0x0b1928,
    coveLightHex: 0x00c8dc,
    keyLightHex: 0xfff0d6,
    warmPoolHex: 0xffd57e,
    coolPoolHex: 0x1e8ca0,
    ringGlowHex: 0xd4a039,
    tableBedHex: 0x4e2917,
    trimVeneerHex: '#6E3B23',
    trimAccentHex: '#F4A91F',
    pillarStyle: 'WALNUT',
    floorKind: 'GRANITE',
    signText: 'IBC STUDIO 6A · IN LIVING COLOR',
  },
  2: {
    season: 2,
    cycZenith: '#C84E24',
    cycMid: '#F2A922',
    cycHorizon: '#FFF3D6',
    cycBaseHex: 0xd97228,
    floorBaseHex: 0x8a5232,
    coveLightHex: 0xff6b35,
    keyLightHex: 0xfff3dc,
    warmPoolHex: 0xffe082,
    coolPoolHex: 0xe6397a,
    ringGlowHex: 0xff8c3b,
    tableBedHex: 0x6e3b23,
    trimVeneerHex: '#FAF2DF',
    trimAccentHex: '#FF6B35',
    pillarStyle: 'CREAM_CHROME',
    floorKind: 'HERRINGBONE_OAK',
    signText: 'STARBURST PALACE · LIVING COLOR',
  },
  3: {
    season: 3,
    cycZenith: '#7A2024',
    cycMid: '#B85424',
    cycHorizon: '#FAF2DF',
    cycBaseHex: 0x8a3224,
    floorBaseHex: 0x15803d,
    coveLightHex: 0xf2a922,
    keyLightHex: 0xfff0d4,
    warmPoolHex: 0xffd56b,
    coolPoolHex: 0x15803d,
    ringGlowHex: 0xf2a922,
    tableBedHex: 0x4f2917,
    trimVeneerHex: '#4F2917',
    trimAccentHex: '#F2A922',
    pillarStyle: 'GOLD',
    floorKind: 'TOURMALINE_BAIZE',
    signText: 'GOLD VAULT · IN LIVING COLOR',
  },
  4: {
    season: 4,
    cycZenith: '#1E56C5',
    cycMid: '#3B82E6',
    cycHorizon: '#FAF2DF',
    cycBaseHex: 0x1e56c5,
    floorBaseHex: 0x7a5c44,
    coveLightHex: 0xf2a922,
    keyLightHex: 0xf4f9ff,
    warmPoolHex: 0xf2a922,
    coolPoolHex: 0x4cb8ff,
    ringGlowHex: 0x4cb8ff,
    tableBedHex: 0x1e56c5,
    trimVeneerHex: '#D6DFE8',
    trimAccentHex: '#F2A922',
    pillarStyle: 'ALUMINUM_COBALT',
    floorKind: 'GRANITE',
    signText: 'KALEIDOSCOPE · IN LIVING COLOR',
  },
};

const SHORT_STAGE_ID_ALIASES_V7: Readonly<Record<string, StageWorldIdV7>> = {
  STAGE_01: 'STAGE_01_IBC_DAYTIME_FUNK',
  STAGE_1: 'STAGE_01_IBC_DAYTIME_FUNK',
  'STG-01': 'STAGE_01_IBC_DAYTIME_FUNK',
  STAGE_02: 'STAGE_02_IBC_PRIMETIME_JUBILEE',
  STAGE_2: 'STAGE_02_IBC_PRIMETIME_JUBILEE',
  'STG-02': 'STAGE_02_IBC_PRIMETIME_JUBILEE',
  STAGE_03: 'STAGE_03_1926_VAUDEVILLE_PIT',
  STAGE_3: 'STAGE_03_1926_VAUDEVILLE_PIT',
  'STG-03': 'STAGE_03_1926_VAUDEVILLE_PIT',
  STAGE_04: 'STAGE_04_1958_ISOLATION_VAULT',
  STAGE_4: 'STAGE_04_1958_ISOLATION_VAULT',
  'STG-04': 'STAGE_04_1958_ISOLATION_VAULT',
  STAGE_05: 'STAGE_05_1984_LARSON_CRT_LAB',
  STAGE_5: 'STAGE_05_1984_LARSON_CRT_LAB',
  'STG-05': 'STAGE_05_1984_LARSON_CRT_LAB',
  STAGE_06: 'STAGE_06_ATLANTIC_CITY_PIER',
  STAGE_6: 'STAGE_06_ATLANTIC_CITY_PIER',
  'STG-06': 'STAGE_06_ATLANTIC_CITY_PIER',
  STAGE_07: 'STAGE_07_1969_MONTE_CARLO_CASINO',
  STAGE_7: 'STAGE_07_1969_MONTE_CARLO_CASINO',
  'STG-07': 'STAGE_07_1969_MONTE_CARLO_CASINO',
  STAGE_08: 'STAGE_08_WORLDS_FAIR_GEODESIC',
  STAGE_8: 'STAGE_08_WORLDS_FAIR_GEODESIC',
  'STG-08': 'STAGE_08_WORLDS_FAIR_GEODESIC',
  STAGE_09: 'STAGE_09_CHANNEL_83_UHF_BARGE',
  STAGE_9: 'STAGE_09_CHANNEL_83_UHF_BARGE',
  'STG-09': 'STAGE_09_CHANNEL_83_UHF_BARGE',
  STAGE_10: 'STAGE_10_SOVEREIGN_SANCTUM',
  'STG-10': 'STAGE_10_SOVEREIGN_SANCTUM',
};

// Register non-enumerable short stage aliases (`STAGE_01`..`STAGE_10`) so direct lookups
// (`STAGE_WORLD_SPECS_V7[raw]`) never return `undefined` while keeping `Object.keys()` === 10!
for (const [alias, canonical] of Object.entries(SHORT_STAGE_ID_ALIASES_V7)) {
  if (!(alias in STAGE_WORLD_SPECS_V7)) {
    Object.defineProperty(STAGE_WORLD_SPECS_V7, alias, {
      value: STAGE_WORLD_SPECS_V7[canonical],
      enumerable: false,
      configurable: true,
    });
  }
  if (!(alias in STAGE_FLOOR_MAP_V7)) {
    Object.defineProperty(STAGE_FLOOR_MAP_V7, alias, {
      value: STAGE_FLOOR_MAP_V7[canonical],
      enumerable: false,
      configurable: true,
    });
  }
  if (!(alias in STAGE_LIVING_COLOR_PALETTES)) {
    Object.defineProperty(STAGE_LIVING_COLOR_PALETTES, alias, {
      value: STAGE_LIVING_COLOR_PALETTES[canonical],
      enumerable: false,
      configurable: true,
    });
  }
}

export function resolveStageWorldIdV7(raw: string | StageWorldIdV7 | null | undefined): StageWorldIdV7 {
  if (!raw) return 'STAGE_01_IBC_DAYTIME_FUNK';
  const trimmed = String(raw).trim().toUpperCase();
  if (Object.prototype.hasOwnProperty.call(STAGE_WORLD_SPECS_V7, trimmed)) {
    const spec = (STAGE_WORLD_SPECS_V7 as Record<string, StageWorldSpecV7 | undefined>)[trimmed];
    if (spec) return spec.stageId;
  }
  const byAlias = SHORT_STAGE_ID_ALIASES_V7[trimmed];
  if (byAlias) return byAlias;
  const canonicalKeys = Object.keys(STAGE_WORLD_SPECS_V7) as StageWorldIdV7[];
  const byPrefix = canonicalKeys.find((k) => k.startsWith(trimmed));
  return byPrefix ?? 'STAGE_01_IBC_DAYTIME_FUNK';
}

/**
 * Merges static non-instanced `THREE.Mesh` descendants inside `container` that share the exact
 * same `(material, castShadow, receiveShadow)` tuple into a single `THREE.BufferGeometry` per
 * material in `container`'s local coordinate frame, slashing draw calls by 4x–8x with zero visual change!
 */
function compactStaticMeshesInGroup(
  container: THREE.Object3D,
  skipSubtrees?: ReadonlySet<THREE.Object3D>,
): void {
  container.updateWorldMatrix(true, true);
  const invContainer = new THREE.Matrix4().copy(container.matrixWorld).invert();
  const relMat = new THREE.Matrix4();

  interface Bucket {
    mat: THREE.Material;
    castShadow: boolean;
    receiveShadow: boolean;
    geoms: THREE.BufferGeometry[];
    meshes: THREE.Mesh[];
  }
  const buckets = new Map<string, Bucket>();
  const matIds = new Map<THREE.Material, number>();
  let nextMatId = 1;

  const walk = (node: THREE.Object3D): void => {
    if (skipSubtrees?.has(node)) return;
    if (!node.visible) return;
    if ((node as THREE.Sprite).isSprite) return;

    const mesh = node as THREE.Mesh;
    if (
      mesh.isMesh &&
      !(mesh as unknown as { isInstancedMesh?: boolean }).isInstancedMesh &&
      !Array.isArray(mesh.material) &&
      mesh.geometry &&
      mesh.geometry.getAttribute('position') &&
      !mesh.userData?.interactiveKind
    ) {
      const mat = mesh.material;
      let mId = matIds.get(mat);
      if (!mId) {
        mId = nextMatId++;
        matIds.set(mat, mId);
      }
      const key = `${mId}_${mesh.castShadow ? 1 : 0}_${mesh.receiveShadow ? 1 : 0}`;
      let b = buckets.get(key);
      if (!b) {
        b = {
          mat,
          castShadow: mesh.castShadow,
          receiveShadow: mesh.receiveShadow,
          geoms: [],
          meshes: [],
        };
        buckets.set(key, b);
      }
      relMat.multiplyMatrices(invContainer, mesh.matrixWorld);
      const g = mesh.geometry.index ? mesh.geometry.toNonIndexed() : mesh.geometry.clone();
      g.applyMatrix4(relMat);
      b.geoms.push(g);
      if (mesh.children.length === 0) {
        b.meshes.push(mesh);
        return;
      }
      // If a Mesh has child objects, detach/reparent its children onto `container` in world-preserved space, or walk children!
      b.geoms.pop();
      g.dispose();
    }

    for (let i = 0; i < node.children.length; i++) {
      walk(node.children[i]);
    }
  };

  for (let i = 0; i < container.children.length; i++) {
    walk(container.children[i]);
  }

  for (const b of buckets.values()) {
    if (b.geoms.length < 2) {
      for (const g of b.geoms) g.dispose();
      continue;
    }
    let totalVerts = 0;
    for (const g of b.geoms) {
      totalVerts += g.getAttribute('position').count;
    }
    const pos = new Float32Array(totalVerts * 3);
    const norm = new Float32Array(totalVerts * 3);
    const uv = new Float32Array(totalVerts * 2);
    let vOff = 0;
    for (const g of b.geoms) {
      const pAttr = g.getAttribute('position') as THREE.BufferAttribute;
      const nAttr = g.getAttribute('normal') as THREE.BufferAttribute | undefined;
      const uAttr = g.getAttribute('uv') as THREE.BufferAttribute | undefined;
      pos.set(pAttr.array as ArrayLike<number>, vOff * 3);
      if (nAttr && nAttr.itemSize === 3) {
        norm.set(nAttr.array as ArrayLike<number>, vOff * 3);
      }
      if (uAttr && uAttr.itemSize === 2) {
        uv.set(uAttr.array as ArrayLike<number>, vOff * 2);
      }
      vOff += pAttr.count;
      g.dispose();
    }
    for (const m of b.meshes) {
      m.geometry.dispose();
      m.removeFromParent();
    }
    const mergedGeom = new THREE.BufferGeometry();
    mergedGeom.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    mergedGeom.setAttribute('normal', new THREE.BufferAttribute(norm, 3));
    mergedGeom.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
    mergedGeom.computeBoundingSphere();

    const mergedMesh = new THREE.Mesh(mergedGeom, b.mat);
    mergedMesh.castShadow = b.castShadow;
    mergedMesh.receiveShadow = b.receiveShadow;
    container.add(mergedMesh);
  }
}

// ----------------------------------------------------------------------------
// 2. Built Stage Handle & Sub-Component Contracts
// ----------------------------------------------------------------------------

export type GrantStandeePoseV11 = 'WELCOME' | 'POINTING' | 'APPLAUDING' | 'SUSPENSE';
export type ChallengerStandeePoseV11 = 'IDLE' | 'LOCKING' | 'CELEBRATING' | 'SWEATING';

export interface StandeeDiagnosticsV11 {
  readonly grant: {
    readonly mounted: boolean;
    readonly loaded: boolean;
    readonly pose: GrantStandeePoseV11;
    readonly aspectRatio: number;
    readonly offset: readonly [number, number];
  };
  readonly challenger: {
    readonly mounted: boolean;
    readonly loaded: boolean;
    readonly pose: ChallengerStandeePoseV11;
    readonly aspectRatio: number;
    readonly offset: readonly [number, number];
    readonly header?: string;
    readonly readout: string;
    readonly tallyLit: boolean;
    readonly textureUrl?: string;
    readonly characterId?: string;
  };
  readonly champion: {
    readonly mounted: boolean;
    readonly loaded: boolean;
    readonly pack: 'A' | 'B';
    readonly aspectRatio: number;
    readonly offset: readonly [number, number];
    readonly readout: string;
    readonly tallyLit: boolean;
  };
}

export interface BuiltStageWorldV7 {
  readonly stageId: StageWorldIdV7;
  readonly season: SeasonIdV7;
  readonly spec: StageWorldSpecV7;
  readonly root: THREE.Group;
  readonly reactiveSigns?: Partial<Record<ReactiveSignIdV9 | 'MARQUEE_TITLE', THREE.Object3D>>;
  triggerFresnelTell(isRubySpite?: boolean): void;
  triggerRowCGlint(active: boolean): void;
  triggerApplauseSign?(durationSec?: number): void;
  setReactiveSignState(signId: ReactiveSignIdV9, active: boolean, durationMs?: number): void;
  getStudioSignStates(): Record<ReactiveSignIdV9, boolean>;
  setCrowdMood(mood: CrowdMoodV9, durationMs?: number): void;
  getCrowdMood(): CrowdMoodV9;
  getSeasonId(): SeasonIdV7;
  setReducedMotion?(reduced: boolean): void;
  getRowCColliderMesh(): THREE.Mesh;
  setVipJuryState(boonActive: boolean, baneActive: boolean): void;
  setCoupRegime(regime: CoupRegimeIdV7): void;
  getActiveCoupRegime(): CoupRegimeIdV7;
  setApertureDimFactor(factor: number): void;
  setWingSpanX(halfSpanMeters: number, wingZ?: number): void;
  setBoardActive?(active: boolean): void;
  setStudioHubMode?(hubActive: boolean): void;
  setActiveCameraZone?(zone: 'HUB_WIDE' | 'CENTER_TOTE' | 'LEFT_APPARATUS' | 'RIGHT_SHOWCASE'): void;
  setActiveWingOverlayMode?(
    mode: 'NONE' | 'BIG_WHEEL' | 'GREMLIN' | 'PLINKO' | 'CURTAINS' | 'BARGAIN' | 'SHOWROOM',
  ): void;
  setPodiumMatchState?(
    playerCash: number,
    rivalCash: number,
    rivalName?: string,
    rivalPortraitAsset?: string,
    isHubMode?: boolean,
    activeTurnSide?: 'PLAYER' | 'RIVAL' | 'BOTH',
  ): void;
  setStageCharacterPoses?(
    grantPose: GrantStandeePoseV11,
    challengerPose: ChallengerStandeePoseV11,
    holdSec?: number,
  ): void;
  triggerStageCelebrationWave?(durationSec?: number): void;
  getStandeeDiagnosticsV11?(): StandeeDiagnosticsV11;
  refreshContestantProfileV12?(): void;
  spinLeftWingWheel?(boostRadPerSec?: number): void;
  setMarqueeCrownY?(yMeters: number): void;
  setPortraitFraming?(isPortrait: boolean, aspect?: number, viewportHeight?: number): void;
  setCameraParallax?(
    camPos: THREE.Vector3,
    lookAt: THREE.Vector3,
    fovDeg: number,
    aspect: number,
  ): void;
  triggerRightCurtainReveal(opts?: {
    chosenBay?: number;
    peekMs?: number;
    durationMs?: number;
    skip?: boolean;
  }): void;
  skipRightCurtainReveal(): void;
  resetRightCurtain(): void;
  triggerFinaleSpotlightSweep(active: boolean): void;
  update(dtSec: number, elapsedSec: number): void;
  dispose(): void;
}

const STAGE_SCENIC_PLATE_MAP_V10: Record<StageWorldIdV7, string> = {
  STAGE_01_IBC_DAYTIME_FUNK: 'assets/v10/stage01_studio6a_scenic.webp',
  STAGE_02_IBC_PRIMETIME_JUBILEE: 'assets/v10/stage02_primetime_jubilee_scenic.webp',
  STAGE_03_1926_VAUDEVILLE_PIT: 'assets/v10/stage03_burbank_popart_scenic.webp',
  STAGE_04_1958_ISOLATION_VAULT: 'assets/v10/stage04_isolation_booth_scenic.webp',
  STAGE_05_1984_LARSON_CRT_LAB: 'assets/v10/stage05_apollo_control_scenic.webp',
  STAGE_06_ATLANTIC_CITY_PIER: 'assets/v10/stage06_atlantic_pier_scenic.webp',
  STAGE_07_1969_MONTE_CARLO_CASINO: 'assets/v10/stage07_monte_carlo_scenic.webp',
  STAGE_08_WORLDS_FAIR_GEODESIC: 'assets/v10/stage08_worlds_fair_scenic.webp',
  STAGE_09_CHANNEL_83_UHF_BARGE: 'assets/v10/stage09_pirate_ship_scenic.webp',
  STAGE_10_SOVEREIGN_SANCTUM: 'assets/v10/stage10_executive_penthouse_scenic.webp',
};

// Helper: floor-bolted sculpted satin-brass mounting shoe resting flush on y = 0.00m + Contact AO
function createFloorShoe(
  width: number,
  depth: number,
  height: number,
  metalMat: THREE.Material,
  boltMat: THREE.Material,
): THREE.Group {
  const g = new THREE.Group();
  g.add(
    createContactShadowDisc({
      radiusX: width * 0.86,
      radiusZ: depth * 0.86,
      opacity: 0.54,
      yOffset: 0.004,
      name: 'FloorShoeContactAO',
    }),
  );
  const plate = createChamferedBox({
    width,
    height,
    depth,
    cornerRadius: Math.min(width, depth) * 0.16,
    bevelThickness: 0.01,
    bevelSize: 0.01,
    bevelSegments: 3,
    material: metalMat,
    name: 'FloorAnchorShoe',
  });
  plate.position.y = height * 0.5;
  g.add(plate);

  const bx = width * 0.34;
  const bz = depth * 0.34;
  for (const [sx, sz] of [
    [-bx, -bz],
    [bx, -bz],
    [-bx, bz],
    [bx, bz],
  ] as const) {
    const bolt = createFilletedShaft({
      radius: 0.024,
      height: height * 0.52,
      anglageBevel: 0.006,
      radialSegments: 24,
      material: boltMat,
      name: 'FloorAnchorBolt',
    });
    bolt.position.set(sx, height, sz);
    g.add(bolt);
  }
  return g;
}

// Procedural 1024x512 Radiant 1966 Living Color Broadcast Cyclorama Vista Texture
function createCycloramaGradientTexture(
  stageId: StageWorldIdV7,
  palette: StagePaletteTriad,
  seasonOverride?: SeasonStageOverrideV9,
): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const zen = seasonOverride?.cycZenith ?? palette.cycZenith;
    const mid = seasonOverride?.cycMid ?? palette.cycMid;
    const hor = seasonOverride?.cycHorizon ?? palette.cycHorizon;
    const vGrad = ctx.createLinearGradient(0, 0, 0, 512);
    vGrad.addColorStop(0.0, zen);
    vGrad.addColorStop(0.45, mid);
    vGrad.addColorStop(0.86, hor);
    vGrad.addColorStop(1.0, '#FFE4A3');
    ctx.fillStyle = vGrad;
    ctx.fillRect(0, 0, 1024, 512);

    const season = seasonOverride?.season ?? 1;
    // Season-specific sunlit architectural backdrop motifs visible in the camera horizon band!
    if (season === 2) {
      // Hollywood Blvd Starburst Palace: warm radiating Googie scallops + sunlit golden rays
      ctx.strokeStyle = 'rgba(255, 246, 210, 0.36)';
      ctx.lineWidth = 4;
      for (let i = 0; i < 8; i++) {
        const cx = 90 + i * 124;
        ctx.beginPath();
        ctx.arc(cx, 505, 88, Math.PI, Math.PI * 2);
        ctx.stroke();
      }
    } else if (season === 3) {
      // Manhattan Gold Vault: Art-Deco warm walnut-and-brass skyline silhouettes + golden windows
      const heights = [180, 235, 200, 285, 220, 325, 250, 210, 305, 240, 195, 270, 330, 225, 290, 215];
      const bw = 1024 / heights.length;
      for (let i = 0; i < heights.length; i++) {
        const bh = heights[i];
        const bx = i * bw + 3;
        const by = 512 - bh;
        ctx.fillStyle = i % 2 === 0 ? '#5C301B' : '#472312';
        ctx.fillRect(bx, by, bw - 5, bh);
        if (bh >= 300) {
          ctx.fillStyle = '#F2A922';
          ctx.fillRect(bx + bw * 0.5 - 2, by - 44, 4, 44);
        }
        ctx.fillStyle = '#FFE082';
        for (let wy = by + 12; wy < 498; wy += 14) {
          for (let wx = bx + 7; wx < bx + bw - 10; wx += 10) {
            if (((i * 11 + wy * 3 + wx) % 5) !== 0) {
              ctx.fillRect(wx, wy, 5, 7);
            }
          }
        }
      }
    } else if (season === 4) {
      // Burbank Super-Stage Kaleidoscope: crisp sunlit mid-century diamond chevron bands
      const cols = ['rgba(242,169,34,0.28)', 'rgba(250,242,223,0.24)', 'rgba(230,57,122,0.22)', 'rgba(0,139,148,0.26)'];
      for (let d = 0; d < 16; d++) {
        ctx.fillStyle = cols[d % 4];
        const dx = 32 + d * 64;
        const dy = 270 + (d % 2) * 62;
        ctx.beginPath();
        ctx.moveTo(dx, dy - 48);
        ctx.lineTo(dx + 34, dy);
        ctx.lineTo(dx, dy + 48);
        ctx.lineTo(dx - 34, dy);
        ctx.closePath();
        ctx.fill();
      }
    } else if (stageId === 'STAGE_06_ATLANTIC_CITY_PIER') {
      // Sunlit Riviera Ocean Horizon + Walnut Boardwalk Pier
      const seaGrad = ctx.createLinearGradient(0, 315, 0, 512);
      seaGrad.addColorStop(0.0, '#008B94');
      seaGrad.addColorStop(0.45, '#00A3AE');
      seaGrad.addColorStop(1.0, '#006B75');
      ctx.fillStyle = seaGrad;
      ctx.fillRect(0, 315, 1024, 197);

      ctx.fillStyle = '#5C301B';
      ctx.fillRect(0, 304, 1024, 16);
      for (let px = 16; px < 1024; px += 36) {
        ctx.fillRect(px, 318, 6, 36);
      }
      ctx.fillStyle = '#FFD56B';
      for (let lx = 18; lx < 1010; lx += 22) {
        ctx.beginPath();
        ctx.arc(lx, 296 + Math.sin(lx * 0.07) * 5, 4.2, 0, Math.PI * 2);
        ctx.fill();
      }
    } else if (stageId === 'STAGE_07_1969_MONTE_CARLO_CASINO') {
      ctx.fillStyle = 'rgba(78, 40, 21, 0.42)';
      ctx.beginPath();
      ctx.moveTo(0, 512);
      ctx.lineTo(0, 305);
      ctx.quadraticCurveTo(260, 385, 512, 398);
      ctx.quadraticCurveTo(764, 380, 1024, 295);
      ctx.lineTo(1024, 512);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = 'rgba(255, 230, 150, 0.72)';
      for (let k = 0; k < 85; k++) {
        const kx = ((k * 43) % 996) + 12;
        const ky = 335 + ((k * 29) % 135);
        ctx.fillRect(kx, ky, 5, 4);
      }
    } else if (stageId === 'STAGE_08_WORLDS_FAIR_GEODESIC') {
      ctx.strokeStyle = 'rgba(250, 242, 223, 0.44)';
      ctx.lineWidth = 4;
      for (const r of [160, 240, 330, 420]) {
        ctx.beginPath();
        ctx.arc(512, 490, r, Math.PI, Math.PI * 2);
        ctx.stroke();
      }
    }

    // Theatrical 1966 IBC light-fan rays blooming upward from stage center
    ctx.save();
    ctx.translate(512, 476);
    const rayCount = season === 2 ? 7 : 5;
    for (let i = -rayCount; i <= rayCount; i++) {
      ctx.save();
      ctx.rotate(i * (0.86 / rayCount));
      const rayGrad = ctx.createLinearGradient(0, 0, 0, -470);
      rayGrad.addColorStop(0.0, 'rgba(255, 244, 214, 0.28)');
      rayGrad.addColorStop(0.45, 'rgba(255, 232, 185, 0.08)');
      rayGrad.addColorStop(1.0, 'rgba(255, 232, 185, 0.0)');
      ctx.fillStyle = rayGrad;
      ctx.beginPath();
      ctx.moveTo(-16, 0);
      ctx.lineTo(-52, -470);
      ctx.lineTo(52, -470);
      ctx.lineTo(16, 0);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    }
    ctx.restore();

    const horizonGlow = ctx.createRadialGradient(512, 475, 32, 512, 475, 380);
    horizonGlow.addColorStop(0.0, 'rgba(255, 234, 178, 0.34)');
    horizonGlow.addColorStop(0.55, 'rgba(255, 215, 130, 0.12)');
    horizonGlow.addColorStop(1.0, 'rgba(255, 215, 130, 0.0)');
    ctx.fillStyle = horizonGlow;
    ctx.fillRect(0, 140, 1024, 372);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.ClampToEdgeWrapping;
  tex.wrapT = THREE.ClampToEdgeWrapping;
  return tex;
}

// Soft radial additive spotlight reflection pool texture for the glossy stage floor
function createFloorLightPoolTexture(innerRgba: string, midRgba: string): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 256;
  const ctx = c.getContext('2d');
  if (ctx) {
    const grad = ctx.createRadialGradient(128, 128, 8, 128, 128, 126);
    grad.addColorStop(0.0, innerRgba);
    grad.addColorStop(0.45, midRgba);
    grad.addColorStop(1.0, 'rgba(0,0,0,0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 256, 256);
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

// ----------------------------------------------------------------------------
// 3. Stepped Borosilicate Compliance Fresnel Lamp (Right Wing Stanchion)
// ----------------------------------------------------------------------------

function buildComplianceFresnelLamp(envMap: THREE.Texture) {
  const group = new THREE.Group();
  group.name = 'ComplianceFresnelLamp';

  const brassMat = create24KGoldMaterial(envMap);
  const housingMat = createAnodizedAluminumMaterial(envMap);

  const yokeBase = createChamferedBox({
    width: 0.44,
    height: 0.08,
    depth: 0.24,
    cornerRadius: 0.04,
    material: brassMat,
  });
  group.add(yokeBase);

  for (const sx of [-0.19, 0.19]) {
    const arm = createChamferedBox({
      width: 0.05,
      height: 0.38,
      depth: 0.08,
      cornerRadius: 0.015,
      material: brassMat,
    });
    arm.position.set(sx, 0.2, 0);
    group.add(arm);
  }

  const head = new THREE.Group();
  head.position.set(0, 0.26, 0.04);
  head.rotation.set(0.18, -0.24, 0);
  group.add(head);

  const barrel = createFilletedShaft({
    radius: 0.16,
    height: 0.34,
    baseCollarFlare: 0.025,
    neckCollarFlare: 0.03,
    anglageBevel: 0.01,
    radialSegments: 48,
    centered: true,
    material: housingMat,
    name: 'FresnelBarrel',
  });
  barrel.rotation.x = Math.PI * 0.5;
  head.add(barrel);

  const fresnelPts: THREE.Vector2[] = [
    new THREE.Vector2(0, 0.042),
    new THREE.Vector2(0.038, 0.042),
    new THREE.Vector2(0.04, 0.024),
    new THREE.Vector2(0.076, 0.036),
    new THREE.Vector2(0.078, 0.018),
    new THREE.Vector2(0.114, 0.03),
    new THREE.Vector2(0.116, 0.012),
    new THREE.Vector2(0.148, 0.024),
    new THREE.Vector2(0.15, 0.0),
    new THREE.Vector2(0, 0.0),
  ];
  const lensGeom = new THREE.LatheGeometry(fresnelPts, 48);
  lensGeom.rotateX(Math.PI * 0.5);
  lensGeom.computeVertexNormals();

  const filamentMat = new THREE.MeshStandardMaterial({
    color: 0xffe8ba,
    emissive: 0xffb340,
    emissiveIntensity: 0.34,
    roughness: 0.1,
    metalness: 0.05,
  });

  const lensMat = new THREE.MeshPhysicalMaterial({
    color: 0xe8f7ff,
    emissive: 0xffb340,
    emissiveIntensity: 0.22,
    roughness: 0.08,
    metalness: 0.02,
    transparent: true,
    opacity: 0.84,
    clearcoat: 1.0,
    envMap,
    envMapIntensity: 1.6,
  });

  const lensMesh = new THREE.Mesh(lensGeom, lensMat);
  lensMesh.position.z = 0.175;
  head.add(lensMesh);

  const innerCore = createTurnedOrb({
    radius: 0.095,
    material: filamentMat,
    castShadow: false,
    name: 'FresnelFilamentCore',
  });
  innerCore.position.z = 0.14;
  head.add(innerCore);

  for (const [bx, by, rotX, rotY] of [
    [0, 0.18, -0.38, 0],
    [0, -0.18, 0.38, 0],
    [-0.18, 0, 0, 0.38],
    [0.18, 0, 0, -0.38],
  ] as const) {
    const leaf = createChamferedBox({
      width: bx === 0 ? 0.24 : 0.03,
      height: by === 0 ? 0.24 : 0.03,
      depth: 0.11,
      bevelThickness: 0.008,
      bevelSize: 0.008,
      bevelSegments: 3,
      material: housingMat,
    });
    leaf.position.set(bx, by, 0.23);
    leaf.rotation.set(rotX, rotY, 0);
    head.add(leaf);
  }

  return { group, filamentMat, lensMat };
}

// ----------------------------------------------------------------------------
// 4. Mid-Century Velvet Row-C Risers + HDR Booth-Tell Glint
// ----------------------------------------------------------------------------

function buildRowCAcousticRisers(
  spec: StageWorldSpecV7,
  envMap: THREE.Texture,
  minimalGlintOnly = false,
) {
  const group = new THREE.Group();
  group.name = 'RowCAcousticRisers';

  const brassMat = create24KGoldMaterial(envMap);

  if (!minimalGlintOnly) {
    // Stage-distinct upholstery & gallery architectural finishes (100% sunlit 1966 palette!)
    const upholsteryByStage: Record<StageWorldIdV7, number> = {
      STAGE_01_IBC_DAYTIME_FUNK: 0xa81f48, // Studio 6A Carnaby Rose Velvet
      STAGE_02_IBC_PRIMETIME_JUBILEE: 0xe6397a, // Primetime Carnaby Cerise Velvet
      STAGE_03_1926_VAUDEVILLE_PIT: 0xd94e1f, // Burbank Mod Tangerine Vinyl
      STAGE_04_1958_ISOLATION_VAULT: 0x008b94, // Isolation Booth Peacock Teal
      STAGE_05_1984_LARSON_CRT_LAB: 0x1e56c5, // Apollo Telemetry Cobalt
      STAGE_06_ATLANTIC_CITY_PIER: 0x008b94, // Atlantic City Seafoam Cabana
      STAGE_07_1969_MONTE_CARLO_CASINO: 0x15803d, // Riviera Casino Emerald Velvet
      STAGE_08_WORLDS_FAIR_GEODESIC: 0x1e56c5, // World's Fair Pavilion Cobalt
      STAGE_09_CHANNEL_83_UHF_BARGE: 0x6e3b23, // Pirate Ship Walnut & Canvas
      STAGE_10_SOVEREIGN_SANCTUM: 0x6b1028, // Penthouse 38 Imperial Burgundy Velvet
    };
    const velvetMat = new THREE.MeshStandardMaterial({
      color: upholsteryByStage[spec.stageId] ?? 0xa81f48,
      roughness: 0.62,
      metalness: 0.08,
      envMap,
      envMapIntensity: 0.65,
    });
    const walnutMat = createWalnutMaterial(envMap);

    const tiers = [
      { z: -6.95, h: 0.48, d: 0.62 },
      { z: -7.58, h: 0.90, d: 0.64 },
      { z: -8.22, h: 1.32, d: 0.66 },
    ];

    const riserShadow = createContactShadowDisc({
      radiusX: 1.72,
      radiusZ: 1.28,
      opacity: 0.56,
      yOffset: 0.004,
      name: 'RowCRiserContactAO',
    });
    riserShadow.position.set(0, 0.004, -7.58);
    group.add(riserShadow);

    for (let t = 0; t < tiers.length; t++) {
      const tier = tiers[t];
      const plinth = createChamferedBox({
        width: 2.85,
        height: tier.h,
        depth: tier.d,
        cornerRadius: 0.05,
        bevelThickness: 0.014,
        bevelSize: 0.014,
        bevelSegments: 3,
        material: walnutMat,
      });
      plinth.position.set(0, tier.h * 0.5, tier.z);
      group.add(plinth);

      const cushion = createChamferedBox({
        width: 2.76,
        height: 0.09,
        depth: tier.d * 0.86,
        cornerRadius: 0.04,
        bevelThickness: 0.014,
        bevelSize: 0.014,
        bevelSegments: 3,
        material: velvetMat,
      });
      cushion.position.set(0, tier.h + 0.045, tier.z);
      group.add(cushion);

      const brassNosing = createChamferedBox({
        width: 2.86,
        height: 0.036,
        depth: 0.045,
        material: brassMat,
      });
      brassNosing.position.set(0, tier.h + 0.02, tier.z + tier.d * 0.48);
      group.add(brassNosing);

      if (t === 0) {
        const frontRailPanel = createChamferedBox({
          width: 2.84,
          height: 0.11,
          depth: 0.04,
          cornerRadius: 0.014,
          material: walnutMat,
        });
        frontRailPanel.position.set(0, tier.h + 0.075, tier.z + tier.d * 0.48);
        const frontRailBrassCap = createChamferedBox({
          width: 2.86,
          height: 0.024,
          depth: 0.052,
          cornerRadius: 0.01,
          material: brassMat,
        });
        frontRailBrassCap.position.set(0, tier.h + 0.132, tier.z + tier.d * 0.48);
        group.add(frontRailPanel, frontRailBrassCap);
      }

      for (let s = 0; s < 4; s++) {
        const sx = -1.02 + s * 0.68;
        const seatBack = createChamferedBox({
          width: 0.52,
          height: 0.36,
          depth: 0.09,
          cornerRadius: 0.11,
          material: velvetMat,
        });
        seatBack.position.set(sx, tier.h + 0.25, tier.z - 0.16);
        seatBack.rotation.x = -0.14;
        group.add(seatBack);
      }

      // 5 Sculpted Walnut & Velvet Theatre Seat Armrests framing the 4 audience seats!
      for (let a = 0; a < 5; a++) {
        const ax = -1.36 + a * 0.68;
        const armPost = createChamferedBox({
          width: 0.055,
          height: 0.18,
          depth: 0.32,
          cornerRadius: 0.018,
          material: walnutMat,
        });
        armPost.position.set(ax, tier.h + 0.14, tier.z + 0.02);
        const armPad = createChamferedBox({
          width: 0.072,
          height: 0.036,
          depth: 0.34,
          cornerRadius: 0.016,
          material: velvetMat,
        });
        armPad.position.set(ax, tier.h + 0.24, tier.z + 0.02);
        group.add(armPost, armPad);
      }
    }

    // Twin Sloped 24K Brass Studio Audience Aisle Handrails + Warm Amber Step Courtesy Lights!
    const stepLampMat = new THREE.MeshStandardMaterial({
      color: 0xffd56b,
      emissive: 0xffa826,
      emissiveIntensity: 1.15,
      roughness: 0.18,
    });
    for (const railSide of [-1.46, 1.46] as const) {
      for (const [pz, ph] of [
        [-6.72, 0.88],
        [-8.42, 1.72],
      ] as const) {
        const stanchion = createFilletedShaft({
          radius: 0.024,
          height: ph,
          anglageBevel: 0.005,
          radialSegments: 18,
          material: brassMat,
        });
        stanchion.position.set(railSide, 0, pz);
        group.add(stanchion);
      }
      const railCurve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(railSide, 0.88, -6.72),
        new THREE.Vector3(railSide, 1.3, -7.57),
        new THREE.Vector3(railSide, 1.72, -8.42),
      ]);
      const handrail = new THREE.Mesh(
        new THREE.TubeGeometry(railCurve, 14, 0.022, 12, false),
        brassMat,
      );
      const stepLamp = createTurnedOrb({
        radius: 0.032,
        radialSegments: 14,
        material: stepLampMat,
        castShadow: false,
      });
      stepLamp.position.set(railSide, 0.54, -6.68);
      group.add(handrail, stepLamp);
    }
  } else {
    // Minimal subtle Booth Tell brass cue-lamp stanchion only (zero bleachers blocking painted wall!)
    const cueLampMat = new THREE.MeshStandardMaterial({
      color: 0xffd56b,
      emissive: 0xffa826,
      emissiveIntensity: 0.55,
      roughness: 0.18,
    });
    const cueShoe = createFloorShoe(0.16, 0.16, 0.045, brassMat, brassMat);
    cueShoe.position.set(1.46, 0, -6.72);
    const cueStanchion = createFilletedShaft({
      radius: 0.018,
      height: 0.85,
      anglageBevel: 0.004,
      radialSegments: 14,
      material: brassMat,
    });
    cueStanchion.position.set(1.46, 0.04, -6.72);
    const cueBulb = createTurnedOrb({
      radius: 0.028,
      radialSegments: 12,
      material: cueLampMat,
      castShadow: false,
    });
    cueBulb.position.set(1.46, 0.89, -6.72);
    group.add(cueShoe, cueStanchion, cueBulb);
  }

  const glintAnchor = new THREE.Group();
  glintAnchor.name = 'RowCRolledProgramAnchor';
  // Perched cleanly atop the front-right brass aisle stanchion (outside crowd width x in [-1.30, +1.30])
  glintAnchor.position.set(1.46, 0.94, -6.72);
  group.add(glintAnchor);

  const programMat = new THREE.MeshPhysicalMaterial({
    color: 0xfff8e8,
    emissive: 0x8be9ff,
    emissiveIntensity: 0.14,
    roughness: 0.12,
    metalness: 0.15,
    clearcoat: 1.0,
    envMap,
    envMapIntensity: 1.6,
  });

  const rolledProgram = createFilletedShaft({
    radius: 0.042,
    height: 0.28,
    baseCollarFlare: 0.008,
    neckCollarFlare: 0.008,
    anglageBevel: 0.006,
    radialSegments: 28,
    centered: true,
    material: programMat,
    name: 'RolledProgramScroll',
  });
  rolledProgram.rotation.set(0.28, 0.18, Math.PI * 0.32);
  rolledProgram.visible = false;
  glintAnchor.add(rolledProgram);

  const brassBand = createNotchedBezel({
    notchShape: 'SCALLOP',
    outerRadius: 0.056,
    innerRadius: 0.038,
    thickness: 0.036,
    material: brassMat,
  });
  brassBand.rotation.copy(rolledProgram.rotation);
  brassBand.visible = false;
  glintAnchor.add(brassBand);

  const glintFlareMat = new THREE.MeshStandardMaterial({
    color: 0xffffff,
    emissive: 0x9ef0ff,
    emissiveIntensity: 0.0,
    roughness: 0.05,
    metalness: 0.1,
    transparent: true,
    opacity: 0.0,
    depthWrite: false,
  });

  const glintGroup = new THREE.Group();
  glintGroup.visible = false;
  const flareOrb = createTurnedOrb({
    radius: 0.09,
    material: glintFlareMat,
    castShadow: false,
    receiveShadow: false,
  });
  const rayH = createChamferedBox({
    width: 0.48,
    height: 0.028,
    depth: 0.028,
    material: glintFlareMat,
    castShadow: false,
    receiveShadow: false,
  });
  const rayV = createChamferedBox({
    width: 0.028,
    height: 0.48,
    depth: 0.028,
    material: glintFlareMat,
    castShadow: false,
    receiveShadow: false,
  });
  glintGroup.add(flareOrb, rayH, rayV);
  glintGroup.position.set(0, 0.04, 0.08);
  glintAnchor.add(glintGroup);

  const colliderMat = new THREE.MeshBasicMaterial({
    color: 0xffffff,
    transparent: true,
    opacity: 0.0,
    depthWrite: false,
  });
  const colliderMesh = createChamferedBox({
    width: 2.8,
    height: 1.9,
    depth: 1.7,
    material: colliderMat,
    castShadow: false,
    receiveShadow: false,
    name: 'RowCGlintCollider',
  });
  colliderMesh.position.set(0.55, 1.18, -7.25);
  colliderMesh.userData.interactiveKind = 'ROW_C_GLINT';
  colliderMesh.userData.stageId = spec.stageId;
  group.add(colliderMesh);

  compactStaticMeshesInGroup(group, new Set([glintAnchor, colliderMesh]));

  return {
    group,
    programMat,
    glintFlareMat,
    glintGroup,
    rolledProgram,
    brassBand,
    colliderMesh,
  };
}

// ----------------------------------------------------------------------------
// 5. 6 Cantilevered Smoked-Glass VIP Jury Loges (Architectural Columns & Lamps)
// ----------------------------------------------------------------------------

function buildVipJuryLoges(envMap: THREE.Texture) {
  const group = new THREE.Group();
  group.name = 'VipJuryLoges';

  const brassMat = create24KGoldMaterial(envMap);
  const aluminumMat = createAnodizedAluminumMaterial(envMap);
  const slateMat = createObsidianMaterial(envMap);
  const smokedGlassMat = createBorosilicateGlassMaterial(0x008b94, 0.42, envMap);
  const bluedMat = createBluedSteelMaterial(0x1e56c5, envMap);

  const boonMat = new THREE.MeshStandardMaterial({
    color: 0x00c892,
    emissive: 0x00c892,
    emissiveIntensity: 0.34,
    roughness: 0.18,
    metalness: 0.4,
    envMap,
  });
  const baneMat = new THREE.MeshStandardMaterial({
    color: 0xff6738,
    emissive: 0xff6738,
    emissiveIntensity: 0.34,
    roughness: 0.18,
    metalness: 0.4,
    envMap,
  });

  const colXs = [-1.05, 0, 1.05];
  for (let colIdx = 0; colIdx < colXs.length; colIdx++) {
    const cx = colXs[colIdx];
    const shoe = createFloorShoe(0.42, 0.42, 0.08, brassMat, bluedMat);
    shoe.position.set(cx, 0, -7.85);
    group.add(shoe);

    const col = createFilletedShaft({
      radius: 0.09,
      height: 2.18,
      baseCollarFlare: 0.03,
      neckCollarFlare: 0.03,
      anglageBevel: 0.01,
      radialSegments: 36,
      material: aluminumMat,
    });
    col.position.set(cx, 0.08, -7.85);
    group.add(col);

    // Architectural Boon / Bane Indicator Finial Orbs atop each VIP column
    const boonLamp = createTurnedOrb({
      radius: 0.052,
      radialSegments: 20,
      material: boonMat,
      castShadow: false,
    });
    boonLamp.position.set(cx - 0.075, 2.31, -7.85);
    const baneLamp = createTurnedOrb({
      radius: 0.052,
      radialSegments: 20,
      material: baneMat,
      castShadow: false,
    });
    baneLamp.position.set(cx + 0.075, 2.31, -7.85);
    group.add(boonLamp, baneLamp);

    for (let tierIdx = 0; tierIdx < 2; tierIdx++) {
      const ly = 0.44 + tierIdx * 0.88;
      const lz = -7.28 - tierIdx * 0.24;

      const deck = createChamferedBox({
        width: 0.88,
        height: 0.11,
        depth: 0.72,
        cornerRadius: 0.08,
        material: slateMat,
      });
      deck.position.set(cx, ly, lz);
      group.add(deck);

      const brassTrim = createChamferedBox({
        width: 0.91,
        height: 0.04,
        depth: 0.74,
        cornerRadius: 0.08,
        material: brassMat,
      });
      brassTrim.position.set(cx, ly + 0.06, lz);
      group.add(brassTrim);

      const glassFront = createChamferedBox({
        width: 0.86,
        height: 0.24,
        depth: 0.035,
        cornerRadius: 0.04,
        material: smokedGlassMat,
        castShadow: false,
      });
      glassFront.position.set(cx, ly + 0.2, lz + 0.33);
      group.add(glassFront);

      const topRail = createChamferedBox({
        width: 0.9,
        height: 0.032,
        depth: 0.05,
        cornerRadius: 0.016,
        material: brassMat,
      });
      topRail.position.set(cx, ly + 0.33, lz + 0.33);
      group.add(topRail);
    }
  }

  compactStaticMeshesInGroup(group);

  return { group, boonMat, baneMat };
}

// ----------------------------------------------------------------------------
// 6. All 10 Unmistakable Bespoke 1966 Architectural Hero Worlds & Wing Sets!
//    (ZERO Copy-Paste Walls — Every Stage Commands Center Stage at z = -5.4m!)
// ----------------------------------------------------------------------------

interface BuiltBespokeStageSet {
  readonly group: THREE.Group;
  readonly dimmableAcryliteMats: THREE.MeshPhysicalMaterial[];
  readonly chasingBulbGroups: THREE.MeshStandardMaterial[][];
  readonly update: (dtSec: number, elapsedSec: number) => void;
}

function buildBespokeStageArchitectureAndHero(
  stageId: StageWorldIdV7,
  envMap: THREE.Texture,
): BuiltBespokeStageSet {
  const group = new THREE.Group();
  group.name = `BespokeArchitectureAndHero_${stageId}`;

  const palette = STAGE_LIVING_COLOR_PALETTES[stageId];
  const goldMat = create24KGoldMaterial(envMap);
  const aluminumMat = createAnodizedAluminumMaterial(envMap);
  const bluedMat = createBluedSteelMaterial(0x1e56c5, envMap);
  const walnutMat = createWalnutMaterial(envMap);
  const glassMat = createBorosilicateGlassMaterial(0xdff4ff, 0.34, envMap);
  const acMats = palette.acrylite.map((hex) => createAcrylitePanelMaterial(hex, 0.84, envMap));
  const dimmableAcryliteMats: THREE.MeshPhysicalMaterial[] = [...acMats];
  const chasingBulbGroups: THREE.MeshStandardMaterial[][] = [];
  const bulbGlowMat = new THREE.MeshStandardMaterial({
    color: 0xfff8e2,
    emissive: 0xffd166,
    emissiveIntensity: 1.35,
    roughness: 0.12,
  });

  // Helper to attach 4-circuit instanced chasing `#11` 2700K bulbs + instanced glow halos (`8` draw calls instead of `30+`!)
  const sharedHaloTex = typeof document !== 'undefined' ? getTungstenBulbHaloTexture() : null;
  const addArchBulbs = (
    parent: THREE.Object3D,
    radius: number,
    count: number,
    zOff: number,
    centerY: number,
    bulbHex = 0xffd56b,
  ) => {
    const circuitMats: THREE.MeshStandardMaterial[] = [];
    const haloMats: THREE.MeshBasicMaterial[] = [];
    for (let c = 0; c < 4; c++) {
      const bm = new THREE.MeshStandardMaterial({
        color: 0xfff8e4,
        emissive: bulbHex,
        emissiveIntensity: 1.0,
        roughness: 0.12,
      });
      const hm = new THREE.MeshBasicMaterial({
        map: sharedHaloTex,
        color: bulbHex,
        transparent: true,
        opacity: 0.65,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        toneMapped: false,
      });
      (bm.userData as Record<string, unknown>).haloMat = hm;
      circuitMats.push(bm);
      haloMats.push(hm);
    }

    const orbGeom = new THREE.SphereGeometry(0.048, 10, 8);
    const haloGeom = new THREE.PlaneGeometry(0.24, 0.24);
    const dummy = new THREE.Object3D();
    const buckets: Array<Array<[number, number]>> = [[], [], [], []];

    for (let i = 0; i < count; i++) {
      const a = 0.14 * Math.PI + (i / Math.max(1, count - 1)) * (0.72 * Math.PI);
      buckets[i % 4].push([Math.cos(a) * radius, centerY + Math.sin(a) * radius]);
    }
    for (let c = 0; c < 4; c++) {
      const pts = buckets[c];
      if (pts.length === 0) continue;
      const bInst = new THREE.InstancedMesh(orbGeom, circuitMats[c], pts.length);
      const hInst = new THREE.InstancedMesh(haloGeom, haloMats[c], pts.length);
      hInst.renderOrder = 4;
      for (let k = 0; k < pts.length; k++) {
        dummy.position.set(pts[k][0], pts[k][1], zOff);
        dummy.updateMatrix();
        bInst.setMatrixAt(k, dummy.matrix);
        dummy.position.set(pts[k][0], pts[k][1], zOff + 0.036);
        dummy.updateMatrix();
        hInst.setMatrixAt(k, dummy.matrix);
      }
      bInst.instanceMatrix.needsUpdate = true;
      hInst.instanceMatrix.needsUpdate = true;
      parent.add(bInst, hInst);
    }
    chasingBulbGroups.push(circuitMats);
  };

  switch (stageId) {
    case 'STAGE_01_IBC_DAYTIME_FUNK': {
      // 30 ROCK STUDIO 6A — 1966 BIG-BUDGET NETWORK EXTRAVAGANZA ARCHITECTURE
      // Frames the painted `stage01_studio6a_scenic.webp` Showband, Honeycomb Arch & Control Booth
      // with open-center concentric 24K gold & backlit Acrylite proscenium arches, overhead
      // spinning brass Sputnik chandeliers, and twin illuminated contestant/champion podiums!
      const archesStatic = new THREE.Group();
      archesStatic.name = 'Studio6AConcentricProsceniumArches';

      const darkTrussMat = new THREE.MeshPhysicalMaterial({
        color: 0x222832,
        metalness: 0.82,
        roughness: 0.28,
        clearcoat: 0.3,
        envMap,
        envMapIntensity: 1.15,
      });

      const amberTrimGlowMat = new THREE.MeshStandardMaterial({
        color: 0xffd56b,
        emissive: 0xffb830,
        emissiveIntensity: 1.45,
        roughness: 0.16,
      });
      const playerBuzzerMat = new THREE.MeshStandardMaterial({
        color: 0x52ffcf,
        emissive: 0x00e5a8,
        emissiveIntensity: 1.65,
        roughness: 0.12,
      });
      const rivalBuzzerMat = new THREE.MeshStandardMaterial({
        color: 0xff8a65,
        emissive: 0xff4d2e,
        emissiveIntensity: 1.65,
        roughness: 0.12,
      });
      const sputnikGlobeMat = new THREE.MeshStandardMaterial({
        color: 0xfff8e6,
        emissive: 0xffd166,
        emissiveIntensity: 1.45,
        roughness: 0.12,
      });

      // 1) Multi-Tiered Illuminated 24K Gold & Backlit Acrylite Concentric Proscenium Arches
      const archTiers: ReadonlyArray<{
        innerR: number;
        outerR: number;
        depth: number;
        z: number;
        centerY: number;
        acMat: THREE.MeshPhysicalMaterial;
        bulbCount: number;
        bulbHex: number;
      }> = [
        {
          innerR: 4.65,
          outerR: 5.08,
          depth: 0.24,
          z: -5.58,
          centerY: 0.24,
          acMat: acMats[0], // Peacock Teal
          bulbCount: 36,
          bulbHex: 0xffd56b,
        },
        {
          innerR: 3.88,
          outerR: 4.26,
          depth: 0.22,
          z: -6.14,
          centerY: 0.22,
          acMat: acMats[1], // Harvest Gold
          bulbCount: 28,
          bulbHex: 0xffe082,
        },
        {
          innerR: 3.16,
          outerR: 3.48,
          depth: 0.2,
          z: -6.68,
          centerY: 0.18,
          acMat: acMats[2], // Carnaby Cerise
          bulbCount: 24,
          bulbHex: 0xffd56b,
        },
      ];

      for (let t = 0; t < archTiers.length; t++) {
        const tier = archTiers[t];
        const midR = (tier.innerR + tier.outerR) * 0.5;
        const archFrame = createChamferedArch({
          innerRadius: tier.innerR,
          outerRadius: tier.outerR,
          depth: tier.depth,
          arcAngle: Math.PI,
          startAngle: 0,
          material: goldMat,
          name: `Studio6A_GoldArch_${t}`,
        });
        archFrame.position.set(0, tier.centerY, tier.z);

        const acryliteInlay = createChamferedArch({
          innerRadius: tier.innerR + 0.08,
          outerRadius: tier.outerR - 0.08,
          depth: 0.08,
          arcAngle: Math.PI,
          startAngle: 0,
          bevel: 0.008,
          material: tier.acMat,
          name: `Studio6A_AcryliteArch_${t}`,
        });
        acryliteInlay.castShadow = false;
        acryliteInlay.position.set(0, tier.centerY, tier.z + tier.depth * 0.5 + 0.02);

        archesStatic.add(archFrame, acryliteInlay);

        // Stepped Walnut & 24K Gold Pier Plinths grounding both arch legs to y = 0.00m
        for (const side of [-1, 1] as const) {
          const pierX = side * midR;
          const shoe = createFloorShoe(0.64, 0.58, 0.09, goldMat, bluedMat);
          shoe.position.set(pierX, 0, tier.z);
          const walnutPier = createChamferedBox({
            width: 0.52,
            height: tier.centerY + 0.14,
            depth: 0.44,
            cornerRadius: 0.04,
            material: walnutMat,
          });
          walnutPier.position.set(pierX, (tier.centerY + 0.14) * 0.5 + 0.06, tier.z);
          const goldCap = createChamferedBox({
            width: 0.58,
            height: 0.055,
            depth: 0.48,
            cornerRadius: 0.03,
            material: goldMat,
          });
          goldCap.position.set(pierX, tier.centerY + 0.22, tier.z);
          archesStatic.add(shoe, walnutPier, goldCap);
        }

        // Instanced 4-circuit chasing #11 incandescent tungsten bulbs + 2700K halos
        addArchBulbs(
          group,
          midR,
          tier.bulbCount,
          tier.z + tier.depth * 0.5 + 0.068,
          tier.centerY,
          tier.bulbHex,
        );
      }

      // Sculpted 24K Gold & Harvest-Gold Sunburst Crest Rays fanning along the inner arch crown
      const makeCrestRayGeom = (len: number, halfW: number): THREE.ExtrudeGeometry => {
        const s = new THREE.Shape();
        s.moveTo(0, 0);
        s.lineTo(halfW, len * 0.28);
        s.lineTo(0, len);
        s.lineTo(-halfW, len * 0.28);
        s.closePath();
        const g = new THREE.ExtrudeGeometry(s, {
          depth: 0.045,
          bevelEnabled: true,
          bevelThickness: 0.008,
          bevelSize: 0.008,
          bevelSegments: 2,
        });
        g.translate(0, 0, -0.0225);
        g.computeVertexNormals();
        return g;
      };
      const majorCrestRay = makeCrestRayGeom(0.76, 0.085);
      const minorCrestRay = makeCrestRayGeom(0.54, 0.06);
      for (let r = 0; r < 11; r++) {
        const frac = r / 10;
        const a = Math.PI * (0.2 + frac * 0.6);
        const isMajor = r % 2 === 0;
        const ray = new THREE.Mesh(
          isMajor ? majorCrestRay : minorCrestRay,
          isMajor ? goldMat : acMats[1],
        );
        ray.position.set(Math.cos(a) * 3.44, 0.18 + Math.sin(a) * 3.44, -6.72);
        ray.rotation.z = a - Math.PI * 0.5;
        ray.castShadow = false;
        archesStatic.add(ray);
      }

      compactStaticMeshesInGroup(archesStatic);
      group.add(archesStatic);

      // 2) Overhead Spinning Mid-Century Brass Sputnik Chandeliers + Lighting Truss Grid
      const lightingTruss = new THREE.Group();
      lightingTruss.name = 'Studio6A_OverheadLightingTruss';
      const trussBar = createChamferedBox({
        width: 11.4,
        height: 0.14,
        depth: 0.22,
        cornerRadius: 0.03,
        material: darkTrussMat,
        castShadow: false,
      });
      trussBar.position.set(0, 4.92, -3.55);
      lightingTruss.add(trussBar);
      for (const sx of [-3.9, -1.65, 1.65, 3.9] as const) {
        const can = createFilletedShaft({
          radius: 0.12,
          height: 0.34,
          anglageBevel: 0.008,
          radialSegments: 20,
          centered: true,
          material: darkTrussMat,
          castShadow: false,
        });
        can.position.set(sx, 4.68, -3.55);
        can.rotation.set(0.32, 0, sx < 0 ? -0.24 : 0.24);
        const bezel = createNotchedBezel({
          notchShape: 'HEX',
          outerRadius: 0.135,
          innerRadius: 0.095,
          thickness: 0.03,
          material: goldMat,
        });
        bezel.rotation.x = Math.PI * 0.5;
        bezel.position.set(0, -0.17, 0);
        can.add(bezel);
        const lens = createTurnedOrb({
          radius: 0.088,
          heightScale: 0.4,
          radialSegments: 16,
          material: sputnikGlobeMat,
          castShadow: false,
        });
        lens.position.set(0, -0.17, 0);
        can.add(lens);
        lightingTruss.add(can);
      }
      compactStaticMeshesInGroup(lightingTruss);
      group.add(lightingTruss);

      const sputnikChandeliers: Array<{ spinner: THREE.Group; speed: number }> = [];
      const chandelierSpecs: ReadonlyArray<{
        pos: [number, number, number];
        radius: number;
        arms: number;
        speed: number;
      }> = [
        { pos: [0, 4.48, -3.15], radius: 0.56, arms: 14, speed: 0.26 },
        { pos: [-2.55, 3.74, -3.85], radius: 0.48, arms: 12, speed: -0.32 },
        { pos: [2.55, 3.74, -3.85], radius: 0.48, arms: 12, speed: 0.32 },
      ];

      const goldenAngle = Math.PI * (3 - Math.sqrt(5));
      for (let c = 0; c < chandelierSpecs.length; c++) {
        const cs = chandelierSpecs[c];
        const mount = new THREE.Group();
        mount.name = `Studio6A_SputnikChandelier_${c}`;
        mount.position.set(...cs.pos);

        // Brass suspension downrod ascending into overhead lighting grid
        const downrod = createFilletedShaft({
          radius: 0.022,
          height: 3.6,
          anglageBevel: 0.004,
          radialSegments: 16,
          material: goldMat,
          castShadow: false,
        });
        downrod.position.y = 0.04;
        const canopyCollar = createFilletedShaft({
          radius: 0.068,
          height: 0.06,
          radialSegments: 20,
          material: goldMat,
          castShadow: false,
        });
        canopyCollar.position.y = 0.14;
        mount.add(downrod, canopyCollar);

        const spinner = new THREE.Group();
        const coreOrb = createTurnedOrb({
          radius: 0.105,
          radialSegments: 24,
          material: goldMat,
          castShadow: false,
        });
        const eqRing = createNotchedBezel({
          notchShape: 'SCALLOP',
          outerRadius: 0.155,
          innerRadius: 0.11,
          thickness: 0.036,
          material: aluminumMat,
        });
        const orbitRing = new THREE.Mesh(
          new THREE.TorusGeometry(cs.radius * 0.72, 0.013, 12, 40),
          goldMat,
        );
        orbitRing.rotation.set(0.42, 0, c === 1 ? 0.28 : -0.28);
        spinner.add(coreOrb, eqRing, orbitRing);

        const upVec = new THREE.Vector3(0, 1, 0);
        const dirVec = new THREE.Vector3();
        for (let a = 0; a < cs.arms; a++) {
          const yNorm = 1 - (a / Math.max(1, cs.arms - 1)) * 1.82; // Avoid straight-up collision with downrod
          const radial = Math.sqrt(Math.max(0.04, 1 - yNorm * yNorm));
          const theta = goldenAngle * a;
          dirVec.set(Math.cos(theta) * radial, yNorm * 0.85, Math.sin(theta) * radial).normalize();

          const armLen = cs.radius * (a % 2 === 0 ? 1.0 : 0.78);
          const armPivot = new THREE.Group();
          armPivot.quaternion.setFromUnitVectors(upVec, dirVec);

          const spoke = createFilletedShaft({
            radius: 0.011,
            topRadius: 0.006,
            height: armLen,
            anglageBevel: 0.002,
            radialSegments: 10,
            material: goldMat,
            castShadow: false,
          });
          const tipGlobe = createTurnedOrb({
            radius: 0.044,
            radialSegments: 16,
            material: sputnikGlobeMat,
            castShadow: false,
          });
          tipGlobe.position.y = armLen + 0.024;
          armPivot.add(spoke, tipGlobe);
          spinner.add(armPivot);

          const halo = createTungstenBulbHaloSprite({
            scale: 0.22,
            opacity: 0.56,
            colorHex: 0xffd56b,
          });
          halo.position.copy(dirVec).multiplyScalar(armLen + 0.035);
          spinner.add(halo);
        }

        compactStaticMeshesInGroup(spinner);
        mount.add(spinner);
        group.add(mount);
        sputnikChandeliers.push({ spinner, speed: cs.speed });
      }

      // 3) Twin Sleek Illuminated 1966 Contestant & Champion Podiums / Showpiece Side Pedestals (x = ±3.20m)
      const podiumSpecs: ReadonlyArray<{
        side: -1 | 1;
        x: number;
        z: number;
        panelMat: THREE.MeshPhysicalMaterial;
        buzzerMat: THREE.MeshStandardMaterial;
        name: string;
      }> = [
        {
          side: -1,
          x: -3.2,
          z: -2.95,
          panelMat: acMats[0], // Peacock Teal Player Challenger
          buzzerMat: playerBuzzerMat,
          name: 'Studio6A_PlayerContestantPodium',
        },
        {
          side: 1,
          x: 3.2,
          z: -2.95,
          panelMat: acMats[2], // Carnaby Cerise Champion Rival
          buzzerMat: rivalBuzzerMat,
          name: 'Studio6A_ChampionRivalPodium',
        },
      ];

      for (const ps of podiumSpecs) {
        const podium = new THREE.Group();
        podium.name = ps.name;
        podium.position.set(ps.x, 0, ps.z);
        podium.rotation.y = -ps.side * 0.38;

        podium.add(
          createContactShadowDisc({
            radiusX: 0.82,
            radiusZ: 0.62,
            opacity: 0.62,
            yOffset: 0.004,
            name: 'ContestantPodiumContactAO',
          }),
        );

        // Stepped Walnut & 24K Brass Showpiece Pedestal Base + Warm Footlight Rim
        const basePlinth = createChamferedBox({
          width: 0.98,
          height: 0.08,
          depth: 0.66,
          cornerRadius: 0.07,
          material: walnutMat,
        });
        basePlinth.position.y = 0.04;

        const baseFootGlow = createChamferedBox({
          width: 0.94,
          height: 0.022,
          depth: 0.62,
          cornerRadius: 0.06,
          material: amberTrimGlowMat,
          castShadow: false,
        });
        baseFootGlow.position.y = 0.086;

        const brassStep = createChamferedBox({
          width: 0.86,
          height: 0.052,
          depth: 0.56,
          cornerRadius: 0.06,
          material: goldMat,
        });
        brassStep.position.y = 0.118;

        // Sculpted Walnut Lectern Column + Fluted 24K Gold Corner Pilasters
        const bodyCore = createChamferedBox({
          width: 0.7,
          height: 0.86,
          depth: 0.42,
          cornerRadius: 0.05,
          material: walnutMat,
        });
        bodyCore.position.y = 0.57;

        for (const px of [-0.34, 0.34] as const) {
          const pilaster = createFilletedShaft({
            radius: 0.036,
            topRadius: 0.044,
            height: 0.88,
            anglageBevel: 0.006,
            radialSegments: 20,
            material: goldMat,
          });
          pilaster.position.set(px, 0.14, 0.19);
          podium.add(pilaster);
        }

        // Backlit Acrylite Front Tally Panel + 24K Gold Bezel + Geometric Starburst/Diamond Crest
        const frontGoldBezel = createChamferedBox({
          width: 0.6,
          height: 0.64,
          depth: 0.05,
          cornerRadius: 0.04,
          material: goldMat,
        });
        frontGoldBezel.position.set(0, 0.58, 0.21);

        const frontAcrylitePanel = createChamferedBox({
          width: 0.52,
          height: 0.56,
          depth: 0.045,
          cornerRadius: 0.03,
          material: ps.panelMat,
          castShadow: false,
        });
        frontAcrylitePanel.position.set(0, 0.58, 0.228);

        const crestEmblem = createNotchedBezel({
          notchShape: ps.side < 0 ? 'SCALLOP' : 'HEX',
          outerRadius: 0.14,
          innerRadius: 0.085,
          thickness: 0.028,
          material: goldMat,
        });
        crestEmblem.rotation.x = Math.PI * 0.5;
        crestEmblem.position.set(0, 0.58, 0.256);

        const crestCore = createTurnedOrb({
          radius: 0.056,
          heightScale: 0.55,
          radialSegments: 20,
          material: aluminumMat,
          castShadow: false,
        });
        crestCore.rotation.x = Math.PI * 0.5;
        crestCore.position.set(0, 0.58, 0.262);

        // Angled Modernist Lectern Top Desk + Illuminated Buzzer Dome + Gooseneck Ribbon Mic
        const deskGroup = new THREE.Group();
        deskGroup.position.set(0, 1.04, 0.02);
        deskGroup.rotation.x = 0.16;

        const deskSlab = createChamferedBox({
          width: 0.84,
          height: 0.065,
          depth: 0.52,
          cornerRadius: 0.05,
          material: walnutMat,
        });
        const deskBrassRim = createChamferedBox({
          width: 0.87,
          height: 0.028,
          depth: 0.55,
          cornerRadius: 0.05,
          material: goldMat,
        });
        deskBrassRim.position.y = -0.02;
        deskGroup.add(deskSlab, deskBrassRim);

        // Illuminated Brass & Jewel Buzzer Dome
        const buzzerBezel = createNotchedBezel({
          notchShape: 'SCALLOP',
          outerRadius: 0.085,
          innerRadius: 0.056,
          thickness: 0.035,
          material: goldMat,
        });
        buzzerBezel.position.set(-ps.side * 0.18, 0.048, 0.08);
        const buzzerDome = createTurnedOrb({
          radius: 0.058,
          heightScale: 0.72,
          hemiOnly: true,
          radialSegments: 22,
          material: ps.buzzerMat,
          castShadow: false,
        });
        buzzerDome.position.set(-ps.side * 0.18, 0.046, 0.08);
        const buzzerHalo = createTungstenBulbHaloSprite({
          scale: 0.24,
          opacity: 0.58,
          colorHex: ps.side < 0 ? 0x38ffd0 : 0xff6e48,
        });
        buzzerHalo.position.set(-ps.side * 0.18, 0.095, 0.08);
        deskGroup.add(buzzerBezel, buzzerDome, buzzerHalo);

        // 1966 Chrome Gooseneck Ribbon Microphone
        const micX = ps.side * 0.19;
        const micBase = createFilletedShaft({
          radius: 0.044,
          height: 0.04,
          radialSegments: 18,
          material: goldMat,
          castShadow: false,
        });
        micBase.position.set(micX, 0.032, 0.06);
        const micCurve = new THREE.CatmullRomCurve3([
          new THREE.Vector3(micX, 0.05, 0.06),
          new THREE.Vector3(micX * 0.92, 0.22, 0.02),
          new THREE.Vector3(micX * 0.72, 0.34, -0.08),
        ]);
        const micNeck = new THREE.Mesh(
          new THREE.TubeGeometry(micCurve, 14, 0.011, 10, false),
          aluminumMat,
        );
        const micHead = createTurnedOrb({
          radius: 0.036,
          heightScale: 1.48,
          radialSegments: 20,
          material: aluminumMat,
          castShadow: false,
        });
        micHead.position.set(micX * 0.72, 0.355, -0.095);
        micHead.rotation.x = -0.42;
        const micBand = createNotchedBezel({
          notchShape: 'VERNIER',
          outerRadius: 0.042,
          innerRadius: 0.032,
          thickness: 0.018,
          material: goldMat,
        });
        micBand.position.copy(micHead.position);
        micBand.rotation.copy(micHead.rotation);
        deskGroup.add(micBase, micNeck, micHead, micBand);

        // Showpiece Side Brass Pedestal Lamp Accent flanking outer edge
        const sidePedX = ps.side * 0.58;
        const sidePedBase = createFilletedShaft({
          radius: 0.11,
          height: 0.08,
          radialSegments: 22,
          material: goldMat,
        });
        sidePedBase.position.set(sidePedX, 0, -0.06);
        const sidePedShaft = createFilletedShaft({
          radius: 0.028,
          topRadius: 0.042,
          height: 0.68,
          anglageBevel: 0.006,
          radialSegments: 20,
          material: goldMat,
        });
        sidePedShaft.position.set(sidePedX, 0.08, -0.06);
        const sidePedOrb = createTurnedOrb({
          radius: 0.095,
          radialSegments: 20,
          material: sputnikGlobeMat,
          castShadow: false,
        });
        sidePedOrb.position.set(sidePedX, 0.84, -0.06);
        const sidePedHalo = createTungstenBulbHaloSprite({
          scale: 0.34,
          opacity: 0.56,
          colorHex: 0xffd56b,
        });
        sidePedHalo.position.set(sidePedX, 0.84, -0.04);

        podium.add(
          basePlinth,
          baseFootGlow,
          brassStep,
          bodyCore,
          frontGoldBezel,
          frontAcrylitePanel,
          crestEmblem,
          crestCore,
          deskGroup,
          sidePedBase,
          sidePedShaft,
          sidePedOrb,
          sidePedHalo,
        );
        compactStaticMeshesInGroup(podium);
        group.add(podium);
      }

      return {
        group,
        dimmableAcryliteMats,
        chasingBulbGroups,
        update: (_dt, elapsed) => {
          for (let i = 0; i < sputnikChandeliers.length; i++) {
            const ch = sputnikChandeliers[i];
            ch.spinner.rotation.y = elapsed * ch.speed;
          }
        },
      };
    }

    case 'STAGE_02_IBC_PRIMETIME_JUBILEE': {
      // CBS TELEVISION CITY JUBILEE: Giant Counter-Rotating 24K Starburst Rotunda + Stepped Cerise/Gold Chevrons!
      const rotunda = new THREE.Group();
      rotunda.position.set(0, 0, -6.18);

      for (const sx of [-1.55, 1.55]) {
        const shoe = createFloorShoe(0.55, 0.55, 0.1, goldMat, bluedMat);
        shoe.position.x = sx;
        const pylon = createFilletedShaft({
          radius: 0.11,
          topRadius: 0.14,
          height: 2.05,
          anglageBevel: 0.01,
          radialSegments: 36,
          material: aluminumMat,
        });
        pylon.position.set(sx, 0.1, 0);
        rotunda.add(shoe, pylon);
      }

      const outerHalo = new THREE.Group();
      outerHalo.position.set(0, 1.72, 0);
      const outerStar = createMidCenturyStarburst({
        radius: 1.72,
        rays: 16,
        depth: 0.08,
        primaryMat: goldMat,
        accentMat: acMats[1], // Carnaby Cerise
        bulbMat: bulbGlowMat,
      });
      const haloRing = createSmoothBeveledRing({
        innerRadius: 1.38,
        outerRadius: 1.54,
        thickness: 0.09,
        material: goldMat,
      });
      haloRing.rotation.x = Math.PI * 0.5;
      outerHalo.add(outerStar, haloRing);

      const innerHalo = new THREE.Group();
      innerHalo.position.set(0, 1.72, 0.12);
      const turqRing = createNotchedBezel({
        notchShape: 'SCALLOP',
        outerRadius: 0.96,
        innerRadius: 0.72,
        thickness: 0.09,
        material: acMats[2], // Electric Turquoise
      });
      turqRing.rotation.x = Math.PI * 0.5;
      const innerGear = createInvoluteGear({
        pitchRadius: 0.58,
        teeth: 20,
        thickness: 0.08,
        spokes: 6,
        material: goldMat,
      });
      innerHalo.add(turqRing, innerGear);
      compactStaticMeshesInGroup(outerHalo);
      compactStaticMeshesInGroup(innerHalo);
      rotunda.add(outerHalo, innerHalo);
      compactStaticMeshesInGroup(rotunda, new Set([outerHalo, innerHalo]));
      group.add(rotunda);

      // Stepped Hollywood-Squares / IBC Jubilee Wing Light Chevrons (totally distinct from Stage 1!)
      for (const side of [-1, 1] as const) {
        const wing = new THREE.Group();
        wing.position.set(side * 2.36, 0, -6.08);
        wing.rotation.y = -side * 0.28;
        wing.scale.setScalar(0.56);
        wing.add(createFloorShoe(2.4, 0.5, 0.1, goldMat, bluedMat));

        for (let step = 0; step < 3; step++) {
          const sx = (step - 1) * 0.74;
          const h = 2.75 - Math.abs(step - 1) * 0.42;
          const frame = createChamferedBox({
            width: 0.64,
            height: h,
            depth: 0.14,
            cornerRadius: 0.14,
            material: goldMat,
          });
          frame.position.set(sx, h * 0.5 + 0.1, 0);
          const panel = createChamferedBox({
            width: 0.52,
            height: h - 0.16,
            depth: 0.06,
            cornerRadius: 0.1,
            material: acMats[(step + (side > 0 ? 1 : 0)) % 3],
            castShadow: false,
          });
          panel.position.set(sx, h * 0.5 + 0.1, 0.07);
          wing.add(frame, panel);
        }
        addArchBulbs(wing, 1.32, 9, 0.14, 1.75, 0xffd166);
        compactStaticMeshesInGroup(wing);
        group.add(wing);
      }

      return {
        group,
        dimmableAcryliteMats,
        chasingBulbGroups,
        update: (_dt, elapsed) => {
          outerHalo.rotation.z = elapsed * 0.28;
          innerHalo.rotation.z = -elapsed * 0.52;
        },
      };
    }

    case 'STAGE_03_1926_VAUDEVILLE_PIT': {
      // 1966 BURBANK POP-ART CARNIVAL (*Laugh-In* / *Dating Game*):
      // Mondrian Pop-Art Joke-Wall Shutters + Flower-Power Starbursts — ZERO 1926 gears!
      const tvCreamMat = new THREE.MeshPhysicalMaterial({
        color: 0xf7eedb,
        roughness: 0.22,
        metalness: 0.04,
        clearcoat: 0.78,
        envMap,
      });
      const popHexes = [0xe63b7a, 0xf4a91f, 0x0096a6, 0xff6738, 0x1e56c5];
      const popMats = popHexes.map((hex) => createAcrylitePanelMaterial(hex, 0.88, envMap));
      dimmableAcryliteMats.push(...popMats);

      const center = new THREE.Group();
      center.position.set(0, 0, -6.75);
      center.add(createFloorShoe(4.1, 0.52, 0.1, goldMat, bluedMat));

      // Bold Sculpted Mondrian Pop-Art Cream Arch Surround (`z = -0.05`)
      const mondrianArch = createCurvedParabolicCove({
        spanWidth: 4.5,
        archHeight: 3.15,
        depth: 0.24,
        thickness: 0.22,
        material: tvCreamMat,
      });
      center.add(mondrianArch);
      addArchBulbs(center, 2.02, 13, 0.14, 1.18, 0xf4a91f);

      // 6 Animated Pop-Art Hinged Shutters (Laugh-In Joke Wall!) swinging open on rhythm
      const shutterPivots: THREE.Group[] = [];
      const shutterSpecs: ReadonlyArray<{ x: number; y: number; w: number; h: number; cIdx: number; dir: number }> = [
        { x: -1.18, y: 0.82, w: 0.74, h: 0.72, cIdx: 0, dir: 1 },
        { x: 0.0, y: 0.82, w: 0.82, h: 0.72, cIdx: 1, dir: -1 },
        { x: 1.18, y: 0.82, w: 0.74, h: 0.72, cIdx: 2, dir: -1 },
        { x: -1.04, y: 1.72, w: 0.72, h: 0.72, cIdx: 3, dir: 1 },
        { x: 0.0, y: 1.78, w: 0.84, h: 0.76, cIdx: 4, dir: 1 },
        { x: 1.04, y: 1.72, w: 0.72, h: 0.72, cIdx: 0, dir: -1 },
      ];

      for (let i = 0; i < shutterSpecs.length; i++) {
        const sp = shutterSpecs[i];
        const bezel = createChamferedBox({
          width: sp.w + 0.12,
          height: sp.h + 0.12,
          depth: 0.1,
          cornerRadius: 0.1,
          material: tvCreamMat,
        });
        bezel.position.set(sp.x, sp.y, -0.04);

        const innerStar = createMidCenturyStarburst({
          radius: Math.min(sp.w, sp.h) * 0.42,
          rays: 10,
          depth: 0.04,
          primaryMat: goldMat,
          accentMat: popMats[(sp.cIdx + 2) % popMats.length],
        });
        innerStar.position.set(sp.x, sp.y, 0.01);

        // Hinged Pop-Art shutter door mounted on side edge so it physically pops open!
        const hingeX = sp.x + (sp.dir > 0 ? -sp.w * 0.5 : sp.w * 0.5);
        const hinge = new THREE.Group();
        hinge.position.set(hingeX, sp.y, 0.06);
        const door = createChamferedBox({
          width: sp.w,
          height: sp.h,
          depth: 0.055,
          cornerRadius: 0.08,
          material: popMats[sp.cIdx],
          castShadow: false,
        });
        door.position.x = sp.dir > 0 ? sp.w * 0.5 : -sp.w * 0.5;
        hinge.add(door);
        center.add(bezel, innerStar, hinge);
        shutterPivots.push(hinge);
      }
      compactStaticMeshesInGroup(center, new Set(shutterPivots));
      group.add(center);

      // Flanking 1966 Carnaby Flower-Power Starburst Sculptures on Tulip Stems (Dating Game vibe!)
      const flowerHeads: THREE.Group[] = [];
      for (const side of [-1, 1] as const) {
        const wing = new THREE.Group();
        wing.position.set(side * 2.36, 0, -6.08);
        wing.rotation.y = -side * 0.28;
        wing.scale.setScalar(0.56);
        wing.add(createFloorShoe(2.1, 0.48, 0.1, goldMat, bluedMat));

        const positions: ReadonlyArray<[number, number, number, number]> = [
          [-0.65, 2.35, 0.72, 0],
          [0.08, 1.62, 0.58, 1],
          [0.68, 2.55, 0.66, 2],
        ];
        const wingSkip = new Set<THREE.Object3D>();
        for (const [fx, fy, fr, ci] of positions) {
          const stem = createFilletedShaft({
            radius: 0.042,
            height: fy - 0.1,
            radialSegments: 24,
            material: tvCreamMat,
          });
          stem.position.set(fx, 0.1, 0);
          const flower = createMidCenturyStarburst({
            radius: fr,
            rays: 12,
            depth: 0.07,
            primaryMat: popMats[(ci + (side > 0 ? 1 : 0)) % popMats.length],
            accentMat: popMats[(ci + 3) % popMats.length],
            bulbMat: bulbGlowMat,
          });
          flower.position.set(fx, fy, 0.08);
          compactStaticMeshesInGroup(flower);
          wingSkip.add(flower);
          wing.add(stem, flower);
          flowerHeads.push(flower);
        }
        compactStaticMeshesInGroup(wing, wingSkip);
        group.add(wing);
      }

      return {
        group,
        dimmableAcryliteMats,
        chasingBulbGroups,
        update: (_dt, elapsed) => {
          for (let i = 0; i < shutterPivots.length; i++) {
            const sp = shutterSpecs[i];
            const wave = Math.max(0, Math.sin(elapsed * 1.05 + i * 1.15));
            shutterPivots[i].rotation.y = -sp.dir * wave * 0.78;
          }
          for (let f = 0; f < flowerHeads.length; f++) {
            flowerHeads[f].rotation.z = elapsed * (f % 2 === 0 ? 0.32 : -0.28);
          }
        },
      };
    }

    case 'STAGE_04_1958_ISOLATION_VAULT': {
      // 1964 "$64,000" TEAK & TEAL GLASS ISOLATION BOOTH:
      // Sunlit American Teak Mullions + Peacock Teal Acoustic Glass Pods + Teak-Brass Relay Desk!
      const tealGlassMat = createBorosilicateGlassMaterial(0x00b4c8, 0.36, envMap);
      const tvCreamMat = new THREE.MeshPhysicalMaterial({
        color: 0xf7eedb,
        roughness: 0.24,
        metalness: 0.04,
        clearcoat: 0.72,
        envMap,
      });

      const center = new THREE.Group();
      center.position.set(0, 0, -6.62);
      center.add(
        createContactShadowDisc({
          radius: 1.18,
          opacity: 0.58,
          yOffset: 0.004,
          name: 'PendulumWellContactAO',
        }),
      );

      for (const bx of [-1.58, 1.58]) {
        const boothAO = createContactShadowDisc({
          radius: 1.04,
          opacity: 0.56,
          yOffset: 0.004,
          name: 'IsolationBoothContactAO',
        });
        boothAO.position.x = bx;
        center.add(boothAO);
        const floorPlinth = createFilletedShaft({
          radius: 0.72,
          height: 0.14,
          anglageBevel: 0.012,
          radialSegments: 40,
          material: walnutMat,
        });
        floorPlinth.position.set(bx, 0, 0);

        const brassTrimRing = createSmoothBeveledRing({
          innerRadius: 0.64,
          outerRadius: 0.75,
          thickness: 0.03,
          material: goldMat,
        });
        brassTrimRing.position.set(bx, 0.14, 0);

        const teakCanopy = createFilletedShaft({
          radius: 0.76,
          topRadius: 0.66,
          height: 0.22,
          anglageBevel: 0.012,
          radialSegments: 40,
          material: walnutMat,
        });
        teakCanopy.position.set(bx, 2.28, 0);

        const tealGlowRing = createFilletedShaft({
          radius: 0.68,
          height: 0.09,
          radialSegments: 40,
          material: acMats[0], // Peacock Teal Halo Canopy
          castShadow: false,
        });
        tealGlowRing.position.set(bx, 2.22, 0);

        // 4 Sunlit American Teak & Brass Mullions framing the curved teal acoustic glass!
        for (let p = 0; p < 4; p++) {
          const a = (p / 4) * Math.PI * 2 + Math.PI * 0.25;
          const post = createFilletedShaft({
            radius: 0.044,
            height: 2.14,
            anglageBevel: 0.008,
            radialSegments: 24,
            material: p % 2 === 0 ? walnutMat : goldMat,
          });
          post.position.set(bx + Math.cos(a) * 0.64, 0.14, Math.sin(a) * 0.64);
          center.add(post);
        }

        const curvedTealGlass = new THREE.Mesh(
          new THREE.CylinderGeometry(0.62, 0.62, 2.12, 40, 1, true),
          tealGlassMat,
        );
        curvedTealGlass.position.set(bx, 1.2, 0);

        const beacon = createTurnedOrb({
          radius: 0.125,
          material: acMats[1], // Harvest Gold ON-AIR Isolation Beacon
          castShadow: false,
        });
        beacon.position.set(bx, 2.58, 0);
        const beaconHalo = createTungstenBulbHaloSprite({
          scale: 0.44,
          opacity: 0.68,
          colorHex: 0xffd56b,
        });
        beaconHalo.position.set(bx, 2.6, 0.06);
        center.add(
          floorPlinth,
          brassTrimRing,
          teakCanopy,
          tealGlowRing,
          curvedTealGlass,
          beacon,
          beaconHalo,
        );
      }

      // Central Sunlit Teak & Warm Cream Broadcast Solenoid Console
      const rackShoe = createFloorShoe(0.98, 0.56, 0.1, goldMat, bluedMat);
      const rackBody = createChamferedBox({
        width: 0.84,
        height: 2.08,
        depth: 0.36,
        cornerRadius: 0.1,
        material: walnutMat,
      });
      rackBody.position.y = 1.12;
      const creamDialFace = createChamferedBox({
        width: 0.66,
        height: 1.78,
        depth: 0.04,
        cornerRadius: 0.07,
        material: tvCreamMat,
      });
      creamDialFace.position.set(0, 1.14, 0.17);
      center.add(rackShoe, rackBody, creamDialFace);

      const relayBars: THREE.Mesh[] = [];
      for (let r = 0; r < 6; r++) {
        const bar = createChamferedBox({
          width: 0.52,
          height: 0.072,
          depth: 0.08,
          cornerRadius: 0.025,
          material: r % 2 === 0 ? acMats[0] : goldMat,
        });
        bar.position.set(0, 0.48 + r * 0.27, 0.22);
        center.add(bar);
        relayBars.push(bar);
      }
      compactStaticMeshesInGroup(center, new Set(relayBars));
      group.add(center);

      // Sunlit Teak & Backlit Peacock Teal Mid-Century Acoustic Slat Wings
      for (const side of [-1, 1] as const) {
        const wing = new THREE.Group();
        wing.position.set(side * 2.36, 0, -6.08);
        wing.rotation.y = -side * 0.28;
        wing.scale.setScalar(0.56);
        wing.add(createFloorShoe(2.4, 0.46, 0.09, goldMat, bluedMat));
        const wingArch = createCurvedParabolicCove({
          spanWidth: 2.38,
          archHeight: 3.05,
          depth: 0.22,
          thickness: 0.18,
          material: walnutMat,
        });
        wing.add(wingArch);
        for (let f = -3; f <= 3; f++) {
          const fin = createFilletedShaft({
            radius: 0.048,
            height: 2.65 - Math.abs(f) * 0.16,
            radialSegments: 20,
            material: f % 2 === 0 ? walnutMat : goldMat,
          });
          fin.position.set(f * 0.3, 0.09, 0.02);
          wing.add(fin);
        }
        const tealColumn = createFilletedShaft({
          radius: 0.11,
          height: 2.42,
          radialSegments: 24,
          material: acMats[0],
          castShadow: false,
        });
        tealColumn.position.set(0, 0.12, 0.2);
        wing.add(tealColumn);
        compactStaticMeshesInGroup(wing);
        group.add(wing);
      }

      return {
        group,
        dimmableAcryliteMats,
        chasingBulbGroups,
        update: (_dt, elapsed) => {
          for (let i = 0; i < relayBars.length; i++) {
            const snap = Math.sin(elapsed * (5.2 + i * 1.1) + i * 1.6) > 0.2 ? 0.14 : -0.14;
            relayBars[i].rotation.z = snap;
          }
        },
      };
    }

    case 'STAGE_05_1984_LARSON_CRT_LAB': {
      // 1967 APOLLO-ERA MASTER COLOR CONTROL PAVILION:
      // Sweeping Warm TV Cream & Royal Cobalt Mission Consoles + RCA Color Strips + Spinning Telemetry Armillary (ZERO 1984 CRTs!)
      const tvCreamMat = new THREE.MeshPhysicalMaterial({
        color: 0xf7eedb,
        roughness: 0.2,
        metalness: 0.06,
        clearcoat: 0.85,
        envMap,
      });
      const cobaltEnamelMat = createGrandFeuEnamelMaterial(0x1e56c5, envMap);
      const rcaBarHexes = [0x0096a6, 0xf4a91f, 0xff6738, 0xe63b7a, 0x1e56c5];
      const rcaBarMats = rcaBarHexes.map((hex) => createAcrylitePanelMaterial(hex, 0.9, envMap));
      dimmableAcryliteMats.push(...rcaBarMats);

      const center = new THREE.Group();
      center.position.set(0, 0, -6.78);
      center.add(
        createContactShadowDisc({
          radiusX: 2.65,
          radiusZ: 0.95,
          opacity: 0.56,
          yOffset: 0.004,
          name: 'ApolloConsoleContactAO',
        }),
      );

      // Sweeping Curved 1967 Apollo Control Amphitheater Arch in Warm Cream & Royal Cobalt
      const apolloArchOuter = createCurvedParabolicCove({
        spanWidth: 4.8,
        archHeight: 3.15,
        depth: 0.28,
        thickness: 0.24,
        material: tvCreamMat,
      });
      const apolloArchCobalt = createCurvedParabolicCove({
        spanWidth: 4.25,
        archHeight: 2.82,
        depth: 0.16,
        thickness: 0.14,
        material: cobaltEnamelMat,
      });
      apolloArchCobalt.position.z = 0.06;
      center.add(apolloArchOuter, apolloArchCobalt);

      // Curved Lower Master Control Console Desk w/ Illuminated 1967 RCA Color-Bar Indicator Modules
      const consoleArcGroup = new THREE.Group();
      for (let i = 0; i < 5; i++) {
        const norm = (i - 2) / 2;
        const angle = norm * 0.44;
        const x = Math.sin(angle) * 2.15;
        const z = (1 - Math.cos(angle)) * 1.15;
        const pod = createChamferedBox({
          width: 0.82,
          height: 0.92,
          depth: 0.42,
          cornerRadius: 0.12,
          material: tvCreamMat,
        });
        pod.position.set(x, 0.48, z);
        pod.rotation.y = -angle;

        const colorStrip = createChamferedBox({
          width: 0.66,
          height: 0.36,
          depth: 0.05,
          cornerRadius: 0.07,
          material: rcaBarMats[i % rcaBarMats.length],
          castShadow: false,
        });
        colorStrip.position.set(0, 0.14, 0.21);
        pod.add(colorStrip);
        consoleArcGroup.add(pod);
      }
      center.add(consoleArcGroup);

      // Central 1967 Apollo Broadcast Satellite Telemetry Armillary (Triple Counter-Rotating Orbital Rings!)
      const armillaryPivot = new THREE.Group();
      armillaryPivot.position.set(0, 1.88, -0.02);
      const coreOrb = createTurnedOrb({
        radius: 0.32,
        material: rcaBarMats[0], // Glowing Peacock Teal Earth/Signal Core
        castShadow: false,
      });
      const orbitRing1 = new THREE.Mesh(new THREE.TorusGeometry(0.62, 0.032, 16, 48), goldMat);
      const orbitRing2 = new THREE.Mesh(new THREE.TorusGeometry(0.78, 0.028, 16, 48), rcaBarMats[2]);
      orbitRing2.rotation.x = Math.PI * 0.38;
      const orbitRing3 = new THREE.Mesh(new THREE.TorusGeometry(0.94, 0.026, 16, 48), tvCreamMat);
      orbitRing3.rotation.set(-0.42, 0.55, 0);
      armillaryPivot.add(coreOrb, orbitRing1, orbitRing2, orbitRing3);
      center.add(armillaryPivot);
      compactStaticMeshesInGroup(center, new Set([armillaryPivot]));
      group.add(center);

      // Flanking 1967 Apollo Cream-and-Cobalt Analog Broadcast Vectorscope Wings
      const vectorRings: THREE.Mesh[] = [];
      for (const side of [-1, 1] as const) {
        const wing = new THREE.Group();
        wing.position.set(side * 2.36, 0, -6.08);
        wing.rotation.y = -side * 0.28;
        wing.scale.setScalar(0.56);
        wing.add(createFloorShoe(2.42, 0.48, 0.09, goldMat, bluedMat));
        const arch = createCurvedParabolicCove({
          spanWidth: 2.35,
          archHeight: 3.0,
          depth: 0.24,
          thickness: 0.18,
          material: tvCreamMat,
        });
        const scopeBezel = createSmoothBeveledRing({
          innerRadius: 0.58,
          outerRadius: 0.74,
          thickness: 0.1,
          material: goldMat,
        });
        scopeBezel.rotation.x = Math.PI * 0.5;
        scopeBezel.position.set(0, 1.56, 0.08);
        const scopeGlass = createFilletedShaft({
          radius: 0.58,
          height: 0.04,
          radialSegments: 32,
          centered: true,
          material: side < 0 ? rcaBarMats[0] : rcaBarMats[1],
          castShadow: false,
        });
        scopeGlass.rotation.x = Math.PI * 0.5;
        scopeGlass.position.set(0, 1.56, 0.06);
        const sweepRing = new THREE.Mesh(new THREE.TorusGeometry(0.42, 0.026, 12, 32), rcaBarMats[2]);
        sweepRing.position.set(0, 1.56, 0.14);
        vectorRings.push(sweepRing);
        wing.add(arch, scopeBezel, scopeGlass, sweepRing);
        compactStaticMeshesInGroup(wing, new Set([sweepRing]));
        group.add(wing);
      }

      return {
        group,
        dimmableAcryliteMats,
        chasingBulbGroups,
        update: (_dt, elapsed) => {
          orbitRing1.rotation.y = elapsed * 0.65;
          orbitRing2.rotation.z = -elapsed * 0.48;
          orbitRing3.rotation.y = -elapsed * 0.35;
          orbitRing3.rotation.x = -0.42 + Math.sin(elapsed * 0.5) * 0.2;
          for (let r = 0; r < vectorRings.length; r++) {
            vectorRings[r].rotation.z = elapsed * (r === 0 ? 0.75 : -0.75);
          }
        },
      };
    }

    case 'STAGE_06_ATLANTIC_CITY_PIER': {
      // 1965 ATLANTIC CITY STEEL PIER: Gilded Wurlitzer Organ Pipe Fan + Sunburst Boardwalk Carnival Arches!
      const center = new THREE.Group();
      center.position.set(0, 0, -6.5);
      center.add(
        createContactShadowDisc({
          radiusX: 2.38,
          radiusZ: 0.78,
          opacity: 0.58,
          yOffset: 0.004,
          name: 'SteelPierBandstandContactAO',
        }),
      );

      const bandstand = createChamferedBox({
        width: 4.05,
        height: 0.72,
        depth: 0.88,
        cornerRadius: 0.2,
        bevelThickness: 0.02,
        bevelSize: 0.02,
        bevelSegments: 3,
        material: walnutMat,
      });
      bandstand.position.y = 0.36;
      const brassBelt = createChamferedBox({
        width: 4.12,
        height: 0.09,
        depth: 0.92,
        cornerRadius: 0.2,
        material: goldMat,
      });
      brassBelt.position.y = 0.74;
      const inlayStrip = createChamferedBox({
        width: 3.65,
        height: 0.16,
        depth: 0.05,
        cornerRadius: 0.06,
        material: acMats[0],
        castShadow: false,
      });
      inlayStrip.position.set(0, 0.36, 0.45);
      center.add(bandstand, brassBelt, inlayStrip);

      const pipes: THREE.Mesh[] = [];
      for (let i = 0; i < 15; i++) {
        const norm = Math.abs(i - 7) / 7;
        const px = (i - 7) * 0.25;
        const pipeH = 2.38 - norm * 1.05;
        const pipeR = 0.088 - norm * 0.03;
        const pipe = createFilletedShaft({
          radius: pipeR,
          height: pipeH,
          baseCollarFlare: 0.018,
          neckCollarFlare: 0.024,
          anglageBevel: 0.008,
          radialSegments: 28,
          material: i % 3 === 0 ? aluminumMat : goldMat,
        });
        pipe.position.set(px, 0.78, (1 - norm) * 0.08);
        center.add(pipe);
        pipes.push(pipe);
      }

      const pierArch = createCurvedParabolicCove({
        spanWidth: 4.5,
        archHeight: 3.2,
        depth: 0.24,
        thickness: 0.18,
        material: acMats[1], // Sunset Tangerine
      });
      pierArch.position.set(0, 0.06, -0.35);
      center.add(pierArch);
      addArchBulbs(center, 2.05, 13, -0.18, 1.25, 0xffd166);

      // Luminous 3D Atlantic Ocean Wave Crest Coves & Boardwalk Pier Railing spanning the upstage horizon!
      const oceanWaveMat = createAcrylitePanelMaterial(0x00c6e0, 0.96, envMap);
      dimmableAcryliteMats.push(oceanWaveMat);
      for (let wRow = 0; wRow < 2; wRow++) {
        const waveBar = createChamferedBox({
          width: 11.4,
          height: 0.24,
          depth: 0.1,
          cornerRadius: 0.09,
          material: wRow === 0 ? oceanWaveMat : acMats[2],
          castShadow: false,
        });
        waveBar.position.set(0, 0.22 + wRow * 0.34, -1.35 - wRow * 0.5);
        center.add(waveBar);
      }
      for (let bp = -5; bp <= 5; bp++) {
        if (Math.abs(bp) <= 1) continue;
        const bollard = createFilletedShaft({
          radius: 0.065,
          height: 1.05,
          anglageBevel: 0.008,
          radialSegments: 16,
          material: bp % 2 === 0 ? walnutMat : goldMat,
        });
        bollard.position.set(bp * 0.96, 0, -1.05);
        center.add(bollard);
      }
      compactStaticMeshesInGroup(center, new Set(pipes));
      group.add(center);

      // Boardwalk Carnival Ferris-Starburst Wing Arches
      const ferrisStars: THREE.Group[] = [];
      for (const side of [-1, 1] as const) {
        const wing = new THREE.Group();
        wing.position.set(side * 2.36, 0, -6.08);
        wing.rotation.y = -side * 0.28;
        wing.scale.setScalar(0.56);
        wing.add(createFloorShoe(2.45, 0.48, 0.09, goldMat, bluedMat));
        const carnivalArch = createCurvedParabolicCove({
          spanWidth: 2.4,
          archHeight: 3.05,
          depth: 0.22,
          thickness: 0.18,
          material: goldMat,
        });
        const oceanWavePanel = createChamferedArch({
          innerRadius: 0.1,
          outerRadius: 1.05,
          depth: 0.06,
          material: acMats[0],
        });
        oceanWavePanel.position.set(0, 0.95, -0.04);
        const ferrisStar = createMidCenturyStarburst({
          radius: 0.86,
          rays: 12,
          primaryMat: goldMat,
          accentMat: acMats[2],
          bulbMat: bulbGlowMat,
        });
        ferrisStar.position.set(0, 1.85, 0.14);
        compactStaticMeshesInGroup(ferrisStar);
        ferrisStars.push(ferrisStar);
        wing.add(carnivalArch, oceanWavePanel, ferrisStar);
        compactStaticMeshesInGroup(wing, new Set([ferrisStar]));
        group.add(wing);
      }

      return {
        group,
        dimmableAcryliteMats,
        chasingBulbGroups,
        update: (_dt, elapsed) => {
          for (let i = 0; i < pipes.length; i++) {
            pipes[i].scale.y = 1 + Math.sin(elapsed * 3.2 + i * 0.55) * 0.018;
          }
          for (let s = 0; s < ferrisStars.length; s++) {
            ferrisStars[s].rotation.z = elapsed * (s === 0 ? 0.32 : -0.32);
          }
        },
      };
    }

    case 'STAGE_07_1969_MONTE_CARLO_CASINO': {
      // 1969 MONTE CARLO ROYALE: Soaring Ken Adam Ivory-Marble & 24K Gold Parabolic Rotunda + Spinning Baccarat Chandelier!
      const ivoryMarbleMat = new THREE.MeshPhysicalMaterial({
        color: 0xf6eedd,
        roughness: 0.2,
        metalness: 0.06,
        clearcoat: 0.88,
        envMap,
      });

      const center = new THREE.Group();
      center.position.set(0, 0, -6.65);
      for (const ax of [-2.02, 2.02]) {
        const legAO = createContactShadowDisc({ radius: 0.62, opacity: 0.54, yOffset: 0.004 });
        legAO.position.x = ax;
        center.add(legAO);
      }

      const archPortal = createCurvedParabolicCove({
        spanWidth: 4.35,
        archHeight: 3.15,
        depth: 0.34,
        thickness: 0.28,
        material: ivoryMarbleMat,
      });
      const innerEmerald = createCurvedParabolicCove({
        spanWidth: 3.72,
        archHeight: 2.8,
        depth: 0.14,
        thickness: 0.12,
        material: acMats[0],
      });
      innerEmerald.position.z = 0.04;
      center.add(archPortal, innerEmerald);

      const luminaire = new THREE.Group();
      luminaire.position.set(0, 1.84, 0.02);
      const octRing = createNotchedBezel({
        notchShape: 'VERNIER',
        outerRadius: 0.88,
        innerRadius: 0.6,
        thickness: 0.2,
        material: goldMat,
      });
      const crystalStar = createMidCenturyStarburst({
        radius: 0.94,
        rays: 12,
        primaryMat: goldMat,
        accentMat: glassMat,
        bulbMat: bulbGlowMat,
      });
      crystalStar.rotation.x = Math.PI * 0.5;
      const crystalCore = createTurnedOrb({
        radius: 0.45,
        heightScale: 0.54,
        material: glassMat,
      });
      luminaire.add(octRing, crystalStar, crystalCore);
      compactStaticMeshesInGroup(luminaire);
      center.add(luminaire);

      for (const [tx, tz] of [
        [-1.18, -0.2],
        [1.18, -0.2],
        [-0.95, 0.55],
        [0.95, 0.55],
      ] as const) {
        const floorLug = createFloorShoe(0.24, 0.24, 0.07, goldMat, bluedMat);
        floorLug.position.set(tx, 0, tz);
        const curve = new THREE.CatmullRomCurve3([
          new THREE.Vector3(tx, 0.07, tz),
          new THREE.Vector3(tx * 0.72, 1.82, 0.22 + (tz - 0.15) * 0.4),
        ]);
        const cable = new THREE.Mesh(new THREE.TubeGeometry(curve, 12, 0.016, 8, false), goldMat);
        center.add(floorLug, cable);
      }
      compactStaticMeshesInGroup(center, new Set([luminaire]));
      group.add(center);

      // Sweeping Ken Adam Cantilevered Ivory-Gold Wing Ribs + Riviera Emerald Alcoves
      for (const side of [-1, 1] as const) {
        const wing = new THREE.Group();
        wing.position.set(side * 2.36, 0, -6.08);
        wing.rotation.y = -side * 0.28;
        wing.scale.setScalar(0.56);
        wing.add(
          createContactShadowDisc({
            radiusX: 1.28,
            radiusZ: 0.56,
            opacity: 0.56,
            yOffset: 0.004,
            name: 'MonteCarloWingContactAO',
          }),
        );
        for (let r = 0; r < 3; r++) {
          const rib = createMidCenturyBoomerangPylon({
            height: 3.15 - r * 0.22,
            sweepX: -side * (0.72 + r * 0.12),
            thickness: 0.22,
            depth: 0.24,
            material: r === 1 ? goldMat : ivoryMarbleMat,
          });
          rib.position.set((r - 1) * 0.72, 0, -r * 0.12);
          wing.add(rib);
        }
        const alcove = createChamferedArch({
          innerRadius: 0.12,
          outerRadius: 0.88,
          depth: 0.08,
          material: acMats[0],
        });
        alcove.position.set(0, 1.25, -0.18);
        wing.add(alcove);
        compactStaticMeshesInGroup(wing);
        group.add(wing);
      }

      return {
        group,
        dimmableAcryliteMats,
        chasingBulbGroups,
        update: (_dt, elapsed) => {
          luminaire.rotation.y = elapsed * 0.38;
        },
      };
    }

    case 'STAGE_08_WORLDS_FAIR_GEODESIC': {
      // 1965 WORLD'S FAIR PAVILION OF TOMORROW: Alabaster Unisphere Arches + Googie Boomerang Pylons + Orbiting Beacon Dish!
      const alabasterMat = new THREE.MeshPhysicalMaterial({
        color: 0xf6f9fe,
        roughness: 0.18,
        metalness: 0.08,
        clearcoat: 0.88,
        envMap,
      });

      const center = new THREE.Group();
      center.position.set(0, 0, -7.35);
      for (const ax of [-2.35, 2.35]) {
        const archAO = createContactShadowDisc({ radius: 0.68, opacity: 0.54, yOffset: 0.004 });
        archAO.position.set(ax, 0.004, -0.42);
        center.add(archAO);
      }

      for (let i = -2; i <= 2; i++) {
        const arch = createChamferedArch({
          innerRadius: 2.35,
          outerRadius: 2.55,
          depth: 0.15,
          material: i % 2 === 0 ? goldMat : alabasterMat,
        });
        arch.position.set(0, 0.04, -0.42);
        arch.rotation.y = i * 0.28;
        center.add(arch);
      }

      const yokeShoe = createFloorShoe(1.55, 1.25, 0.12, aluminumMat, goldMat);
      center.add(yokeShoe);
      const azimuthYoke = new THREE.Group();
      azimuthYoke.position.y = 0.12;
      center.add(azimuthYoke);

      for (const yx of [-0.58, 0.58]) {
        const arm = createFilletedShaft({
          radius: 0.085,
          topRadius: 0.065,
          height: 1.56,
          anglageBevel: 0.01,
          radialSegments: 28,
          material: goldMat,
        });
        arm.position.set(yx, 0, 0);
        azimuthYoke.add(arm);
      }

      const dishPts: THREE.Vector2[] = [];
      for (let k = 0; k <= 16; k++) {
        const r = (k / 16) * 1.32;
        dishPts.push(new THREE.Vector2(r, r * r * 0.26));
      }
      const dishGeom = new THREE.LatheGeometry(dishPts, 48);
      dishGeom.rotateX(Math.PI * 0.5);
      dishGeom.computeVertexNormals();
      const dishMat = new THREE.MeshPhysicalMaterial({
        color: 0xffd166,
        metalness: 0.92,
        roughness: 0.18,
        clearcoat: 0.45,
        side: THREE.DoubleSide,
        envMap,
      });

      const dishPivot = new THREE.Group();
      dishPivot.position.y = 1.58;
      const dishMesh = new THREE.Mesh(dishGeom, dishMat);
      const orbitA = new THREE.Mesh(new THREE.TorusGeometry(1.44, 0.032, 16, 48), acMats[0]);
      const orbitB = new THREE.Mesh(new THREE.TorusGeometry(1.56, 0.026, 14, 48), acMats[1]);
      orbitB.rotation.set(0.42, 0.34, 0);
      const orbitC = new THREE.Mesh(new THREE.TorusGeometry(1.56, 0.026, 14, 48), acMats[2]);
      orbitC.rotation.set(-0.42, -0.34, 0);

      const feedHorn = createFilletedShaft({
        radius: 0.055,
        height: 0.7,
        anglageBevel: 0.008,
        radialSegments: 28,
        material: aluminumMat,
      });
      feedHorn.rotation.x = Math.PI * 0.5;
      feedHorn.position.z = 0.36;
      const feedTip = createTurnedOrb({ radius: 0.095, material: acMats[0], castShadow: false });
      feedTip.position.z = 0.72;
      dishPivot.add(dishMesh, orbitA, orbitB, orbitC, feedHorn, feedTip);
      compactStaticMeshesInGroup(dishPivot, new Set([orbitA, orbitB, orbitC]));
      azimuthYoke.add(dishPivot);
      compactStaticMeshesInGroup(azimuthYoke, new Set([dishPivot]));
      compactStaticMeshesInGroup(center, new Set([azimuthYoke]));
      group.add(center);

      // Iconic 1965 Flushing Meadows Googie Boomerang Wing Pylons + Satellite Spheres
      for (const side of [-1, 1] as const) {
        const wing = new THREE.Group();
        wing.position.set(side * 2.36, 0, -6.08);
        wing.rotation.y = -side * 0.28;
        wing.scale.setScalar(0.56);
        wing.add(
          createContactShadowDisc({
            radiusX: 0.92,
            radiusZ: 0.54,
            opacity: 0.56,
            yOffset: 0.004,
            name: 'GoogieBoomerangWingAO',
          }),
        );
        const boomA = createMidCenturyBoomerangPylon({
          height: 3.35,
          sweepX: side * 0.95,
          thickness: 0.26,
          depth: 0.2,
          material: alabasterMat,
        });
        const boomB = createMidCenturyBoomerangPylon({
          height: 2.65,
          sweepX: -side * 0.65,
          thickness: 0.18,
          depth: 0.16,
          material: goldMat,
        });
        boomB.position.set(-side * 0.55, 0, 0.12);
        const satOrb = createTurnedOrb({
          radius: 0.24,
          material: acMats[side > 0 ? 0 : 1],
          castShadow: false,
        });
        satOrb.position.set(side * 0.26, 3.45, 0);
        const satRing = new THREE.Mesh(new THREE.TorusGeometry(0.42, 0.022, 12, 32), goldMat);
        satRing.position.copy(satOrb.position);
        satRing.rotation.set(1.15, side * 0.35, 0);
        const satHalo = createTungstenBulbHaloSprite({
          scale: 0.58,
          opacity: 0.56,
          colorHex: side > 0 ? 0x4cd8ff : 0xffd56b,
        });
        satHalo.position.set(side * 0.26, 3.45, 0.08);
        wing.add(boomA, boomB, satOrb, satRing, satHalo);
        compactStaticMeshesInGroup(wing);
        group.add(wing);
      }

      return {
        group,
        dimmableAcryliteMats,
        chasingBulbGroups,
        update: (_dt, elapsed) => {
          azimuthYoke.rotation.y = Math.sin(elapsed * 0.45) * 0.34;
          dishPivot.rotation.x = -0.16 + Math.cos(elapsed * 0.62) * 0.1;
          orbitA.rotation.z = elapsed * 0.45;
          orbitB.rotation.z = -elapsed * 0.55;
          orbitC.rotation.z = elapsed * 0.5;
        },
      };
    }

    case 'STAGE_09_CHANNEL_83_UHF_BARGE': {
      // 1967 OFFSHORE PIRATE RADIO SHIP (M/V CASSANDRA): Curved Bridge Bulkhead, 5 Ocean Portholes, Glowing 50kW Klystrons & Lattice Radio Masts!
      const center = new THREE.Group();
      center.position.set(0, 0, -6.42);
      for (const hx of [-2.18, 2.18]) {
        const hullAO = createContactShadowDisc({ radius: 0.64, opacity: 0.56, yOffset: 0.004 });
        hullAO.position.set(hx, 0.004, -0.4);
        center.add(hullAO);
      }

      const bulkhead = createCurvedParabolicCove({
        spanWidth: 4.7,
        archHeight: 2.85,
        depth: 0.28,
        thickness: 0.34,
        material: aluminumMat,
      });
      bulkhead.position.set(0, 0.04, -0.4);
      center.add(bulkhead);

      const waveBars: THREE.Mesh[] = [];
      for (let p = 0; p < 5; p++) {
        const px = (p - 2) * 0.82;
        const py = 1.72 + (1 - Math.abs(p - 2) * 0.22) * 0.26;
        const bezel = createNotchedBezel({
          notchShape: 'HEX',
          outerRadius: 0.26,
          innerRadius: 0.18,
          thickness: 0.08,
          material: goldMat,
        });
        bezel.rotation.x = Math.PI * 0.5;
        bezel.position.set(px, py, -0.24);
        const seaDisc = createFilletedShaft({
          radius: 0.18,
          height: 0.04,
          radialSegments: 24,
          centered: true,
          material: acMats[0], // Electric Turquoise Sea Glow
          castShadow: false,
        });
        seaDisc.rotation.x = Math.PI * 0.5;
        seaDisc.position.set(px, py, -0.25);
        center.add(bezel, seaDisc);
        waveBars.push(seaDisc);
      }

      for (const kx of [-1.32, 1.32]) {
        const shoe = createFloorShoe(0.64, 0.64, 0.12, goldMat, bluedMat);
        shoe.position.set(kx, 0, 0.18);
        const cavity = createFilletedShaft({
          radius: 0.21,
          height: 0.72,
          anglageBevel: 0.012,
          radialSegments: 32,
          material: goldMat,
        });
        cavity.position.set(kx, 0.12, 0.18);
        const tubeCore = createFilletedShaft({
          radius: 0.13,
          height: 1.02,
          anglageBevel: 0.008,
          radialSegments: 28,
          material: acMats[1], // Glowing Atomic Tangerine Klystron
        });
        tubeCore.position.set(kx, 0.84, 0.18);
        const glassJacket = createFilletedShaft({
          radius: 0.18,
          height: 1.12,
          anglageBevel: 0.01,
          radialSegments: 28,
          material: glassMat,
          castShadow: false,
        });
        glassJacket.position.set(kx, 0.82, 0.18);
        center.add(shoe, cavity, tubeCore, glassJacket);
      }

      const clinoDial = createNotchedBezel({
        notchShape: 'VERNIER',
        outerRadius: 0.45,
        innerRadius: 0.34,
        thickness: 0.08,
        material: goldMat,
      });
      clinoDial.rotation.x = Math.PI * 0.5;
      clinoDial.position.set(0, 1.02, 0.16);
      const clinoNeedle = createChamferedBox({
        width: 0.055,
        height: 0.6,
        depth: 0.05,
        cornerRadius: 0.02,
        material: acMats[0],
      });
      clinoNeedle.position.set(0, 1.02, 0.21);
      center.add(clinoDial, clinoNeedle);
      compactStaticMeshesInGroup(center, new Set([clinoNeedle, ...waveBars]));
      group.add(center);

      // Slanted Offshore Radio Broadcast Lattice Masts + Strobing Beacons on Wings
      const beaconMats: THREE.MeshStandardMaterial[] = [];
      for (const side of [-1, 1] as const) {
        const wing = new THREE.Group();
        wing.position.set(side * 2.36, 0, -6.08);
        wing.scale.setScalar(0.56);
        wing.add(createFloorShoe(0.85, 0.85, 0.12, goldMat, bluedMat));
        const mast = createFilletedShaft({
          radius: 0.12,
          topRadius: 0.04,
          height: 3.35,
          anglageBevel: 0.008,
          radialSegments: 24,
          material: aluminumMat,
        });
        mast.position.y = 0.12;
        mast.rotation.z = -side * 0.14;
        wing.add(mast);

        for (let r = 0; r < 3; r++) {
          const coil = new THREE.Mesh(
            new THREE.TorusGeometry(0.46 - r * 0.1, 0.028, 12, 32),
            r % 2 === 0 ? acMats[0] : goldMat,
          );
          coil.rotation.x = Math.PI * 0.5;
          coil.position.set(side * (0.14 + r * 0.1), 1.15 + r * 0.72, 0);
          wing.add(coil);
        }

        const strobeMat = new THREE.MeshStandardMaterial({
          color: 0xff6738,
          emissive: 0xff521b,
          emissiveIntensity: 1.5,
          roughness: 0.12,
        });
        const strobe = createTurnedOrb({ radius: 0.15, material: strobeMat, castShadow: false });
        strobe.position.set(side * 0.46, 3.45, 0);
        const strobeHalo = createTungstenBulbHaloSprite({
          scale: 0.56,
          opacity: 0.72,
          colorHex: 0xff8d4c,
        });
        strobeHalo.position.set(side * 0.46, 3.46, 0.06);
        (strobeMat.userData as Record<string, unknown>).haloSprite = strobeHalo;
        wing.add(strobe, strobeHalo);
        beaconMats.push(strobeMat);
        compactStaticMeshesInGroup(wing);
        group.add(wing);
      }

      return {
        group,
        dimmableAcryliteMats,
        chasingBulbGroups,
        update: (_dt, elapsed) => {
          const swell = Math.sin(elapsed * 1.45) * 0.25;
          clinoNeedle.rotation.z = swell;
          for (let i = 0; i < waveBars.length; i++) {
            waveBars[i].rotation.z = swell * 0.8;
          }
          for (let b = 0; b < beaconMats.length; b++) {
            const pulse = Math.pow(0.5 + 0.5 * Math.sin(elapsed * 3.8 + b * Math.PI), 2);
            beaconMats[b].emissiveIntensity = 0.45 + pulse * 1.85;
            const halo = (beaconMats[b].userData as { haloSprite?: THREE.Sprite }).haloSprite;
            if (halo) halo.material.opacity = 0.22 + pulse * 0.68;
          }
        },
      };
    }

    case 'STAGE_10_SOVEREIGN_SANCTUM': {
      // 1966 NETWORK EXECUTIVE PENTHOUSE (38TH FLOOR 30 ROCK): Manhattan Skyline Lancet Bays + 24K Escapement + Mercury Pendulum!
      const mercuryMat = new THREE.MeshPhysicalMaterial({
        color: 0xf2f7ff,
        metalness: 0.98,
        roughness: 0.06,
        clearcoat: 1.0,
        envMap,
        envMapIntensity: 2.0,
      });

      const center = new THREE.Group();
      center.position.set(0, 0, -6.18);
      center.add(
        createContactShadowDisc({
          radius: 1.18,
          opacity: 0.58,
          yOffset: 0.004,
          name: 'PendulumWellContactAO',
        }),
      );

      const wellCurb = createSmoothBeveledRing({
        innerRadius: 0.68,
        outerRadius: 0.98,
        thickness: 0.14,
        material: goldMat,
      });
      wellCurb.position.y = 0.07;
      center.add(wellCurb);

      for (const bx of [-1.62, 1.62]) {
        const shoe = createFloorShoe(0.62, 0.62, 0.12, goldMat, bluedMat);
        shoe.position.set(bx, 0, 0);
        const flutedPillar = createFilletedShaft({
          radius: 0.18,
          topRadius: 0.14,
          height: 2.75,
          anglageBevel: 0.012,
          radialSegments: 36,
          material: goldMat,
        });
        flutedPillar.position.set(bx, 0.12, 0);
        const lancetGlow = createFilletedShaft({
          radius: 0.085,
          height: 2.35,
          anglageBevel: 0.008,
          radialSegments: 24,
          material: bx < 0 ? acMats[0] : acMats[1],
          castShadow: false,
        });
        lancetGlow.position.set(bx * 0.78, 0.25, -0.22);
        center.add(shoe, flutedPillar, lancetGlow);
      }

      const grahamArch = createChamferedArch({
        innerRadius: 1.28,
        outerRadius: 1.62,
        depth: 0.3,
        material: goldMat,
      });
      grahamArch.position.y = 1.68;
      center.add(grahamArch);

      const escapeWheel = createInvoluteGear({
        pitchRadius: 0.62,
        teeth: 30,
        thickness: 0.09,
        spokes: 6,
        material: goldMat,
      });
      escapeWheel.position.set(0, 1.68, 0.14);
      center.add(escapeWheel);

      const pendulumGroup = new THREE.Group();
      pendulumGroup.position.set(0, 1.94, 0.24);
      const rod = createFilletedShaft({
        radius: 0.032,
        height: 1.62,
        anglageBevel: 0.006,
        radialSegments: 28,
        material: aluminumMat,
      });
      rod.position.y = -1.62;
      const mercuryBob = createFilletedShaft({
        radius: 0.23,
        height: 0.44,
        anglageBevel: 0.012,
        radialSegments: 36,
        material: mercuryMat,
      });
      mercuryBob.position.y = -1.76;
      pendulumGroup.add(rod, mercuryBob);
      center.add(pendulumGroup);

      // Soaring 38th-Floor Manhattan Penthouse Mullion Panorama Windows + Imperial Velvet Proscenium Drapes!
      const penthouseVelvetMat = new THREE.MeshStandardMaterial({
        color: 0x7c0d2b,
        roughness: 0.65,
        metalness: 0.08,
        envMap,
      });
      const skylineGlassMat = createAcrylitePanelMaterial(0x1e56c5, 0.62, envMap);
      dimmableAcryliteMats.push(skylineGlassMat);
      for (const wx of [-4.2, -2.65, 2.65, 4.2]) {
        const windowPane = createChamferedBox({
          width: 1.18,
          height: 3.45,
          depth: 0.05,
          cornerRadius: 0.14,
          material: skylineGlassMat,
          castShadow: false,
        });
        windowPane.position.set(wx, 1.78, -2.55);
        const goldFrame = createChamferedBox({
          width: 1.28,
          height: 3.55,
          depth: 0.08,
          cornerRadius: 0.16,
          material: goldMat,
        });
        goldFrame.position.set(wx, 1.78, -2.6);
        const transom = createChamferedBox({
          width: 1.24,
          height: 0.055,
          depth: 0.1,
          material: goldMat,
        });
        transom.position.set(wx, 2.35, -2.54);
        center.add(goldFrame, windowPane, transom);
      }
      // Imperial Crimson Velvet Valance Swags & Gold Bullion Trim flanking Penthouse Proscenium
      for (const vx of [-3.42, 3.42]) {
        const drapeColumn = createFilletedShaft({
          radius: 0.24,
          topRadius: 0.28,
          height: 3.55,
          anglageBevel: 0.012,
          radialSegments: 20,
          material: penthouseVelvetMat,
        });
        drapeColumn.position.set(vx, 0.05, -2.35);
        center.add(drapeColumn);
      }

      compactStaticMeshesInGroup(center, new Set([pendulumGroup, escapeWheel]));
      group.add(center);

      // Towering Art-Deco Champagne-Gold & Midnight-Sapphire Manhattan Penthouse Window Bay Wings
      for (const side of [-1, 1] as const) {
        const wing = new THREE.Group();
        wing.position.set(side * 2.36, 0, -6.08);
        wing.rotation.y = -side * 0.28;
        wing.scale.setScalar(0.56);
        wing.add(
          createContactShadowDisc({
            radiusX: 1.42,
            radiusZ: 0.48,
            opacity: 0.56,
            yOffset: 0.004,
            name: 'PenthouseDecoWingAO',
          }),
        );
        const decoArch = createCurvedParabolicCove({
          spanWidth: 2.5,
          archHeight: 3.35,
          depth: 0.26,
          thickness: 0.2,
          material: goldMat,
        });
        wing.add(decoArch);
        for (let l = -1; l <= 1; l++) {
          const lh = l === 0 ? 2.55 : 2.05;
          const bay = createChamferedBox({
            width: 0.52,
            height: lh,
            depth: 0.05,
            cornerRadius: 0.16,
            material: acMats[(l + 2) % 3],
            castShadow: false,
          });
          bay.position.set(l * 0.64, lh * 0.5 + 0.14, -0.02);
          const mullion = createFilletedShaft({
            radius: 0.032,
            height: lh + 0.1,
            radialSegments: 20,
            material: goldMat,
          });
          mullion.position.set(l * 0.64, 0.12, 0.04);
          wing.add(bay, mullion);
        }
        compactStaticMeshesInGroup(wing);
        group.add(wing);
      }

      return {
        group,
        dimmableAcryliteMats,
        chasingBulbGroups,
        update: (_dt, elapsed) => {
          const swing = Math.sin(elapsed * Math.PI * 0.9) * 0.26;
          pendulumGroup.rotation.z = swing;
          const beatSteps = Math.floor(elapsed * 1.8);
          const beatFrac = elapsed * 1.8 - beatSteps;
          const quantized = beatSteps + Math.min(1, beatFrac * 4.5);
          escapeWheel.rotation.z = -quantized * ((Math.PI * 2) / 30);
        },
      };
    }
  }
}

// ----------------------------------------------------------------------------
// 6b. Distinct Per-Season 3D Soundstage Architecture (Seasons 1–4)
// ----------------------------------------------------------------------------

function buildSeasonSignatureSetV9(
  stageId: StageWorldIdV7,
  season: SeasonIdV7,
  envMap: THREE.Texture,
): BuiltBespokeStageSet {
  // In Season 1, preserve every stage's bespoke hero set (`STAGE_01` already builds
  // the 7-feather Studio 6A Peacock Fan + Walnut acoustic slat wings).
  if (season === 1) {
    return buildBespokeStageArchitectureAndHero(stageId, envMap);
  }

  const group = new THREE.Group();
  group.name = `SeasonSignatureSetV9_S${season}`;

  const goldMat = create24KGoldMaterial(envMap);
  const aluminumMat = createAnodizedAluminumMaterial(envMap);
  const walnutMat = createWalnutMaterial(envMap);
  const creamMat = new THREE.MeshPhysicalMaterial({
    color: 0xfaf2df,
    roughness: 0.22,
    metalness: 0.06,
    clearcoat: 0.78,
    clearcoatRoughness: 0.12,
    envMap,
    envMapIntensity: 1.15,
  });
  const dimmableAcryliteMats: THREE.MeshPhysicalMaterial[] = [];
  const chasingBulbGroups: THREE.MeshStandardMaterial[][] = [];
  const sharedHaloTex = typeof document !== 'undefined' ? getTungstenBulbHaloTexture() : null;

  if (season === 2) {
    // SEASON 2 — HOLLYWOOD BLVD STARBURST PALACE
    // 1. Scalloped Googie Cream & Atomic Tangerine Proscenium Arch (strictly behind UpperBalcony z <= -5.98)
    const tangerineMat = createGrandFeuEnamelMaterial(0xff6b35, envMap);
    const ceriseAcMat = createAcrylitePanelMaterial(0xe6397a, 0.84, envMap);
    const goldAcMat = createAcrylitePanelMaterial(0xf2a922, 0.88, envMap);
    dimmableAcryliteMats.push(ceriseAcMat, goldAcMat);

    const googieOuter = createCurvedParabolicCove({
      spanWidth: 3.9,
      archHeight: 3.05,
      depth: 0.28,
      thickness: 0.24,
      material: creamMat,
      name: 'Season2_GoogieCreamArch',
    });
    googieOuter.position.set(0, 0.05, -6.26);

    const googieTrim = createCurvedParabolicCove({
      spanWidth: 3.42,
      archHeight: 2.74,
      depth: 0.34,
      thickness: 0.12,
      material: tangerineMat,
      name: 'Season2_GoogieTangerineTrim',
    });
    googieTrim.position.set(0, 0.05, -6.2);

    // Scalloped sunlit inner Googie medallions along the arch perimeter
    const archGroup = new THREE.Group();
    archGroup.add(googieOuter, googieTrim);
    for (let s = -3; s <= 3; s++) {
      const frac = s / 3;
      const sx = frac * 1.48;
      const sy = 0.22 + 2.48 * (1 - frac * frac);
      const scallop = createNotchedBezel({
        notchShape: 'SCALLOP',
        outerRadius: 0.19,
        innerRadius: 0.08,
        thickness: 0.09,
        material: s % 2 === 0 ? goldAcMat : ceriseAcMat,
      });
      scallop.position.set(sx, sy, -6.18);
      archGroup.add(scallop);
    }
    compactStaticMeshesInGroup(archGroup);
    group.add(archGroup);

    // 2. Three Suspended Rotating 24K Brass 3D Starbursts (strictly behind UpperBalcony at `z = -6.08`!)
    const starBulbMat = new THREE.MeshStandardMaterial({
      color: 0xfff8df,
      emissive: 0xffd56b,
      emissiveIntensity: 1.28,
      roughness: 0.12,
    });
    const starbursts: THREE.Group[] = [];
    for (const [sx, sy, rad] of [
      [-1.25, 2.55, 0.38],
      [0.0, 2.84, 0.48],
      [1.25, 2.55, 0.38],
    ] as const) {
      const sb = createMidCenturyStarburst({
        radius: rad,
        rays: 12,
        depth: 0.05,
        primaryMat: goldMat,
        accentMat: tangerineMat,
        bulbMat: starBulbMat,
        name: `Season2_SuspendedStarburst_${sx}`,
      });
      sb.position.set(sx, sy, -6.08);
      group.add(sb);
      starbursts.push(sb);
    }

    // 3. Twin Mid-Century Brass/Walnut Palm-Frond Planters (flanking Googie arch at `x = ±2.25, z = -6.32`, clear of UpperBalcony/RowC/VIP Loges!)
    const emeraldFrondMat = new THREE.MeshPhysicalMaterial({
      color: 0x15803d,
      roughness: 0.34,
      metalness: 0.08,
      clearcoat: 0.48,
      envMap,
      side: THREE.DoubleSide,
    });
    const frondShape = new THREE.Shape();
    frondShape.moveTo(0, 0);
    frondShape.quadraticCurveTo(0.14, 0.38, 0.04, 0.88);
    frondShape.quadraticCurveTo(-0.1, 0.42, 0, 0);
    const frondGeom = new THREE.ExtrudeGeometry(frondShape, {
      depth: 0.015,
      bevelEnabled: true,
      bevelThickness: 0.004,
      bevelSize: 0.004,
      bevelSegments: 1,
    });
    for (const side of [-1, 1] as const) {
      const planter = new THREE.Group();
      planter.name = `Season2_PalmPlanter_${side < 0 ? 'L' : 'R'}`;
      planter.position.set(side * 2.25, 0, -6.32);
      planter.scale.setScalar(0.7);
      planter.add(createContactShadowDisc({ radius: 0.46, opacity: 0.5, yOffset: 0.004 }));
      const pot = createFilletedShaft({
        radius: 0.24,
        topRadius: 0.32,
        height: 0.48,
        anglageBevel: 0.01,
        radialSegments: 28,
        material: creamMat,
      });
      pot.position.y = 0.08;
      const brassStand = createFilletedShaft({
        radius: 0.28,
        height: 0.08,
        radialSegments: 24,
        material: goldMat,
      });
      const trunk = createFilletedShaft({
        radius: 0.055,
        topRadius: 0.04,
        height: 1.05,
        radialSegments: 18,
        material: walnutMat,
      });
      trunk.position.y = 0.52;
      planter.add(brassStand, pot, trunk);

      for (let f = 0; f < 7; f++) {
        const yaw = (f / 7) * Math.PI * 2;
        const frond = new THREE.Mesh(frondGeom, emeraldFrondMat);
        frond.position.set(0, 1.54, 0);
        frond.rotation.set(0.55 + (f % 2) * 0.18, yaw, 0.15);
        planter.add(frond);
      }
      compactStaticMeshesInGroup(planter);
      group.add(planter);
    }

    // 4. Articulated Overhead Studio Boom Mic (left scenic wing above left camera, zero sign crossing!)
    const boomPivot = new THREE.Group();
    boomPivot.name = 'Season2_OverheadBoomMic';
    boomPivot.position.set(-3.45, 2.75, -3.15);
    const boomPole = createFilletedShaft({
      radius: 0.022,
      height: 1.25,
      radialSegments: 16,
      material: aluminumMat,
    });
    boomPole.rotation.z = -Math.PI * 0.46;
    const micCapsule = createFilletedShaft({
      radius: 0.048,
      height: 0.18,
      radialSegments: 20,
      centered: true,
      material: goldMat,
    });
    micCapsule.position.set(1.2, -0.04, 0);
    micCapsule.rotation.x = 0.42;
    boomPivot.add(boomPole, micCapsule);
    group.add(boomPivot);

    return {
      group,
      dimmableAcryliteMats,
      chasingBulbGroups,
      update: (dtSec, elapsedSec) => {
        for (let i = 0; i < starbursts.length; i++) {
          starbursts[i].rotation.z += dtSec * (i === 1 ? -0.24 : 0.32);
        }
        boomPivot.rotation.y = Math.sin(elapsedSec * 0.42) * 0.14;
      },
    };
  }

  if (season === 3) {
    // SEASON 3 — MANHATTAN PRIME-TIME GOLD VAULT
    // 1. Six Fluted Satin-Brass Columns (`±1.75, ±3.15, ±4.35, z = -4.85`)
    const crimsonVelvetMat = new THREE.MeshStandardMaterial({
      color: 0xa81b38,
      roughness: 0.68,
      metalness: 0.08,
      envMap,
    });
    const emeraldAcMat = createAcrylitePanelMaterial(0x15803d, 0.82, envMap);
    const goldAcMat = createAcrylitePanelMaterial(0xf2a922, 0.86, envMap);
    dimmableAcryliteMats.push(emeraldAcMat, goldAcMat);

    const staticCols = new THREE.Group();
    for (const cx of [-2.58, -2.14, -1.72, 1.72, 2.14, 2.58]) {
      const colShoe = createFloorShoe(0.46, 0.46, 0.1, goldMat, walnutMat);
      colShoe.position.set(cx, 0, -6.14);
      const colShaft = createFilletedShaft({
        radius: 0.14,
        topRadius: 0.125,
        height: 2.95,
        baseCollarFlare: 0.03,
        neckCollarFlare: 0.03,
        anglageBevel: 0.01,
        radialSegments: 28,
        material: goldMat,
      });
      colShaft.position.set(cx, 0.1, -6.14);
      const colCap = createNotchedBezel({
        notchShape: 'SCALLOP',
        outerRadius: 0.22,
        innerRadius: 0.12,
        thickness: 0.09,
        material: emeraldAcMat,
      });
      colCap.rotation.x = Math.PI * 0.5;
      colCap.position.set(cx, 3.05, -6.14);
      staticCols.add(colShoe, colShaft, colCap);
    }

    // 2. Crimson & Warm-Ivory Pleated Velvet Proscenium Drapes (`±1.96, z = -6.24`) + Top Valance
    for (const side of [-1, 1] as const) {
      for (let p = 0; p < 3; p++) {
        const drape = createFilletedShaft({
          radius: 0.16,
          topRadius: 0.19,
          height: 3.15,
          radialSegments: 18,
          material: p === 1 ? creamMat : crimsonVelvetMat,
        });
        drape.position.set(side * (1.96 + (p - 1) * 0.18), 0.04, -6.24 + p * 0.03);
        staticCols.add(drape);
      }
    }
    const valance = createCurvedParabolicCove({
      spanWidth: 4.35,
      archHeight: 0.85,
      depth: 0.22,
      thickness: 0.26,
      material: crimsonVelvetMat,
    });
    valance.position.set(0, 2.55, -6.14);
    staticCols.add(valance);
    compactStaticMeshesInGroup(staticCols);
    group.add(staticCols);

    // 3. Rotating Brass & Emerald Prize Turntable Dais (`0, 0.12, -5.35`)
    const turntableGroup = new THREE.Group();
    turntableGroup.name = 'Season3_PrizeTurntableDais';
    turntableGroup.position.set(0, 0.12, -5.35);
    turntableGroup.add(createContactShadowDisc({ radius: 1.15, opacity: 0.56, yOffset: -0.11 }));
    const daisBase = createFilletedShaft({
      radius: 0.96,
      topRadius: 0.86,
      height: 0.36,
      anglageBevel: 0.012,
      radialSegments: 42,
      material: emeraldAcMat,
    });
    const daisRim = createSmoothBeveledRing({
      innerRadius: 0.72,
      outerRadius: 0.92,
      thickness: 0.06,
      material: goldMat,
    });
    daisRim.position.y = 0.37;
    // Miniature golden trophy showcase cup seated on the revolving dais
    const cupPedestal = createFilletedShaft({
      radius: 0.24,
      topRadius: 0.18,
      height: 0.28,
      radialSegments: 28,
      material: walnutMat,
    });
    cupPedestal.position.y = 0.38;
    const cupStem = createFilletedShaft({
      radius: 0.08,
      topRadius: 0.14,
      height: 0.42,
      radialSegments: 24,
      material: goldMat,
    });
    cupStem.position.y = 0.66;
    const cupBowl = createTurnedOrb({
      radius: 0.28,
      heightScale: 0.95,
      hemiOnly: true,
      radialSegments: 28,
      material: goldMat,
    });
    cupBowl.rotation.x = Math.PI;
    cupBowl.position.y = 1.24;
    const cupCrown = createTurnedOrb({
      radius: 0.14,
      radialSegments: 20,
      material: goldAcMat,
    });
    cupCrown.position.y = 1.28;
    turntableGroup.add(daisBase, daisRim, cupPedestal, cupStem, cupBowl, cupCrown);
    group.add(turntableGroup);

    // 4. Suspended Globe-Bulb Chandelier Ring (`0, 2.92, -5.75`, r=1.02m behind `marqueeCrownGroup`!)
    const chandelier = new THREE.Group();
    chandelier.name = 'Season3_GlobeChandelier';
    chandelier.position.set(0, 2.92, -5.75);
    const ringTorus = new THREE.Mesh(
      new THREE.TorusGeometry(1.02, 0.045, 16, 48),
      goldMat,
    );
    ringTorus.rotation.x = Math.PI * 0.5;
    chandelier.add(ringTorus);

    const chBulbMats: THREE.MeshStandardMaterial[] = [];
    for (let i = 0; i < 14; i++) {
      const ang = (i / 14) * Math.PI * 2;
      const bx = Math.cos(ang) * 1.02;
      const bz = Math.sin(ang) * 1.02;
      const bm = new THREE.MeshStandardMaterial({
        color: 0xfff8e2,
        emissive: 0xffd56b,
        emissiveIntensity: 1.25,
        roughness: 0.12,
      });
      const globe = createTurnedOrb({
        radius: 0.075,
        radialSegments: 16,
        material: bm,
        castShadow: false,
      });
      globe.position.set(bx, -0.09, bz);
      chandelier.add(globe);
      if (sharedHaloTex) {
        const halo = createTungstenBulbHaloSprite({ scale: 0.28, opacity: 0.56, colorHex: 0xffd56b });
        halo.position.set(bx, -0.1, bz);
        chandelier.add(halo);
        (bm.userData as Record<string, unknown>).haloSprite = halo;
      }
      chBulbMats.push(bm);
    }
    chasingBulbGroups.push(chBulbMats);
    group.add(chandelier);

    return {
      group,
      dimmableAcryliteMats,
      chasingBulbGroups,
      update: (dtSec) => {
        turntableGroup.rotation.y += dtSec * 0.48;
        chandelier.rotation.y -= dtSec * 0.18;
      },
    };
  }

  // SEASON 4 — BURBANK SUPER-STAGE KALEIDOSCOPE
  // 1. Nine Counter-Rotating Prismatic Diamond Chevrons (`x ∈ [-1.85, +1.85], z = -5.45`)
  const cobaltAcMat = createAcrylitePanelMaterial(0x1e56c5, 0.86, envMap);
  const goldAcMat = createAcrylitePanelMaterial(0xf2a922, 0.88, envMap);
  const ceriseAcMat = createAcrylitePanelMaterial(0xe6397a, 0.86, envMap);
  const peacockAcMat = createAcrylitePanelMaterial(0x008b94, 0.86, envMap);
  dimmableAcryliteMats.push(cobaltAcMat, goldAcMat, ceriseAcMat, peacockAcMat);

  const diamondMats = [cobaltAcMat, goldAcMat, ceriseAcMat, peacockAcMat];
  const diamondShape = new THREE.Shape();
  diamondShape.moveTo(0, 0.38);
  diamondShape.lineTo(0.24, 0);
  diamondShape.lineTo(0, -0.38);
  diamondShape.lineTo(-0.24, 0);
  diamondShape.closePath();
  const diamondGeom = new THREE.ExtrudeGeometry(diamondShape, {
    depth: 0.08,
    bevelEnabled: true,
    bevelThickness: 0.014,
    bevelSize: 0.014,
    bevelSegments: 2,
  });
  diamondGeom.translate(0, 0, -0.04);

  const chevrons: THREE.Group[] = [];
  for (let i = 0; i < 9; i++) {
    const cx = -1.8 + i * 0.45;
    const cy = 1.25 + (i % 2 === 0 ? 0.55 : 0.0);
    const holder = new THREE.Group();
    holder.position.set(cx, cy, -6.38);
    const prism = new THREE.Mesh(diamondGeom, diamondMats[i % 4]);
    const frameRing = createNotchedBezel({
      notchShape: 'HEX',
      outerRadius: 0.32,
      innerRadius: 0.25,
      thickness: 0.05,
      material: aluminumMat,
    });
    holder.add(prism, frameRing);
    group.add(holder);
    chevrons.push(holder);
  }

  // 2. Saarinen White/Cream Tulip Pedestal Accents (`x = ±2.85, z = -3.35`)
  const tulipGroup = new THREE.Group();
  for (const side of [-1, 1] as const) {
    const tulip = new THREE.Group();
    tulip.position.set(side * 2.85, 0, -3.35);
    tulip.add(createContactShadowDisc({ radius: 0.44, opacity: 0.5, yOffset: 0.004 }));
    const base = createFilletedShaft({
      radius: 0.28,
      topRadius: 0.075,
      height: 0.72,
      baseCollarFlare: 0.04,
      neckCollarFlare: 0.06,
      anglageBevel: 0.012,
      radialSegments: 32,
      material: creamMat,
    });
    const tableDisc = createFilletedShaft({
      radius: 0.44,
      height: 0.055,
      anglageBevel: 0.01,
      radialSegments: 36,
      material: creamMat,
    });
    tableDisc.position.y = 0.72;
    const beaconOrb = createTurnedOrb({
      radius: 0.16,
      radialSegments: 24,
      material: side < 0 ? cobaltAcMat : goldAcMat,
    });
    beaconOrb.position.y = 0.94;
    tulip.add(base, tableDisc, beaconOrb);
    tulipGroup.add(tulip);
  }
  compactStaticMeshesInGroup(tulipGroup);
  group.add(tulipGroup);

  // 3. Overhead Scoreboard Halo Ring (`r = 1.45m` tilted spun-stainless torus at `0, 2.92, -6.45`, strictly behind `marqueeCrownGroup`!)
  const haloRingGroup = new THREE.Group();
  haloRingGroup.name = 'Season4_OverheadScoreboardHalo';
  haloRingGroup.position.set(0, 2.92, -6.45);
  haloRingGroup.rotation.x = 0.22;
  const stainlessRing = new THREE.Mesh(
    new THREE.TorusGeometry(1.45, 0.062, 18, 64),
    aluminumMat,
  );
  stainlessRing.rotation.x = Math.PI * 0.5;
  haloRingGroup.add(stainlessRing);

  const haloBulbMats: THREE.MeshStandardMaterial[] = [];
  for (let b = 0; b < 16; b++) {
    const ang = (b / 16) * Math.PI * 2;
    const bx = Math.cos(ang) * 1.45;
    const bz = Math.sin(ang) * 1.45;
    const bm = new THREE.MeshStandardMaterial({
      color: 0xfff8e2,
      emissive: 0xffd56b,
      emissiveIntensity: 1.2,
      roughness: 0.12,
    });
    const bulb = createTurnedOrb({ radius: 0.052, radialSegments: 14, material: bm, castShadow: false });
    bulb.position.set(bx, -0.05, bz);
    haloRingGroup.add(bulb);
    if (sharedHaloTex) {
      const sp = createTungstenBulbHaloSprite({ scale: 0.24, opacity: 0.62, colorHex: 0xffd56b });
      sp.position.set(bx, -0.06, bz);
      haloRingGroup.add(sp);
      (bm.userData as Record<string, unknown>).haloSprite = sp;
    }
    haloBulbMats.push(bm);
  }
  chasingBulbGroups.push(haloBulbMats);
  group.add(haloRingGroup);

  return {
    group,
    dimmableAcryliteMats,
    chasingBulbGroups,
    update: (dtSec) => {
      for (let i = 0; i < chevrons.length; i++) {
        chevrons[i].rotation.y += dtSec * (i % 2 === 0 ? 0.52 : -0.52);
      }
      haloRingGroup.rotation.y += dtSec * 0.22;
    },
  };
}

// ----------------------------------------------------------------------------
// 7. Complete Ultra-HD 1966 Living Color Soundstage Builder (`buildStageWorldV7`)
// ----------------------------------------------------------------------------

export function buildStageWorldV7(
  rawStageId: StageWorldIdV7,
  envMap: THREE.Texture,
  season: SeasonIdV7 = 1,
  onAsyncAssetLoaded?: () => void,
): BuiltStageWorldV7 {
  const stageId = resolveStageWorldIdV7(rawStageId);
  const activeSeason: SeasonIdV7 =
    season === 2 || season === 3 || season === 4 ? season : 1;
  const seasonOverride = SEASON_STAGE_OVERRIDES_V9[activeSeason];
  const baseSpec = STAGE_WORLD_SPECS_V7[stageId];
  const spec: StageWorldSpecV7 =
    activeSeason === 1
      ? baseSpec
      : {
          ...baseSpec,
          keyLightHex: seasonOverride.keyLightHex,
          coveLightHex: seasonOverride.coveLightHex,
          cycBaseHex: seasonOverride.cycBaseHex,
          floorBaseHex: seasonOverride.floorBaseHex,
          tableBedHex: seasonOverride.tableBedHex,
          trimVeneerHex: seasonOverride.trimVeneerHex,
          trimAccentHex: seasonOverride.trimAccentHex,
        };
  const basePalette = STAGE_LIVING_COLOR_PALETTES[stageId];
  const palette: StagePaletteTriad =
    activeSeason === 1
      ? basePalette
      : {
          ...basePalette,
          cycZenith: seasonOverride.cycZenith,
          cycMid: seasonOverride.cycMid,
          cycHorizon: seasonOverride.cycHorizon,
          ringGlowHex: seasonOverride.ringGlowHex,
          warmPoolHex: seasonOverride.warmPoolHex,
          coolPoolHex: seasonOverride.coolPoolHex,
          // Preserve each stage's authentic architectural marquee identity across all seasons!
          signText: basePalette.signText,
        };
  const root = new THREE.Group();
  root.name = `StageWorldV7_${stageId}_S${activeSeason}`;

  const goldMat = create24KGoldMaterial(envMap);
  const aluminumMat = createAnodizedAluminumMaterial(envMap);
  const bluedMat = createBluedSteelMaterial(0x1e56c5, envMap);
  const walnutMat = createWalnutMaterial(envMap);
  const creamPillarMat = new THREE.MeshPhysicalMaterial({
    color: 0xfaf2df,
    roughness: 0.22,
    metalness: 0.06,
    clearcoat: 0.72,
    envMap,
  });
  const trussMat = new THREE.MeshPhysicalMaterial({
    color: 0x2a2e34,
    metalness: 0.78,
    roughness: 0.32,
    clearcoat: 0.28,
    envMap,
    envMapIntensity: 1.15,
  });

  // --------------------------------------------------------------------------
  // 1) Continuous Polished 1966 Studio Terrazzo / Sunlit Parquet Floor (`y = 0.00m`)
  // --------------------------------------------------------------------------
  const isStage1Painted = stageId === 'STAGE_01_IBC_DAYTIME_FUNK';
  const floorKind = isStage1Painted
    ? 'PARQUET'
    : (STAGE_FLOOR_MAP_V7[stageId] ?? seasonOverride.floorKind);
  const floorMat = createAntiMoireFloorMaterial(floorKind, {
    repeatX: 9,
    repeatY: 9,
    tintHex: isStage1Painted ? 0x543620 : undefined,
    envMap,
    envMapIntensity: isStage1Painted ? 1.08 : 1.05,
    clearcoat: isStage1Painted ? 0.78 : 0.66,
    baseRoughness: isStage1Painted ? 0.24 : 0.22,
  });
  const floorGeom = new THREE.PlaneGeometry(46, 40);
  floorGeom.rotateX(-Math.PI * 0.5);
  const floorMesh = new THREE.Mesh(floorGeom, floorMat);
  floorMesh.position.set(0, 0, -4.2);
  floorMesh.receiveShadow = true;
  floorMesh.visible = true;
  floorMesh.name = 'SoundstageAntiMoireFloor';
  root.add(floorMesh);

  // --------------------------------------------------------------------------
  // 2) Wraparound 1966 Chiaroscuro Studio Drapery, Lazy-Loaded Scenic Cyclorama,
  //    Overhead Pipe Lighting Grid, Colossal 3D `WORLD'S SMARTEST` Hero Marquee,
  //    2 Head-to-Head Podiums + Host Lectern + Smoked-Glass Control Booth A,
  //    Stage-Left Apparatus Wing (Big Wheel, Gremlin Wall, Plinko) &
  //    Stage-Right Showcase Wing (Curtains 1-2-3 & Revolving Turntable)!
  // --------------------------------------------------------------------------
  const cycTex = createCycloramaGradientTexture(stageId, palette, seasonOverride);
  const cycGeom = new THREE.CylinderGeometry(
    15.8,
    15.8,
    14.5,
    64,
    1,
    true,
    Math.PI * 0.52,
    Math.PI * 0.96,
  );
  const cycMat = new THREE.MeshStandardMaterial({
    color: 0xffffff,
    map: cycTex,
    emissive: 0xffffff,
    emissiveMap: cycTex,
    emissiveIntensity: 0.42,
    roughness: 0.82,
    metalness: 0.02,
    side: THREE.BackSide,
  });
  const cycMesh = new THREE.Mesh(cycGeom, cycMat);
  cycMesh.position.set(0, 6.8, 1.2);
  cycMesh.name = 'CurvedHardCyclorama';
  root.add(cycMesh);

  let isDisposed = false;
  let paintedStage1Tex: THREE.Texture | null = null;
  let paintedStage1Mat: THREE.MeshBasicMaterial | null = null;
  let paintedCycMesh: THREE.Mesh | null = null;
  let scenicFetchStarted = false;
  let portraitsFetchStarted = false;
  let isBoardActive = true;
  let isStudioHubMode = true;
  let activeCameraZone: 'HUB_WIDE' | 'CENTER_TOTE' | 'LEFT_APPARATUS' | 'RIGHT_SHOWCASE' =
    'HUB_WIDE';

  // Curved 3D Wraparound Scenic Backdrop inside the studio perimeter (`r = 13.8m`, True 1:1 Single Plate + Velour Wing Feather!)
  paintedStage1Mat = new THREE.MeshBasicMaterial({
    color: 0xd8c6b2,
    vertexColors: true,
    side: THREE.BackSide,
    transparent: true,
    opacity: 1.0,
    toneMapped: false,
    depthWrite: false,
  });
  const cycRadius = 13.8;
  const cycThetaLen = Math.PI * 0.78;
  const cycHeight = 13.2;
  const wrapCycGeom = new THREE.CylinderGeometry(
    cycRadius,
    cycRadius,
    cycHeight,
    72,
    1,
    true,
    Math.PI * (1.0 - 0.78 * 0.5),
    cycThetaLen,
  );
  // Flip horizontal UVs on BackSide cylinder so left-to-right reads naturally + feather outer 6.5% into 3D velour drapes!
  const wrapUv = wrapCycGeom.getAttribute('uv') as THREE.BufferAttribute;
  const rgbaColors = new Float32Array(wrapUv.count * 4);
  for (let u = 0; u < wrapUv.count; u++) {
    const t = 1.0 - wrapUv.getX(u);
    let ux = t;
    if (stageId === 'STAGE_01_IBC_DAYTIME_FUNK') {
      // Constant-slope 1:1 wings on Stage-Left (audience + Norelco camera) & Stage-Right (studio panels + Booth),
      // tucking the empty bleacher gap (`0.262..0.56`) cleanly behind the opaque center 3D Tote Board (`t = 0.30..0.44`)!
      if (t <= 0.3) {
        ux = (t / 0.3) * 0.26;
      } else if (t < 0.44) {
        ux = 0.26 + ((t - 0.3) / 0.14) * 0.32;
      } else {
        ux = 0.58 + ((t - 0.44) / 0.56) * 0.42;
      }
    }
    wrapUv.setX(u, ux);
    const edgeDist = Math.min(t, 1.0 - t);
    const edgeFade = THREE.MathUtils.smoothstep(edgeDist, 0.0, 0.065);
    rgbaColors[u * 4 + 0] = 1.0;
    rgbaColors[u * 4 + 1] = 1.0;
    rgbaColors[u * 4 + 2] = 1.0;
    rgbaColors[u * 4 + 3] = edgeFade;
  }
  wrapUv.needsUpdate = true;
  wrapCycGeom.setAttribute('color', new THREE.BufferAttribute(rgbaColors, 4));
  paintedCycMesh = new THREE.Mesh(wrapCycGeom, paintedStage1Mat);
  paintedCycMesh.name = 'PaintedStageWraparoundCyc';
  paintedCycMesh.position.set(0, 5.05, 1.2);
  paintedCycMesh.renderOrder = 1;
  paintedCycMesh.visible = false;
  root.add(paintedCycMesh);

  // Warm 1966 Chiaroscuro Pleated Velour Studio Perimeter Drapery (`r = 14.35m` framing outer wings behind scenic cyc!)
  const unifiedStudioGroup = new THREE.Group();
  unifiedStudioGroup.name = 'Unified1966WraparoundStudioSet';

  const curtainVelourMat = createTheaterVelvetMaterial(0x5c2e14, envMap);
  curtainVelourMat.envMapIntensity = 0.18;
  const pleatCount = 116;
  const pleatGeom = new THREE.CylinderGeometry(0.24, 0.27, 10.8, 12);
  const pleatInst = new THREE.InstancedMesh(pleatGeom, curtainVelourMat, pleatCount);
  pleatInst.name = 'StudioAcousticVelourDrapery';
  const pleatDummy = new THREE.Object3D();
  for (let p = 0; p < pleatCount; p++) {
    const t = p / (pleatCount - 1);
    const ang = Math.PI * (0.36 + t * 1.28);
    const rad = 14.35 + (p % 2) * 0.11;
    const px = Math.sin(ang) * rad;
    const pz = 1.2 + Math.cos(ang) * rad;
    pleatDummy.position.set(px, 4.9, pz);
    pleatDummy.scale.set(1.08, 1.0 + (p % 3) * 0.02, 0.86);
    pleatDummy.rotation.set(0, ang, 0);
    pleatDummy.updateMatrix();
    pleatInst.setMatrixAt(p, pleatDummy.matrix);
  }
  pleatInst.instanceMatrix.needsUpdate = true;
  unifiedStudioGroup.add(pleatInst);

  let auditoriumRiserRef: THREE.Group | null = null;
  const ensureStageScenicPlateLoaded = (): void => {
    if (scenicFetchStarted || isDisposed || typeof window === 'undefined') return;
    scenicFetchStarted = true;
    const plateFile = STAGE_SCENIC_PLATE_MAP_V10[stageId];
    if (!plateFile) return;
    const baseUrl = (
      (import.meta as unknown as { env?: { BASE_URL?: string } }).env?.BASE_URL || './'
    ).replace(/\/?$/, '/');
    const scenicUrl = `${baseUrl}${plateFile}`;
    const texLoader = new THREE.TextureLoader();
    texLoader.load(
      scenicUrl,
      (tex) => {
        if (isDisposed || !paintedStage1Mat || !paintedCycMesh) {
          tex.dispose();
          return;
        }
        tex.colorSpace = THREE.SRGBColorSpace;
        tex.anisotropy = 8;
        tex.minFilter = THREE.LinearMipmapLinearFilter;
        tex.magFilter = THREE.LinearFilter;
        // Exact 1:1 unstretched single-plate mapping (zero mirrored backwards text, soft wing fade into 3D velour drapes!)
        const img = tex.image as { width?: number; height?: number } | undefined;
        const imgAspect =
          img && img.width && img.height && img.height > 0 ? img.width / img.height : 16 / 9;
        const cycArcAspect = (cycRadius * cycThetaLen) / cycHeight;
        const repeatY = Math.min(1, imgAspect / cycArcAspect);
        tex.wrapS = THREE.ClampToEdgeWrapping;
        tex.wrapT = THREE.ClampToEdgeWrapping;
        tex.repeat.set(1, repeatY);
        tex.offset.set(0, (1 - repeatY) * 0.42);
        tex.needsUpdate = true;
        paintedStage1Tex = tex;
        paintedStage1Mat.map = tex;
        paintedStage1Mat.needsUpdate = true;
        paintedCycMesh.visible = true;
        // Keep `pleatInst` visible at r=14.35m so the feathered outer 9% cyc edges melt into real 3D studio velour curtains!
        pleatInst.visible = true;
        if (auditoriumRiserRef) auditoriumRiserRef.visible = false;
        onAsyncAssetLoaded?.();
      },
      undefined,
      () => {
        // Non-blocking procedural drapery + cyclorama stays active if plate is absent
      },
    );
  };

  const scheduleStageAssetsLoad = (): void => {
    if (isDisposed || typeof window === 'undefined') return;
    window.requestAnimationFrame(() => {
      if (!isDisposed && (isStudioHubMode || isBoardActive)) {
        ensureStageScenicPlateLoaded();
        ensureStagePortraitsLoaded();
      }
    });
  };

  if (typeof window !== 'undefined' && (isStudioHubMode || isBoardActive)) {
    scheduleStageAssetsLoad();
  }

  // Sculptural 1966 Warm-Lit Auditorium Seating Tiers & Brass Railing Balustrade (`r = 10.6..12.2m`)
  // Gives `HUB_WIDE` genuine prime-time TV studio depth without a single 2D sticker cutout!
  const auditoriumRiserGroup = new THREE.Group();
  auditoriumRiserRef = auditoriumRiserGroup;
  auditoriumRiserGroup.name = 'StudioAuditoriumSeatingGallery';
  const velvetSeatMat = new THREE.MeshStandardMaterial({
    color: 0x6e361c,
    emissive: 0x241006,
    emissiveIntensity: 0.22,
    roughness: 0.68,
    metalness: 0.08,
    side: THREE.DoubleSide,
  });
  const riserWalnutMat = walnutMat.clone();
  riserWalnutMat.side = THREE.DoubleSide;
  for (const side of [-1, 1] as const) {
    for (let tier = 0; tier < 3; tier++) {
      const arcStart = side < 0 ? Math.PI * 1.12 : Math.PI * 0.64;
      const arcLen = Math.PI * 0.24;
      const rInner = 9.8 + tier * 0.78;
      const stepH = 0.34 + tier * 0.32;
      // CRITICAL: `openEnded = true` so Three.js NEVER generates pie-wedge caps radiating through (0, y, 1.2)!
      const riserWallGeom = new THREE.CylinderGeometry(
        rInner,
        rInner,
        stepH,
        24,
        1,
        true,
        arcStart,
        arcLen,
      );
      const riserWall = new THREE.Mesh(
        riserWallGeom,
        tier % 2 === 0 ? riserWalnutMat : velvetSeatMat,
      );
      riserWall.position.set(0, stepH * 0.5, 1.2);
      auditoriumRiserGroup.add(riserWall);
    }
    // Brass velvet-rope stanchion railing separating studio floor from auditorium bleachers
    const railArc = new THREE.TorusGeometry(9.45, 0.028, 8, 28, Math.PI * 0.25);
    railArc.rotateX(Math.PI * 0.5);
    railArc.rotateY(side < 0 ? Math.PI * 1.12 : Math.PI * 0.63);
    const railMesh = new THREE.Mesh(railArc, goldMat);
    railMesh.position.set(0, 0.82, 1.2);
    auditoriumRiserGroup.add(railMesh);
  }
  unifiedStudioGroup.add(auditoriumRiserGroup);

  // Shared 1966 Studio Enamel, Woven Theater Velvet & Bakelite Materials matching the Upright Tote Monolith
  const brushedCabinetTex = typeof document !== 'undefined' ? getBrushedAnodizedTexture() : null;
  const peacockEnamelMat = new THREE.MeshPhysicalMaterial({
    color: 0x1e7886,
    emissive: 0x09343c,
    emissiveIntensity: 0.22,
    bumpMap: brushedCabinetTex,
    bumpScale: 0.003,
    roughness: 0.25,
    metalness: 0.2,
    clearcoat: 0.78,
    envMap,
    envMapIntensity: 0.88,
  });
  const ceriseVelvetMat = createTheaterVelvetMaterial(0xb81f48, envMap);
  const goldVelvetMat = createTheaterVelvetMaterial(0xd99218, envMap);
  const tealVelvetMat = createTheaterVelvetMaterial(0x0f7c88, envMap);
  const studioCableMat = new THREE.MeshStandardMaterial({
    color: 0x1e1916,
    roughness: 0.58,
    metalness: 0.16,
  });

  // --------------------------------------------------------------------------
  // 2A) Overhead Steel Pipe Lighting Grid + Upper-Corner Chiaroscuro Fresnel Key Lamps
  // --------------------------------------------------------------------------
  const overheadGridGroup = new THREE.Group();
  overheadGridGroup.name = 'OverheadBroadcastPipeGrid';
  const mainPipeGeom = new THREE.CylinderGeometry(0.045, 0.045, 19.0, 14);
  mainPipeGeom.rotateZ(Math.PI * 0.5);
  for (const gz of [-3.8, -1.2, 1.4] as const) {
    const pipe = new THREE.Mesh(mainPipeGeom, trussMat);
    pipe.position.set(0, 5.56, gz);
    overheadGridGroup.add(pipe);
  }
  const crossPipeGeom = new THREE.CylinderGeometry(0.036, 0.036, 7.2, 12);
  crossPipeGeom.rotateX(Math.PI * 0.5);
  for (const gx of [-6.8, -3.6, 3.6, 6.8] as const) {
    const cPipe = new THREE.Mesh(crossPipeGeom, trussMat);
    cPipe.position.set(gx, 5.62, -1.2);
    overheadGridGroup.add(cPipe);
  }

  const fresnelHousingMat = new THREE.MeshPhysicalMaterial({
    color: 0x22262c,
    roughness: 0.42,
    metalness: 0.58,
    clearcoat: 0.25,
    envMap,
  });
  const buildOverheadFresnelUnit = (
    x: number,
    y: number,
    z: number,
    pitchX: number,
    yawY: number,
    lensHex: number,
  ): THREE.Group => {
    const fg = new THREE.Group();
    fg.position.set(x, y, z);
    fg.rotation.set(pitchX, yawY, 0);
    const yoke = createChamferedBox({
      width: 0.42,
      height: 0.3,
      depth: 0.06,
      cornerRadius: 0.03,
      material: fresnelHousingMat,
      castShadow: false,
    });
    const barrel = createFilletedShaft({
      radius: 0.18,
      height: 0.38,
      radialSegments: 22,
      centered: true,
      material: fresnelHousingMat,
      castShadow: false,
    });
    barrel.rotation.x = Math.PI * 0.5;
    const lMat = new THREE.MeshStandardMaterial({
      color: 0xfff8e6,
      emissive: lensHex,
      emissiveIntensity: 2.1,
      roughness: 0.1,
    });
    const lens = createFilletedShaft({
      radius: 0.155,
      height: 0.03,
      radialSegments: 20,
      centered: true,
      material: lMat,
      castShadow: false,
    });
    lens.rotation.x = Math.PI * 0.5;
    lens.position.z = 0.195;
    for (const [bx, by, rx, ry] of [
      [0, 0.18, -0.46, 0],
      [0, -0.18, 0.46, 0],
      [-0.18, 0, 0, 0.46],
      [0.18, 0, 0, -0.46],
    ] as const) {
      const leaf = createChamferedBox({
        width: bx === 0 ? 0.28 : 0.03,
        height: by === 0 ? 0.28 : 0.03,
        depth: 0.14,
        cornerRadius: 0.01,
        material: fresnelHousingMat,
        castShadow: false,
      });
      leaf.position.set(bx, by, 0.26);
      leaf.rotation.set(rx, ry, 0);
      fg.add(leaf);
    }
    const halo = createTungstenBulbHaloSprite({
      scale: 0.72,
      opacity: 0.76,
      colorHex: lensHex,
    });
    halo.position.z = 0.26;
    fg.add(yoke, barrel, lens, halo);
    return fg;
  };

  // Twin Hero Chiaroscuro Fresnel Spotlights framing the Upright Tote Cabinet & Hero Marquee (upper-left & upper-right!)
  overheadGridGroup.add(
    buildOverheadFresnelUnit(-3.85, 4.92, 1.25, 0.38, 0.52, 0xffd27d),
    buildOverheadFresnelUnit(3.85, 4.92, 1.25, 0.38, -0.52, 0xffd27d),
    buildOverheadFresnelUnit(-2.95, 5.18, 0.78, 0.42, 0.34, 0xffe09e),
    buildOverheadFresnelUnit(2.95, 5.18, 0.78, 0.42, -0.34, 0xffe09e),
    // Stage-Left & Stage-Right Wing Overhead Fresnel Key Spots
    buildOverheadFresnelUnit(-5.6, 4.85, 0.35, 0.46, -0.32, 0x38d9e8),
    buildOverheadFresnelUnit(-4.4, 4.95, -0.25, 0.44, 0.22, 0xffb84d),
    buildOverheadFresnelUnit(5.6, 4.85, 0.35, 0.46, 0.32, 0xffd166),
    buildOverheadFresnelUnit(4.4, 4.95, -0.25, 0.44, -0.22, 0xffbe55),
  );
  unifiedStudioGroup.add(overheadGridGroup);

  // --------------------------------------------------------------------------
  // 2B) Elevated Smoked-Glass `CONTROL BOOTH A` Overlooking Studio 6A (`z = -7.85m`)
  // --------------------------------------------------------------------------
  const controlBoothGroup = new THREE.Group();
  controlBoothGroup.name = 'ElevatedSmokedControlBoothA';
  controlBoothGroup.position.set(3.45, 3.68, -8.35);
  controlBoothGroup.rotation.y = -0.24;
  const boothShell = createChamferedBox({
    width: 3.85,
    height: 1.32,
    depth: 0.78,
    cornerRadius: 0.08,
    material: walnutMat,
    castShadow: false,
  });
  const boothTrim = createChamferedBox({
    width: 3.62,
    height: 1.02,
    depth: 0.82,
    cornerRadius: 0.06,
    material: aluminumMat,
    castShadow: false,
  });
  let boothGlassTex: THREE.CanvasTexture | undefined;
  if (typeof document !== 'undefined') {
    const bgc = document.createElement('canvas');
    bgc.width = 684; // Exact 4.275:1 match to PlaneGeometry(3.42, 0.8)
    bgc.height = 160;
    const bgctx = bgc.getContext('2d');
    if (bgctx) {
      const gg = bgctx.createLinearGradient(0, 0, 0, 160);
      gg.addColorStop(0, '#181412');
      gg.addColorStop(0.55, '#2E1E14');
      gg.addColorStop(1, '#4A2B18');
      bgctx.fillStyle = gg;
      bgctx.fillRect(0, 0, 684, 160);
      // Warm glowing interior monitor banks & silhouetted booth figures
      for (let m = 0; m < 4; m++) {
        bgctx.fillStyle = m === 1 ? 'rgba(255, 196, 86, 0.78)' : 'rgba(0, 188, 208, 0.58)';
        bgctx.fillRect(56 + m * 156, 40, 104, 52);
      }
      bgctx.fillStyle = '#120D0A';
      bgctx.beginPath();
      bgctx.arc(254, 92, 22, 0, Math.PI * 2);
      bgctx.arc(428, 96, 20, 0, Math.PI * 2);
      bgctx.fill();
      bgctx.fillRect(224, 112, 60, 48);
      bgctx.fillRect(400, 114, 56, 46);
      // Smoked-glass diagonal studio reflection + vertical window mullions
      bgctx.fillStyle = 'rgba(255, 245, 220, 0.09)';
      bgctx.beginPath();
      bgctx.moveTo(84, 0);
      bgctx.lineTo(182, 0);
      bgctx.lineTo(104, 160);
      bgctx.lineTo(6, 160);
      bgctx.closePath();
      bgctx.fill();
      bgctx.fillStyle = '#94A3B8';
      bgctx.fillRect(226, 0, 6, 160);
      bgctx.fillRect(452, 0, 6, 160);
    }
    boothGlassTex = new THREE.CanvasTexture(bgc);
    boothGlassTex.colorSpace = THREE.SRGBColorSpace;
  }
  const boothWindowMat = new THREE.MeshBasicMaterial({
    color: 0xffffff,
    map: boothGlassTex,
    toneMapped: false,
  });
  const boothWindow = new THREE.Mesh(new THREE.PlaneGeometry(3.42, 0.8), boothWindowMat);
  boothWindow.position.set(0, -0.02, 0.43);
  boothWindow.rotation.x = 0.14;
  const boothVuMat = new THREE.MeshStandardMaterial({
    color: 0xffe29a,
    emissive: 0xff9f2e,
    emissiveIntensity: 1.65,
    roughness: 0.2,
  });
  for (let v = 0; v < 5; v++) {
    const vuStrip = new THREE.Mesh(new THREE.PlaneGeometry(0.38, 0.14), boothVuMat);
    vuStrip.position.set(-1.12 + v * 0.56, -0.22, 0.45);
    controlBoothGroup.add(vuStrip);
  }
  if (typeof document !== 'undefined') {
    const cbc = document.createElement('canvas');
    cbc.width = 645; // Exact 6.719:1 match to PlaneGeometry(2.15, 0.32)
    cbc.height = 96;
    const cbctx = cbc.getContext('2d');
    if (cbctx) {
      cbctx.fillStyle = '#8F1424';
      cbctx.fillRect(0, 0, 645, 96);
      cbctx.strokeStyle = '#FFD166';
      cbctx.lineWidth = 6;
      cbctx.strokeRect(6, 6, 633, 84);
      cbctx.fillStyle = '#FFF7E6';
      cbctx.font = '900 38px "Jost", Arial, sans-serif';
      cbctx.textAlign = 'center';
      cbctx.textBaseline = 'middle';
      cbctx.fillText('● CONTROL BOOTH A', 322, 50);
    }
    const cbSignTex = new THREE.CanvasTexture(cbc);
    cbSignTex.colorSpace = THREE.SRGBColorSpace;
    const cbSignMesh = new THREE.Mesh(
      new THREE.PlaneGeometry(2.15, 0.32),
      new THREE.MeshBasicMaterial({ map: cbSignTex, toneMapped: false }),
    );
    cbSignMesh.position.set(0, 0.58, 0.44);
    controlBoothGroup.add(cbSignMesh);
  }
  controlBoothGroup.add(boothShell, boothTrim, boothWindow);
  unifiedStudioGroup.add(controlBoothGroup);

  // --------------------------------------------------------------------------
  // 2C) Strictly TWO (2) 1966 Contestant Podiums (`YOU` vs `CHAMPION`) + Grant Bellamy's Host Lectern
  // --------------------------------------------------------------------------
  const duelPodiumsGroup = new THREE.Group();
  duelPodiumsGroup.name = 'HeadToHeadContestantPodiums1966';

  const buildContestantPodium1966 = (
    initialHeader: string,
    initialReadout: string,
    accentHex: number,
    accentCss: string,
    tallyHex: number,
  ): {
    group: THREE.Group;
    repaint: (headerText: string, readoutText: string, tallyLit?: boolean) => void;
    setTallyActive: (active: boolean) => void;
    getState: () => { readonly header: string; readonly readout: string; readonly tallyLit: boolean };
    tex: THREE.CanvasTexture | null;
  } => {
    const pg = new THREE.Group();
    pg.add(createContactShadowDisc({ radiusX: 0.68, radiusZ: 0.52, opacity: 0.68, yOffset: 0.004 }));
    const plinth = createChamferedBox({
      width: 1.06,
      height: 0.1,
      depth: 0.72,
      cornerRadius: 0.06,
      material: goldMat,
    });
    plinth.position.y = 0.05;
    const body = createChamferedBox({
      width: 0.96,
      height: 0.98,
      depth: 0.62,
      cornerRadius: 0.07,
      material: walnutMat,
    });
    body.position.y = 0.58;
    const deskTop = createChamferedBox({
      width: 1.08,
      height: 0.09,
      depth: 0.74,
      cornerRadius: 0.05,
      material: walnutMat,
    });
    deskTop.position.y = 1.1;
    deskTop.rotation.x = 0.1;

    const frontGlowMat = new THREE.MeshPhysicalMaterial({
      color: accentHex,
      emissive: accentHex,
      emissiveIntensity: 0.55,
      roughness: 0.2,
      clearcoat: 0.85,
    });
    const frontInsert = createChamferedBox({
      width: 0.8,
      height: 0.76,
      depth: 0.06,
      cornerRadius: 0.04,
      material: frontGlowMat,
    });
    frontInsert.position.set(0, 0.56, 0.3);

    // Physical 3D Illuminated Podium Tally Light Strips (Left/Right Vertical Rails + Top Desk Tally Bar)
    const tallyStripMat = new THREE.MeshStandardMaterial({
      color: tallyHex,
      emissive: tallyHex,
      emissiveIntensity: 1.85,
      roughness: 0.18,
      metalness: 0.15,
    });
    const leftTallyStrip = createChamferedBox({
      width: 0.042,
      height: 0.78,
      depth: 0.045,
      cornerRadius: 0.015,
      material: tallyStripMat,
      castShadow: false,
    });
    leftTallyStrip.position.set(-0.44, 0.56, 0.318);
    const rightTallyStrip = createChamferedBox({
      width: 0.042,
      height: 0.78,
      depth: 0.045,
      cornerRadius: 0.015,
      material: tallyStripMat,
      castShadow: false,
    });
    rightTallyStrip.position.set(0.44, 0.56, 0.318);
    const topTallyBar = createChamferedBox({
      width: 0.92,
      height: 0.042,
      depth: 0.055,
      cornerRadius: 0.016,
      material: tallyStripMat,
      castShadow: false,
    });
    topTallyBar.position.set(0, 1.035, 0.34);

    let lastHeader = initialHeader;
    let lastReadout = initialReadout;
    let isTallyLit = true;
    let pTex: THREE.CanvasTexture | null = null;
    let pc: HTMLCanvasElement | null = null;

    const paintFace = (headerText: string, readoutText: string, tallyLit = isTallyLit) => {
      lastHeader = headerText;
      lastReadout = readoutText;
      isTallyLit = tallyLit;
      if (!pc) return;
      const pctx = pc.getContext('2d');
      if (!pctx) return;
      const cw = pc.width;
      const ch = pc.height;
      // Brushed brass outer bezel + recessed cream faceplate
      pctx.fillStyle = '#E0AA3E';
      pctx.fillRect(0, 0, cw, ch);
      pctx.fillStyle = '#F7EEDB';
      pctx.fillRect(10, 10, cw - 20, ch - 20);

      // Top Illuminated Contestant Nameplate + Live Tally Lamp
      pctx.fillStyle = accentCss;
      pctx.fillRect(18, 18, cw - 36, 72);
      if (tallyLit) {
        pctx.fillStyle = '#FFE082';
        pctx.beginPath();
        pctx.arc(46, 54, 11, 0, Math.PI * 2);
        pctx.fill();
        pctx.strokeStyle = '#FFFDF7';
        pctx.lineWidth = 3;
        pctx.stroke();
      }
      pctx.fillStyle = '#FFFDF7';
      const headerFontPx = headerText.length > 10 ? 27 : headerText.length > 8 ? 31 : 36;
      pctx.font = `900 ${headerFontPx}px "Jost", Arial, sans-serif`;
      pctx.textAlign = 'center';
      pctx.textBaseline = 'middle';
      pctx.fillText(headerText, cw * 0.5 + (tallyLit ? 12 : 0), 55, cw - 92);

      // Recessed 1966 Mechanical Solari Split-Flap Drum Housing
      const drumX = 20;
      const drumY = 100;
      const drumW = cw - 40;
      const drumH = ch - 118;
      pctx.fillStyle = '#1B140E';
      pctx.fillRect(drumX, drumY, drumW, drumH);
      pctx.strokeStyle = tallyLit ? '#F4A91F' : '#8A6327';
      pctx.lineWidth = 4;
      pctx.strokeRect(drumX + 2, drumY + 2, drumW - 4, drumH - 4);

      const isCash = readoutText.startsWith('$');
      if (isCash) {
        // Individual illuminated split-flap digit cards ($0 -> $350 -> $1,250)
        const chars = Array.from(readoutText);
        const slotGap = 6;
        const padX = 14;
        const availW = drumW - padX * 2 - slotGap * Math.max(0, chars.length - 1);
        const cardW = Math.min(84, Math.floor(availW / Math.max(1, chars.length)));
        const totalCardsW = cardW * chars.length + slotGap * Math.max(0, chars.length - 1);
        let curX = drumX + Math.floor((drumW - totalCardsW) * 0.5);
        const cardY = drumY + 12;
        const cardH = drumH - 24;
        const midY = cardY + Math.floor(cardH * 0.5);

        for (const chDigit of chars) {
          pctx.fillStyle = '#2A1F17';
          pctx.fillRect(curX, cardY, cardW, cardH);
          pctx.fillStyle = '#38291E';
          pctx.fillRect(curX + 2, cardY + 2, cardW - 4, Math.floor(cardH * 0.48));
          pctx.strokeStyle = 'rgba(255, 224, 130, 0.34)';
          pctx.lineWidth = 2;
          pctx.strokeRect(curX + 1, cardY + 1, cardW - 2, cardH - 2);

          pctx.fillStyle = chDigit === '$' ? '#FFD56B' : '#FFF8E7';
          const fontPx =
            chars.length >= 8
              ? 50
              : chars.length >= 7
                ? 58
                : chars.length >= 6
                  ? 66
                  : chars.length >= 5
                    ? 78
                    : 88;
          pctx.font = `900 ${fontPx}px "Jost", Arial, sans-serif`;
          pctx.fillText(chDigit, curX + cardW * 0.5, midY + 3, cardW - 6);

          // Split-flap horizontal axle seam + silver hinge pins
          pctx.fillStyle = '#120C08';
          pctx.fillRect(curX, midY - 2, cardW, 4);
          pctx.fillStyle = '#D8DEE9';
          pctx.fillRect(curX + 2, midY - 4, 4, 8);
          pctx.fillRect(curX + cardW - 6, midY - 4, 4, 8);

          curX += cardW + slotGap;
        }
      } else {
        // Hub Callsign Mode ('YOU' / Custom Name / 'DELGADO') in bright backlit split-flap style
        const midY = drumY + Math.floor(drumH * 0.5);
        pctx.fillStyle = '#2A1F17';
        pctx.fillRect(drumX + 12, drumY + 12, drumW - 24, drumH - 24);
        pctx.fillStyle = '#FFE082';
        const callFontPx =
          readoutText.length > 10 ? 44 : readoutText.length > 8 ? 52 : readoutText.length > 6 ? 60 : 70;
        pctx.font = `900 ${callFontPx}px "Jost", Arial, sans-serif`;
        pctx.fillText(readoutText, cw * 0.5, midY + 3, drumW - 44);
        pctx.fillStyle = '#120C08';
        pctx.fillRect(drumX + 12, midY - 2, drumW - 24, 4);
      }
      if (pTex) pTex.needsUpdate = true;
    };

    const setTallyActive = (active: boolean): void => {
      const changed = isTallyLit !== active;
      isTallyLit = active;
      tallyStripMat.emissiveIntensity = active ? 2.15 : 0.26;
      frontGlowMat.emissiveIntensity = active ? 0.78 : 0.34;
      if (changed) {
        paintFace(lastHeader, lastReadout, active);
      }
    };

    if (typeof document !== 'undefined') {
      pc = document.createElement('canvas');
      pc.width = 512;
      pc.height = 288;
      pTex = new THREE.CanvasTexture(pc);
      pTex.colorSpace = THREE.SRGBColorSpace;
      paintFace(initialHeader, initialReadout, true);
      const pFace = new THREE.Mesh(
        new THREE.PlaneGeometry(0.74, 0.416),
        new THREE.MeshBasicMaterial({ map: pTex, toneMapped: false }),
      );
      pFace.position.set(0, 0.64, 0.34);
      pg.add(pFace);
    }

    // Brass gooseneck mic + buzzer dome on podium top
    const buzzer = createTurnedOrb({
      radius: 0.075,
      heightScale: 0.55,
      material: goldMat,
      castShadow: false,
    });
    buzzer.position.set(0, 1.16, 0.08);
    pg.add(plinth, body, deskTop, frontInsert, leftTallyStrip, rightTallyStrip, topTallyBar, buzzer);
    return {
      group: pg,
      repaint: paintFace,
      setTallyActive,
      getState: () => ({ header: lastHeader, readout: lastReadout, tallyLit: isTallyLit }),
      tex: pTex,
    };
  };

  const initialPlayerMeta = resolveContestantProfileV12();
  const challengerRig = buildContestantPodium1966(
    'CHALLENGER',
    initialPlayerMeta.displayName,
    0x0f8a96,
    '#0F8A96',
    0x22d3ee,
  );
  const challengerPodium = challengerRig.group;
  challengerPodium.name = 'ChallengerPodium_1v1';
  challengerPodium.position.set(-3.5, 0, -0.22);
  challengerPodium.rotation.y = 0.34;
  challengerPodium.scale.setScalar(0.86);

  const championRig = buildContestantPodium1966('CHAMPION', 'DELGADO', 0xc8372d, '#C8372D', 0xffbf3c);
  const championPodium = championRig.group;
  championPodium.name = 'ChampionPodium_1v1';
  championPodium.position.set(3.16, 0, -0.18);
  championPodium.rotation.y = -0.34;
  championPodium.scale.setScalar(0.86);

  // Grant Bellamy's Sleek Mid-Century Walnut & Brass Host Lectern + Circular Brushed-Brass Medallion
  const hostLectern = new THREE.Group();
  hostLectern.name = 'GrantBellamyHostLectern';
  hostLectern.position.set(-2.55, 0, -0.04);
  hostLectern.rotation.y = 0.22;
  hostLectern.scale.setScalar(0.8);
  hostLectern.add(createContactShadowDisc({ radius: 0.44, opacity: 0.54, yOffset: 0.004 }));
  const lecBase = createFilletedShaft({ radius: 0.26, topRadius: 0.11, height: 0.09, material: goldMat });
  const lecStem = createFilletedShaft({ radius: 0.052, height: 0.96, material: aluminumMat });
  lecStem.position.y = 0.09;
  const lecDesk = createChamferedBox({
    width: 0.62,
    height: 0.085,
    depth: 0.44,
    cornerRadius: 0.04,
    material: walnutMat,
  });
  lecDesk.position.y = 1.06;
  lecDesk.rotation.x = 0.22;
  const lecFrontApron = createChamferedBox({
    width: 0.52,
    height: 0.54,
    depth: 0.055,
    cornerRadius: 0.04,
    material: walnutMat,
  });
  lecFrontApron.position.set(0, 0.74, 0.14);
  const lecBrassTrim = createChamferedBox({
    width: 0.46,
    height: 0.2,
    depth: 0.03,
    cornerRadius: 0.03,
    material: goldMat,
    castShadow: false,
  });
  lecBrassTrim.position.set(0, 0.89, 0.165);
  let hostNameplateTex: THREE.CanvasTexture | null = null;
  let hostMedallionCanvas: HTMLCanvasElement | null = null;
  let hostMedallionTex: THREE.CanvasTexture | null = null;
  const paintBellamyMedallionFace = (
    sourceImg?: CanvasImageSource | null,
    srcW = 0,
    srcH = 0,
    cropMode: 'STANDEE_BUST' | 'QUADRANT_PORTRAIT' = 'STANDEE_BUST',
  ): void => {
    if (!hostMedallionCanvas) return;
    const mctx = hostMedallionCanvas.getContext('2d');
    if (!mctx) return;
    const s = hostMedallionCanvas.width;
    const r = s * 0.5;
    mctx.clearRect(0, 0, s, s);
    const bg = mctx.createRadialGradient(r, r * 0.84, s * 0.06, r, r, r);
    bg.addColorStop(0, '#FFE499');
    bg.addColorStop(0.46, '#008B94');
    bg.addColorStop(1, '#0A4E56');
    mctx.fillStyle = bg;
    mctx.beginPath();
    mctx.arc(r, r, r, 0, Math.PI * 2);
    mctx.fill();
    // Warm 1966 sunburst rays inside circular brass cameo
    mctx.save();
    mctx.translate(r, r);
    mctx.fillStyle = 'rgba(255, 226, 130, 0.22)';
    for (let i = 0; i < 12; i++) {
      mctx.beginPath();
      const a0 = (i * Math.PI) / 6 - 0.09;
      const a1 = (i * Math.PI) / 6 + 0.09;
      mctx.moveTo(0, 0);
      mctx.lineTo(Math.cos(a0) * r, Math.sin(a0) * r);
      mctx.lineTo(Math.cos(a1) * r, Math.sin(a1) * r);
      mctx.closePath();
      mctx.fill();
    }
    mctx.restore();
    if (sourceImg && srcW > 0 && srcH > 0) {
      mctx.save();
      mctx.beginPath();
      mctx.arc(r, r, r * 0.94, 0, Math.PI * 2);
      mctx.clip();
      const qW = srcW * 0.5;
      const qH = srcH * 0.5;
      if (cropMode === 'QUADRANT_PORTRAIT') {
        // Single-face top-left quadrant of `grant_bellamy.jpg` (zero 2x2 contact sheet!)
        mctx.drawImage(sourceImg, qW * 0.1, qH * 0.03, qW * 0.8, qH * 0.8, 0, s * 0.04, s, s);
      } else {
        // Single-face head-and-bowtie crop from top-left pose of `standee_grant_4pose.webp`
        mctx.drawImage(sourceImg, qW * 0.13, qH * 0.02, qW * 0.66, qH * 0.66, s * 0.03, s * 0.05, s * 0.94, s * 0.94);
      }
      mctx.restore();
    }
    mctx.strokeStyle = '#FFD966';
    mctx.lineWidth = 6;
    mctx.beginPath();
    mctx.arc(r, r, r - 4, 0, Math.PI * 2);
    mctx.stroke();
    if (hostMedallionTex) hostMedallionTex.needsUpdate = true;
  };
  if (typeof document !== 'undefined') {
    const npc = document.createElement('canvas');
    npc.width = 256;
    npc.height = 112;
    const npctx = npc.getContext('2d');
    if (npctx) {
      npctx.fillStyle = '#F6EDDA';
      npctx.fillRect(0, 0, 256, 112);
      npctx.fillStyle = '#D99B26';
      npctx.fillRect(8, 8, 240, 38);
      npctx.strokeStyle = '#6E3B23';
      npctx.lineWidth = 5;
      npctx.strokeRect(5, 5, 246, 102);
      npctx.fillStyle = '#FFFDF7';
      npctx.font = '900 22px "Jost", Arial, sans-serif';
      npctx.textAlign = 'center';
      npctx.textBaseline = 'middle';
      npctx.fillText('EMCEE', 128, 28, 224);
      npctx.fillStyle = '#141B29';
      npctx.font = '900 35px "Jost", Arial, sans-serif';
      npctx.fillText('BELLAMY', 128, 76, 228);
    }
    hostNameplateTex = new THREE.CanvasTexture(npc);
    hostNameplateTex.colorSpace = THREE.SRGBColorSpace;
    const npMesh = new THREE.Mesh(
      new THREE.PlaneGeometry(0.42, 0.175),
      new THREE.MeshBasicMaterial({ map: hostNameplateTex, toneMapped: false }),
    );
    npMesh.position.set(0, 0.89, 0.184);
    hostLectern.add(npMesh);

    hostMedallionCanvas = document.createElement('canvas');
    hostMedallionCanvas.width = 192;
    hostMedallionCanvas.height = 192;
    hostMedallionTex = new THREE.CanvasTexture(hostMedallionCanvas);
    hostMedallionTex.colorSpace = THREE.SRGBColorSpace;
    paintBellamyMedallionFace(null);
    const bellamyMedallionRig = createCircularPortraitMedallionRig({
      radius: 0.118,
      standinTexture: hostMedallionTex,
      walnutMaterial: walnutMat,
      brassMaterial: goldMat,
      name: 'GrantBellamyLecternBrassMedallion1966',
    });
    bellamyMedallionRig.group.position.set(0, 0.62, 0.174);
    hostLectern.add(bellamyMedallionRig.group);
  }
  const micStemSide = createFilletedShaft({
    radius: 0.014,
    height: 0.16,
    material: goldMat,
    castShadow: false,
  });
  micStemSide.position.set(0.22, 1.09, 0.04);
  const micHead = createTurnedOrb({ radius: 0.042, heightScale: 1.42, material: goldMat, castShadow: false });
  micHead.position.set(0.22, 1.27, 0.04);
  hostLectern.add(lecBase, lecStem, lecDesk, lecFrontApron, lecBrassTrim, micStemSide, micHead);

  // --------------------------------------------------------------------------
  // 1:1 Un-Stretched Waist-Up 1966 Gouache Character Standees Behind Podiums
  // (`standee_you_4pose.webp`, `standee_grant_4pose.webp`, `standee_rivals_a.webp`,
  //  and lazy-loaded `standee_rivals_b.webp`)
  // --------------------------------------------------------------------------
  const GRANT_POSE_UV_V11: Record<GrantStandeePoseV11, readonly [number, number]> = {
    WELCOME: [0.0, 0.5],
    POINTING: [0.5, 0.5],
    APPLAUDING: [0.0, 0.0],
    SUSPENSE: [0.5, 0.0],
  };
  const CHALLENGER_POSE_UV_V11: Record<ChallengerStandeePoseV11, readonly [number, number]> = {
    IDLE: [0.0, 0.5],
    LOCKING: [0.5, 0.5],
    CELEBRATING: [0.0, 0.0],
    SWEATING: [0.5, 0.0],
  };

  const resolveRivalStandeeSlotV11 = (
    assetFile: string,
  ): { readonly pack: 'A' | 'B'; readonly uv: readonly [number, number] } => {
    const slug = assetFile.toLowerCase();
    // Pack B Rivals (lazy-loaded on demand so Cold Boot stays < 3.90 MB!)
    if (slug.includes('seo_yun') || slug.includes('clara_von')) {
      return { pack: 'B', uv: [0.0, 0.5] }; // TL: Seo-Yun Kang
    }
    if (slug.includes('rex_calloway') || slug.includes('hank_mccoy') || slug.includes('vince_castellano')) {
      return { pack: 'B', uv: [0.5, 0.5] }; // TR: Rex Calloway
    }
    if (slug.includes('miles_ellington')) {
      return { pack: 'B', uv: [0.0, 0.0] }; // BL: Miles Ellington
    }
    if (slug.includes('vera_karp') || slug.includes('margo_sterling') || slug.includes('roz_korman')) {
      return { pack: 'B', uv: [0.5, 0.0] }; // BR: Vera Karp
    }
    // Pack A Rivals
    if (slug.includes('toby_okafor') || slug.includes('chet_kowalski') || slug.includes('buzz_halvorsen')) {
      return { pack: 'A', uv: [0.5, 0.5] }; // TR: Toby Okafor
    }
    if (
      slug.includes('inez_callahan') ||
      slug.includes('dotty_vance') ||
      slug.includes('betty_lou') ||
      slug.includes('lana_starling') ||
      slug.includes('gigi_st_clair') ||
      slug.includes('norma_jean')
    ) {
      return { pack: 'A', uv: [0.0, 0.0] }; // BL: Inez Callahan
    }
    if (
      slug.includes('alastair_kerr') ||
      slug.includes('walter_pringle') ||
      slug.includes('arthur_pendleton') ||
      slug.includes('sterling_vance') ||
      slug.includes('victor_lazar')
    ) {
      return { pack: 'A', uv: [0.5, 0.0] }; // BR: Dr. Alastair Kerr
    }
    return { pack: 'A', uv: [0.0, 0.5] }; // TL: Carmen Delgado (default Episode 1)
  };

  let challengerPortraitTex: THREE.Texture | null = null;
  let hostPortraitTex: THREE.Texture | null = null;
  let rivalsPackATex: THREE.Texture | null = null;
  let rivalsPackBTex: THREE.Texture | null = null;
  let rivalsPackBFetching = false;
  let challengerStandinTex: THREE.CanvasTexture | null = null;
  let hostStandinTex: THREE.CanvasTexture | null = null;
  let champStandinTex: THREE.CanvasTexture | null = null;

  let activeGrantPose: GrantStandeePoseV11 = 'WELCOME';
  let activeChallengerPose: ChallengerStandeePoseV11 = 'IDLE';
  let poseHoldRemainingSec = 0;
  let celebrationBoostSec = 0;
  let activeChampAssetFile = 'carmen_delgado.jpg';
  let activeChampSlot = resolveRivalStandeeSlotV11(activeChampAssetFile);

  let challengerStandeeRig: ReturnType<typeof createWaistUpStandeeRig1966> | null = null;
  let grantStandeeRig: ReturnType<typeof createWaistUpStandeeRig1966> | null = null;
  let championStandeeRig: ReturnType<typeof createWaistUpStandeeRig1966> | null = null;

  const STANDEE_UV_INSET_V12 = 0.003;
  const applyGrantPoseUv = (): void => {
    if (!hostPortraitTex) return;
    const uv = GRANT_POSE_UV_V11[activeGrantPose];
    hostPortraitTex.offset.set(uv[0] + STANDEE_UV_INSET_V12, uv[1] + STANDEE_UV_INSET_V12);
  };
  const applyChallengerPoseUv = (): void => {
    if (!challengerPortraitTex) return;
    const uv = CHALLENGER_POSE_UV_V11[activeChallengerPose];
    challengerPortraitTex.offset.set(uv[0] + STANDEE_UV_INSET_V12, uv[1] + STANDEE_UV_INSET_V12);
  };
  const applyChampionSlotTextureAndUv = (): void => {
    if (!championStandeeRig) return;
    const targetTex = activeChampSlot.pack === 'B' ? rivalsPackBTex : rivalsPackATex;
    if (targetTex) {
      targetTex.offset.set(
        activeChampSlot.uv[0] + STANDEE_UV_INSET_V12,
        activeChampSlot.uv[1] + STANDEE_UV_INSET_V12,
      );
      if (championStandeeRig.faceMaterial.map !== targetTex) {
        championStandeeRig.faceMaterial.map = targetTex;
        championStandeeRig.faceMaterial.needsUpdate = true;
      }
    }
  };

  let ensureRivalsPackBLoaded = (): void => {};
  let reloadChallengerStandeeTexture = (): void => {};
  let activeChallengerTexUrl = '';
  let challengerLoadSeq = 0;
  const deferredPortraitLoaders: Array<() => void> = [];
  if (typeof window !== 'undefined') {
    const standeeBaseUrl = (
      (import.meta as unknown as { env?: { BASE_URL?: string } }).env?.BASE_URL || './'
    ).replace(/\/?$/, '/');
    const pLoader = new THREE.TextureLoader();

    const resolveChallengerSilhouettePalette = (): {
      readonly coatHex: string;
      readonly lapelHex: string;
      readonly skinHex: string;
    } => {
      const charId = resolveContestantProfileV12().characterId;
      switch (charId) {
        case 'female_a':
          return { coatHex: '#008B94', lapelHex: '#FFF6E3', skinHex: '#F5C9A6' };
        case 'female_b':
          return { coatHex: '#D89620', lapelHex: '#C8386B', skinHex: '#F3C39B' };
        case 'male_b':
          return { coatHex: '#1746A2', lapelHex: '#D9820B', skinHex: '#8D5838' };
        case 'male_a':
        default:
          return { coatHex: '#C49358', lapelHex: '#1746A2', skinHex: '#F2C59B' };
      }
    };

    const buildTransparentSilhouetteTex = (
      coatHex: string,
      lapelHex: string,
      skinHex = '#F2C59B',
    ): THREE.CanvasTexture => {
      const c = document.createElement('canvas');
      c.width = 128;
      c.height = 128;
      const ctx = c.getContext('2d');
      if (ctx) {
        ctx.clearRect(0, 0, 128, 128);
        // Clean waist-up painted silhouette (0% rectangular box!) while 85 KB WebP decodes
        ctx.fillStyle = coatHex;
        ctx.beginPath();
        ctx.moveTo(22, 128);
        ctx.quadraticCurveTo(24, 76, 46, 68);
        ctx.lineTo(82, 68);
        ctx.quadraticCurveTo(104, 76, 106, 128);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = skinHex;
        ctx.beginPath();
        ctx.arc(64, 42, 20, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = lapelHex;
        ctx.beginPath();
        ctx.moveTo(54, 68);
        ctx.lineTo(64, 102);
        ctx.lineTo(74, 68);
        ctx.closePath();
        ctx.fill();
      }
      const stTex = new THREE.CanvasTexture(c);
      stTex.colorSpace = THREE.SRGBColorSpace;
      return stTex;
    };

    const configure2x2StandeeTex = (tex: THREE.Texture, uv: readonly [number, number]): void => {
      tex.colorSpace = THREE.SRGBColorSpace;
      tex.wrapS = THREE.ClampToEdgeWrapping;
      tex.wrapT = THREE.ClampToEdgeWrapping;
      tex.minFilter = THREE.LinearFilter;
      tex.magFilter = THREE.LinearFilter;
      tex.generateMipmaps = false;
      tex.repeat.set(0.494, 0.494);
      tex.offset.set(uv[0] + STANDEE_UV_INSET_V12, uv[1] + STANDEE_UV_INSET_V12);
      tex.needsUpdate = true;
    };

    const initChallPal = resolveChallengerSilhouettePalette();
    challengerStandinTex = buildTransparentSilhouetteTex(
      initChallPal.coatHex,
      initChallPal.lapelHex,
      initChallPal.skinHex,
    );
    hostStandinTex = buildTransparentSilhouetteTex('#1C1F26', '#FFF7E6');
    champStandinTex = buildTransparentSilhouetteTex('#F4EFE6', '#E0533C');

    challengerStandeeRig = createWaistUpStandeeRig1966({
      size: 1.18,
      standinTexture: challengerStandinTex,
      haloTintHex: 0x6ff2ff,
      name: 'ChallengerWaistUpStandee1966',
    });
    challengerStandeeRig.group.position.set(0, 1.03, -0.12);
    challengerPodium.add(challengerStandeeRig.group);

    grantStandeeRig = createWaistUpStandeeRig1966({
      size: 1.24,
      standinTexture: hostStandinTex,
      haloTintHex: 0xffe08a,
      name: 'GrantBellamyWaistUpStandee1966',
    });
    grantStandeeRig.group.position.set(0, 0.99, -0.09);
    hostLectern.add(grantStandeeRig.group);

    championStandeeRig = createWaistUpStandeeRig1966({
      size: 1.18,
      standinTexture: champStandinTex,
      haloTintHex: 0xffcf70,
      name: 'ChampionWaistUpStandee1966',
    });
    championStandeeRig.group.position.set(0, 1.03, -0.12);
    championPodium.add(championStandeeRig.group);

    ensureRivalsPackBLoaded = (): void => {
      if (rivalsPackBTex || rivalsPackBFetching || isDisposed) return;
      rivalsPackBFetching = true;
      pLoader.load(
        `${standeeBaseUrl}assets/v10/standees/standee_rivals_b.webp`,
        (tex) => {
          rivalsPackBFetching = false;
          if (isDisposed) {
            tex.dispose();
            return;
          }
          configure2x2StandeeTex(tex, activeChampSlot.uv);
          rivalsPackBTex = tex;
          applyChampionSlotTextureAndUv();
          onAsyncAssetLoaded?.();
        },
        undefined,
        () => {
          rivalsPackBFetching = false;
        },
      );
    };

    reloadChallengerStandeeTexture = (): void => {
      if (isDisposed || !challengerStandeeRig) return;
      const meta = resolveContestantProfileV12();
      const cleanRel = meta.standeeSheetUrl.replace(/^\.?\//, '');
      const fullUrl = `${standeeBaseUrl}${cleanRel}`;
      if (fullUrl === activeChallengerTexUrl && challengerPortraitTex) {
        applyChallengerPoseUv();
        return;
      }
      activeChallengerTexUrl = fullUrl;
      if (!challengerPortraitTex) {
        const pal = resolveChallengerSilhouettePalette();
        const nextStandin = buildTransparentSilhouetteTex(pal.coatHex, pal.lapelHex, pal.skinHex);
        const oldStandin = challengerStandinTex;
        challengerStandinTex = nextStandin;
        challengerStandeeRig.faceMaterial.map = nextStandin;
        challengerStandeeRig.faceMaterial.needsUpdate = true;
        oldStandin?.dispose();
      }
      const seq = ++challengerLoadSeq;
      pLoader.load(
        fullUrl,
        (tex) => {
          if (isDisposed || !challengerStandeeRig || seq !== challengerLoadSeq) {
            tex.dispose();
            return;
          }
          configure2x2StandeeTex(tex, CHALLENGER_POSE_UV_V11[activeChallengerPose]);
          const prevTex = challengerPortraitTex;
          challengerPortraitTex = tex;
          challengerStandeeRig.faceMaterial.map = tex;
          challengerStandeeRig.faceMaterial.needsUpdate = true;
          if (prevTex && prevTex !== tex) {
            prevTex.dispose();
          }
          onAsyncAssetLoaded?.();
        },
        undefined,
        () => {},
      );
    };

    deferredPortraitLoaders.push(() => {
      reloadChallengerStandeeTexture();

      pLoader.load(
        `${standeeBaseUrl}assets/v10/standees/standee_grant_4pose.webp`,
        (tex) => {
          if (isDisposed || !grantStandeeRig) {
            tex.dispose();
            return;
          }
          configure2x2StandeeTex(tex, GRANT_POSE_UV_V11[activeGrantPose]);
          hostPortraitTex = tex;
          grantStandeeRig.faceMaterial.map = tex;
          grantStandeeRig.faceMaterial.needsUpdate = true;
          const img = tex.image as { width?: number; height?: number } | undefined;
          if (img && img.width && img.height) {
            paintBellamyMedallionFace(
              tex.image as CanvasImageSource,
              img.width,
              img.height,
              'STANDEE_BUST',
            );
          }
          onAsyncAssetLoaded?.();
        },
        undefined,
        () => {},
      );

      pLoader.load(
        `${standeeBaseUrl}assets/v10/standees/standee_rivals_a.webp`,
        (tex) => {
          if (isDisposed || !championStandeeRig) {
            tex.dispose();
            return;
          }
          configure2x2StandeeTex(tex, activeChampSlot.uv);
          rivalsPackATex = tex;
          applyChampionSlotTextureAndUv();
          if (activeChampSlot.pack === 'B') {
            ensureRivalsPackBLoaded();
          }
          onAsyncAssetLoaded?.();
        },
        undefined,
        () => {},
      );
    });
  }

  const ensureStagePortraitsLoaded = (): void => {
    if (portraitsFetchStarted || isDisposed || typeof window === 'undefined') return;
    portraitsFetchStarted = true;
    for (const fn of deferredPortraitLoaders) fn();
  };

  duelPodiumsGroup.add(challengerPodium, championPodium, hostLectern);
  unifiedStudioGroup.add(duelPodiumsGroup);

  // --------------------------------------------------------------------------
  // 2D) STAGE-LEFT APPARATUS WING (`x = -5.55m, z = -1.75m`, yaw `+0.68 rad`)
  //     Physical 3D Studio Big Wheel + Gremlin Chasing Light-Board + Starburst Plinko + Showband!
  // --------------------------------------------------------------------------
  const wingArchBulbCircuitMats: THREE.MeshStandardMaterial[] = [];
  const wingBulbHaloTex = typeof document !== 'undefined' ? getTungstenBulbHaloTexture() : null;
  for (let c = 0; c < 4; c++) {
    const bm = new THREE.MeshStandardMaterial({
      color: 0xf0c25e,
      emissive: 0xffd166,
      emissiveIntensity: 1.2,
      roughness: 0.15,
    });
    if (wingBulbHaloTex) {
      const hm = new THREE.MeshBasicMaterial({
        map: wingBulbHaloTex,
        color: 0xffd56b,
        transparent: true,
        opacity: 0.62,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        toneMapped: false,
      });
      (bm.userData as Record<string, unknown>).haloMat = hm;
    }
    wingArchBulbCircuitMats.push(bm);
  }

  const addChasingBulbsAlongHeader = (
    parent: THREE.Group,
    spanW: number,
    yCenter: number,
    hSpan: number,
    zPos: number,
  ): void => {
    const pts: Array<[number, number]> = [];
    for (let i = 0; i < 10; i++) {
      const bx = -spanW * 0.5 + (i / 9) * spanW;
      pts.push([bx, yCenter + hSpan * 0.5], [bx, yCenter - hSpan * 0.5]);
    }
    const orbG = new THREE.SphereGeometry(0.032, 8, 8);
    const haloG = new THREE.PlaneGeometry(0.18, 0.18);
    const dummy = new THREE.Object3D();
    for (let c = 0; c < 4; c++) {
      const cPts = pts.filter((_, idx) => idx % 4 === c);
      const bInst = new THREE.InstancedMesh(orbG, wingArchBulbCircuitMats[c], cPts.length);
      const hm = (wingArchBulbCircuitMats[c].userData as { haloMat?: THREE.MeshBasicMaterial }).haloMat;
      const hInst = hm ? new THREE.InstancedMesh(haloG, hm, cPts.length) : null;
      if (hInst) hInst.renderOrder = 4;
      for (let k = 0; k < cPts.length; k++) {
        dummy.position.set(cPts[k][0], cPts[k][1], zPos);
        dummy.updateMatrix();
        bInst.setMatrixAt(k, dummy.matrix);
        if (hInst) {
          dummy.position.set(cPts[k][0], cPts[k][1], zPos + 0.02);
          dummy.updateMatrix();
          hInst.setMatrixAt(k, dummy.matrix);
        }
      }
      bInst.instanceMatrix.needsUpdate = true;
      parent.add(bInst);
      if (hInst) {
        hInst.instanceMatrix.needsUpdate = true;
        parent.add(hInst);
      }
    }
  };

  const stageLeftWing = new THREE.Group();
  stageLeftWing.name = 'StageLeftApparatusWing';
  stageLeftWing.position.set(-5.55, 0, -1.75);
  stageLeftWing.rotation.y = 0.68;

  const riserFootlightMat = new THREE.MeshStandardMaterial({
    color: 0xfff3d1,
    emissive: 0xffc857,
    emissiveIntensity: 1.85,
    roughness: 0.16,
  });

  const leftDaisLower = createChamferedBox({
    width: 4.74,
    height: 0.08,
    depth: 2.34,
    cornerRadius: 0.14,
    material: walnutMat,
  });
  leftDaisLower.position.y = 0.04;
  const leftDais = createChamferedBox({
    width: 4.46,
    height: 0.13,
    depth: 2.08,
    cornerRadius: 0.12,
    material: walnutMat,
  });
  leftDais.position.y = 0.125;
  const leftDaisTrim = createChamferedBox({
    width: 4.82,
    height: 0.036,
    depth: 2.42,
    cornerRadius: 0.15,
    material: goldMat,
  });
  leftDaisTrim.position.y = 0.02;
  const leftDaisUpperTrim = createChamferedBox({
    width: 4.52,
    height: 0.03,
    depth: 2.14,
    cornerRadius: 0.13,
    material: goldMat,
  });
  leftDaisUpperTrim.position.y = 0.095;
  const leftFootlightBar = new THREE.Mesh(new THREE.BoxGeometry(3.86, 0.028, 0.04), riserFootlightMat);
  leftFootlightBar.position.set(0, 0.098, 1.07);
  stageLeftWing.add(leftDaisLower, leftDais, leftDaisTrim, leftDaisUpperTrim, leftFootlightBar);

  // Matching Turquoise-Enamel & Brushed-Chrome Apparatus Proscenium Arch + Chasing #11 Bulbs
  const leftArchHeader = createChamferedBox({
    width: 4.2,
    height: 0.52,
    depth: 0.28,
    cornerRadius: 0.12,
    material: peacockEnamelMat,
  });
  leftArchHeader.position.set(0, 3.08, -0.45);
  const leftArchChrome = createChamferedBox({
    width: 4.32,
    height: 0.58,
    depth: 0.22,
    cornerRadius: 0.14,
    material: aluminumMat,
  });
  leftArchChrome.position.set(0, 3.08, -0.48);
  for (const lx of [-2.02, 2.02] as const) {
    const col = createChamferedBox({
      width: 0.24,
      height: 2.95,
      depth: 0.26,
      cornerRadius: 0.06,
      material: peacockEnamelMat,
    });
    col.position.set(lx, 1.56, -0.45);
    stageLeftWing.add(col);
  }
  if (typeof document !== 'undefined') {
    const lac = document.createElement('canvas');
    lac.width = 1508; // Exact 9.425:1 match to PlaneGeometry(3.96, 0.42) = 9.429:1!
    lac.height = 160;
    const lctx = lac.getContext('2d');
    if (lctx) {
      const lGrad = lctx.createLinearGradient(0, 0, 0, 160);
      lGrad.addColorStop(0, '#1B7480');
      lGrad.addColorStop(1, '#104952');
      lctx.fillStyle = lGrad;
      lctx.fillRect(0, 0, 1508, 160);
      lctx.strokeStyle = '#FFD166';
      lctx.lineWidth = 8;
      lctx.strokeRect(10, 10, 1488, 140);
      lctx.fillStyle = '#FFE494';
      lctx.font = '900 58px "Jost", Arial, sans-serif';
      lctx.textAlign = 'center';
      lctx.textBaseline = 'middle';
      lctx.fillText('★  BIG WHEEL  ·  GREMLIN  ·  PLINKO  ★', 754, 82, 1420);
    }
    const laTex = new THREE.CanvasTexture(lac);
    laTex.colorSpace = THREE.SRGBColorSpace;
    laTex.anisotropy = 8;
    const laFace = new THREE.Mesh(
      new THREE.PlaneGeometry(3.96, 0.42),
      new THREE.MeshBasicMaterial({ map: laTex, toneMapped: false }),
    );
    laFace.position.set(0, 3.08, -0.3);
    stageLeftWing.add(laFace);
  }
  stageLeftWing.add(leftArchChrome, leftArchHeader);
  addChasingBulbsAlongHeader(stageLeftWing, 3.92, 3.08, 0.46, -0.29);

  // Physical 3D 20-Wedge Studio Big Wheel (`leftWingWheelRotor`) w/ Wedge Typography, Brass Pegs & Red Clapper!
  const leftWheelStand = new THREE.Group();
  leftWheelStand.name = 'LeftWing3DBigWheelGroup';
  leftWheelStand.position.set(0.96, 1.44, -0.1);
  const leftWingWheelRotor = new THREE.Group();
  let leftWheelBoostVel = 0;
  const wheelRimMesh = new THREE.Mesh(new THREE.TorusGeometry(0.96, 0.078, 16, 48), goldMat);
  leftWingWheelRotor.add(wheelRimMesh);
  // 20 Brass Flapper Pegs around the 3D Wheel Rim
  const wheelPegGeom = new THREE.CylinderGeometry(0.016, 0.016, 0.09, 8);
  wheelPegGeom.rotateX(Math.PI * 0.5);
  const wheelPegInst = new THREE.InstancedMesh(wheelPegGeom, aluminumMat, 20);
  const wpDummy = new THREE.Object3D();
  for (let p = 0; p < 20; p++) {
    const a = (p / 20) * Math.PI * 2;
    wpDummy.position.set(Math.cos(a) * 0.96, Math.sin(a) * 0.96, 0.06);
    wpDummy.updateMatrix();
    wheelPegInst.setMatrixAt(p, wpDummy.matrix);
  }
  wheelPegInst.instanceMatrix.needsUpdate = true;
  leftWingWheelRotor.add(wheelPegInst);

  let wheelDiscTex: THREE.CanvasTexture | null = null;
  if (typeof document !== 'undefined') {
    const wc = document.createElement('canvas');
    wc.width = 1024;
    wc.height = 1024;
    const wctx = wc.getContext('2d');
    if (wctx) {
      const cx = 512;
      const cy = 512;
      const outerR = 496;
      const cols = [
        ['#00A9BA', '#007B88'],
        ['#F7B733', '#D48208'],
        ['#EC4483', '#B01E56'],
        ['#FF7747', '#C94114'],
        ['#2664DA', '#143D94'],
        ['#1DB954', '#0E7D36'],
        ['#7A4426', '#4A2512'],
      ] as const;
      const labels = [
        '$1,000', '$350', '2×', '$500', 'SPIN',
        '$750', 'STEAL', '$350', 'ZONK', '$500',
        '$1,000', '$250', '2×', '$750', 'SPIN',
        '$500', 'STEAL', '$350', 'ZONK', '$500',
      ];
      for (let w = 0; w < 20; w++) {
        const a0 = (w / 20) * Math.PI * 2;
        const a1 = ((w + 1) / 20) * Math.PI * 2;
        const aMid = (a0 + a1) * 0.5;
        const isGrand = labels[w] === '$1,000';
        const pair = isGrand ? (['#FFE27A', '#C88408'] as const) : cols[w % cols.length];
        const segGrad = wctx.createRadialGradient(cx, cy, 110, cx, cy, outerR);
        segGrad.addColorStop(0, pair[0]);
        segGrad.addColorStop(0.68, pair[0]);
        segGrad.addColorStop(1, pair[1]);

        wctx.beginPath();
        wctx.moveTo(cx, cy);
        wctx.arc(cx, cy, outerR, a0, a1);
        wctx.closePath();
        wctx.fillStyle = segGrad;
        wctx.fill();

        // Gilded double spoke borders
        wctx.strokeStyle = '#6A3D06';
        wctx.lineWidth = 8;
        wctx.stroke();
        wctx.strokeStyle = '#FFD875';
        wctx.lineWidth = 3.5;
        wctx.stroke();

        // Painted brass peg drop shadow on outer spoke joint
        const pegX = cx + Math.cos(a0) * 484;
        const pegY = cy + Math.sin(a0) * 484;
        wctx.fillStyle = 'rgba(20, 10, 4, 0.45)';
        wctx.beginPath();
        wctx.arc(pegX + 4, pegY + 5, 13, 0, Math.PI * 2);
        wctx.fill();

        // Crisp 1966 geometric wedge typography
        wctx.save();
        wctx.translate(cx, cy);
        const normAngle = ((aMid % (Math.PI * 2)) + Math.PI * 2) % (Math.PI * 2);
        const isLeftHalf = normAngle > Math.PI * 0.5 && normAngle < Math.PI * 1.5;
        wctx.rotate(isLeftHalf ? aMid + Math.PI : aMid);
        wctx.font = '900 40px "Jost", Arial, sans-serif';
        wctx.textAlign = isLeftHalf ? 'left' : 'right';
        wctx.textBaseline = 'middle';
        const labelX = isLeftHalf ? -448 : 448;
        wctx.lineWidth = 5;
        wctx.strokeStyle = isGrand ? 'rgba(255, 250, 230, 0.55)' : 'rgba(20, 12, 8, 0.65)';
        wctx.strokeText(labels[w], labelX, 0);
        wctx.fillStyle = isGrand ? '#241205' : '#FFFDF7';
        wctx.fillText(labels[w], labelX, 0);
        wctx.restore();
      }

      // Outer gilded rim ring + subtle radial metallic clearcoat sheen
      wctx.beginPath();
      wctx.arc(cx, cy, outerR - 6, 0, Math.PI * 2);
      wctx.strokeStyle = '#FFE48F';
      wctx.lineWidth = 6;
      wctx.stroke();

      const sheenGrad = wctx.createRadialGradient(cx - 110, cy - 120, 30, cx, cy, outerR);
      sheenGrad.addColorStop(0, 'rgba(255, 252, 240, 0.24)');
      sheenGrad.addColorStop(0.45, 'rgba(255, 252, 240, 0.05)');
      sheenGrad.addColorStop(1, 'rgba(20, 10, 4, 0.14)');
      wctx.fillStyle = sheenGrad;
      wctx.beginPath();
      wctx.arc(cx, cy, outerR, 0, Math.PI * 2);
      wctx.fill();
    }
    const wTex = new THREE.CanvasTexture(wc);
    wTex.colorSpace = THREE.SRGBColorSpace;
    wTex.anisotropy = 8;
    wheelDiscTex = wTex;
    const wDiscMat = new THREE.MeshPhysicalMaterial({
      map: wTex,
      emissive: 0xffffff,
      emissiveMap: wTex,
      emissiveIntensity: 0.44,
      clearcoat: 0.92,
      clearcoatRoughness: 0.14,
      roughness: 0.24,
      metalness: 0.18,
      envMap,
      envMapIntensity: 1.18,
      side: THREE.DoubleSide,
    });
    const wDisc = new THREE.Mesh(new THREE.CircleGeometry(0.92, 64), wDiscMat);
    wDisc.position.z = 0.02;
    leftWingWheelRotor.add(wDisc);

    // Sculpted 3D Brass Starburst Center Hub (layered medallion + starburst rays + center cap nut)
    const wheelHubGroup = new THREE.Group();
    wheelHubGroup.name = 'BigWheel3DBrassStarburstHub';
    wheelHubGroup.position.set(0, 0, 0.032);
    const hubBacking = createFilletedShaft({
      radius: 0.22,
      topRadius: 0.2,
      height: 0.044,
      anglageBevel: 0.012,
      radialSegments: 32,
      centered: true,
      material: goldMat,
      castShadow: false,
    });
    hubBacking.rotation.x = Math.PI * 0.5;
    const hubCollar = new THREE.Mesh(
      new THREE.TorusGeometry(0.185, 0.016, 12, 32),
      walnutMat,
    );
    hubCollar.position.z = 0.018;
    const hubStarburst = createMidCenturyStarburst({
      radius: 0.21,
      rays: 10,
      depth: 0.042,
      primaryMat: goldMat,
      accentMat: aluminumMat,
      bulbMat: goldVelvetMat,
      name: 'BigWheelCenterStarburst',
    });
    hubStarburst.position.z = 0.026;
    const hubCapNut = createFilletedShaft({
      radius: 0.048,
      topRadius: 0.036,
      height: 0.044,
      radialSegments: 6,
      centered: true,
      material: goldMat,
      castShadow: false,
    });
    hubCapNut.rotation.x = Math.PI * 0.5;
    hubCapNut.position.z = 0.056;
    const hubJewelStud = createTurnedOrb({
      radius: 0.026,
      radialSegments: 16,
      material: goldVelvetMat,
      castShadow: false,
    });
    hubJewelStud.position.z = 0.078;
    wheelHubGroup.add(hubBacking, hubCollar, hubStarburst, hubCapNut, hubJewelStud);
    leftWingWheelRotor.add(wheelHubGroup);
  }
  // Top crimson leather pointer clapper above the 3D wheel
  const clapperHousing = createChamferedBox({
    width: 0.16,
    height: 0.22,
    depth: 0.12,
    cornerRadius: 0.04,
    material: ceriseVelvetMat,
  });
  clapperHousing.position.set(0, 1.04, 0.06);
  leftWheelStand.add(clapperHousing);

  for (const sx of [-1.02, 1.02] as const) {
    const stanchion = createChamferedBox({
      width: 0.13,
      height: 1.48,
      depth: 0.26,
      cornerRadius: 0.04,
      material: aluminumMat,
    });
    stanchion.position.set(sx, -0.62, 0);
    leftWheelStand.add(stanchion);
  }
  leftWheelStand.add(leftWingWheelRotor);
  stageLeftWing.add(leftWheelStand);

  // Physical 3D 12-Square `4x4` Perimeter Gremlin Light-Board around a `2x2` Curved Color CRT!
  const leftGremlinRig = new THREE.Group();
  leftGremlinRig.name = 'LeftWing3DGremlinGroup';
  const gremlinBoard3D = createChamferedBox({
    width: 1.42,
    height: 1.48,
    depth: 0.22,
    cornerRadius: 0.08,
    material: walnutMat,
  });
  gremlinBoard3D.position.set(-1.12, 1.72, -0.22);
  const gremlinChromeBezel = createChamferedBox({
    width: 1.48,
    height: 1.54,
    depth: 0.18,
    cornerRadius: 0.09,
    material: aluminumMat,
  });
  gremlinChromeBezel.position.set(-1.12, 1.72, -0.25);
  const gremlinCenterCrt = createChamferedBox({
    width: 0.56,
    height: 0.56,
    depth: 0.08,
    cornerRadius: 0.06,
    material: new THREE.MeshPhysicalMaterial({
      color: 0x0e6b75,
      emissive: 0x19bfd0,
      emissiveIntensity: 0.65,
      roughness: 0.12,
      clearcoat: 1.0,
    }),
  });
  gremlinCenterCrt.position.set(-1.12, 1.72, -0.1);
  if (typeof document !== 'undefined') {
    const gcrt = document.createElement('canvas');
    gcrt.width = 256;
    gcrt.height = 256;
    const gctx = gcrt.getContext('2d');
    if (gctx) {
      gctx.fillStyle = '#114A54';
      gctx.fillRect(0, 0, 256, 256);
      gctx.strokeStyle = '#FFD166';
      gctx.lineWidth = 8;
      gctx.strokeRect(10, 10, 236, 236);
      gctx.fillStyle = '#FFE48F';
      gctx.font = '900 30px "Jost", Arial, sans-serif';
      gctx.textAlign = 'center';
      gctx.fillText('PRESS', 128, 92);
      gctx.fillText('YOUR LUCK', 128, 134);
      gctx.fillStyle = '#FF6738';
      gctx.font = '900 34px "Jost", Arial, sans-serif';
      gctx.fillText('★ LIVE ★', 128, 188);
    }
    const gcrtTex = new THREE.CanvasTexture(gcrt);
    gcrtTex.colorSpace = THREE.SRGBColorSpace;
    const gcrtFace = new THREE.Mesh(
      new THREE.PlaneGeometry(0.5, 0.5),
      new THREE.MeshBasicMaterial({ map: gcrtTex, toneMapped: false }),
    );
    gcrtFace.position.set(-1.12, 1.72, -0.055);
    leftGremlinRig.add(gcrtFace);
  }
  leftGremlinRig.add(gremlinChromeBezel, gremlinBoard3D, gremlinCenterCrt);

  const gremlinSquareMats: THREE.MeshStandardMaterial[] = [];
  const gColors = [0x00b4c8, 0xf4a91f, 0xe63b7a, 0xff6738];
  const gLabels = ['+$250', '+1 SPIN', 'ZONK!', '+$500', '+$200', 'STEAL', 'ZONK!', '+$250', '+1 SPIN', '+$150', 'ZONK!', '+$300'];
  const gSqGeom = new THREE.PlaneGeometry(0.27, 0.27);
  const perimeterGrid: Array<[number, number]> = [
    [0, 3], [1, 3], [2, 3], [3, 3],
    [3, 2], [3, 1],
    [3, 0], [2, 0], [1, 0], [0, 0],
    [0, 1], [0, 2],
  ];
  for (let gi = 0; gi < perimeterGrid.length; gi++) {
    const [col, row] = perimeterGrid[gi];
    let sqTex: THREE.CanvasTexture | undefined;
    if (typeof document !== 'undefined') {
      const sc = document.createElement('canvas');
      sc.width = 128;
      sc.height = 128;
      const sctx = sc.getContext('2d');
      if (sctx) {
        const isZonk = gLabels[gi] === 'ZONK!';
        sctx.fillStyle = isZonk ? '#4A1832' : ['#008B94', '#D99218', '#C82B68', '#D95326'][gi % 4];
        sctx.fillRect(0, 0, 128, 128);
        sctx.strokeStyle = '#FFF7E6';
        sctx.lineWidth = 6;
        sctx.strokeRect(5, 5, 118, 118);
        sctx.fillStyle = isZonk ? '#FFD166' : '#FFFDF7';
        sctx.font = '900 28px "Jost", Arial, sans-serif';
        sctx.textAlign = 'center';
        sctx.textBaseline = 'middle';
        sctx.fillText(gLabels[gi], 64, 66, 108);
      }
      sqTex = new THREE.CanvasTexture(sc);
      sqTex.colorSpace = THREE.SRGBColorSpace;
    }
    const gm = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      map: sqTex,
      emissive: gColors[gi % 4],
      emissiveIntensity: 0.55,
      roughness: 0.2,
    });
    const gx = -1.12 + (col - 1.5) * 0.31;
    const gy = 1.72 + (row - 1.5) * 0.31;
    const sq = new THREE.Mesh(gSqGeom, gm);
    sq.position.set(gx, gy, -0.095);
    leftGremlinRig.add(sq);
    gremlinSquareMats.push(gm);
  }
  stageLeftWing.add(leftGremlinRig);

  // Physical 5-Lane Brass-Peg Starburst Plinko Drop Board below Gremlin w/ Colored Prize Buckets!
  const leftPlinkoRig = new THREE.Group();
  leftPlinkoRig.name = 'LeftWing3DPlinkoGroup';
  const plinkoBoard3D = createChamferedBox({
    width: 1.32,
    height: 0.78,
    depth: 0.16,
    cornerRadius: 0.06,
    material: peacockEnamelMat,
  });
  plinkoBoard3D.position.set(-1.12, 0.56, -0.1);
  plinkoBoard3D.rotation.x = -0.16;
  leftPlinkoRig.add(plinkoBoard3D);
  if (typeof document !== 'undefined') {
    const pbc = document.createElement('canvas');
    pbc.width = 512;
    pbc.height = 282; // Exact 1.816:1 match to PlaneGeometry(1.2, 0.66) = 1.818:1!
    const pbctx = pbc.getContext('2d');
    if (pbctx) {
      pbctx.fillStyle = '#F7EEDB';
      pbctx.fillRect(0, 0, 512, 282);
      pbctx.strokeStyle = '#D9A441';
      pbctx.lineWidth = 10;
      pbctx.strokeRect(6, 6, 500, 270);
      const bCols = ['#008B94', '#EDE0C4', '#E6397A', '#EDE0C4', '#008B94'];
      const bTxt = ['$400', '$225', '$1K', '$225', '$400'];
      for (let b = 0; b < 5; b++) {
        const bx = 14 + b * 97;
        pbctx.fillStyle = bCols[b];
        pbctx.fillRect(bx, 208, 91, 58);
        pbctx.fillStyle = b === 2 || b === 0 || b === 4 ? '#FFFDF7' : '#141B29';
        pbctx.font = '900 24px "Jost", Arial, sans-serif';
        pbctx.textAlign = 'center';
        pbctx.fillText(bTxt[b], bx + 45, 245);
      }
    }
    const pbTex = new THREE.CanvasTexture(pbc);
    pbTex.colorSpace = THREE.SRGBColorSpace;
    const pbFace = new THREE.Mesh(
      new THREE.PlaneGeometry(1.2, 0.66),
      new THREE.MeshBasicMaterial({ map: pbTex, toneMapped: false }),
    );
    pbFace.position.set(-1.12, 0.57, -0.01);
    pbFace.rotation.x = -0.16;
    leftPlinkoRig.add(pbFace);
  }
  const pegGeom = new THREE.CylinderGeometry(0.016, 0.016, 0.06, 8);
  pegGeom.rotateX(Math.PI * 0.5);
  const pegInst = new THREE.InstancedMesh(pegGeom, goldMat, 15);
  const pegDummy = new THREE.Object3D();
  let pegIdx = 0;
  for (let pr = 0; pr < 3; pr++) {
    for (let pc = 0; pc < 5; pc++) {
      pegDummy.position.set(-1.12 + (pc - 2) * 0.21 + (pr % 2) * 0.06, 0.46 + pr * 0.14, 0.02);
      pegDummy.updateMatrix();
      pegInst.setMatrixAt(pegIdx++, pegDummy.matrix);
    }
  }
  pegInst.instanceMatrix.needsUpdate = true;
  leftPlinkoRig.add(pegInst);
  stageLeftWing.add(leftPlinkoRig);
  unifiedStudioGroup.add(stageLeftWing);

  // --------------------------------------------------------------------------
  // 2E) STAGE-RIGHT SHOWCASE WING (`x = +5.55m, z = -1.75m`, yaw `-0.68 rad`)
  //     3D Velvet Mystery Curtains `1 · 2 · 3` + Revolving Walnut/Brass Turntable + `SHOWROOM` Arch!
  // --------------------------------------------------------------------------
  const stageRightWing = new THREE.Group();
  stageRightWing.name = 'StageRightShowcaseWing';
  stageRightWing.position.set(5.55, 0, -1.75);
  stageRightWing.rotation.y = -0.68;

  const rightDaisLower = createChamferedBox({
    width: 4.94,
    height: 0.08,
    depth: 2.44,
    cornerRadius: 0.14,
    material: walnutMat,
  });
  rightDaisLower.position.y = 0.04;
  const rightDais = createChamferedBox({
    width: 4.66,
    height: 0.13,
    depth: 2.16,
    cornerRadius: 0.12,
    material: walnutMat,
  });
  rightDais.position.y = 0.125;
  const rightDaisTrim = createChamferedBox({
    width: 5.02,
    height: 0.036,
    depth: 2.52,
    cornerRadius: 0.15,
    material: goldMat,
  });
  rightDaisTrim.position.y = 0.02;
  const rightDaisUpperTrim = createChamferedBox({
    width: 4.72,
    height: 0.03,
    depth: 2.22,
    cornerRadius: 0.13,
    material: goldMat,
  });
  rightDaisUpperTrim.position.y = 0.095;
  const rightFootlightBar = new THREE.Mesh(
    new THREE.BoxGeometry(4.06, 0.028, 0.04),
    riserFootlightMat,
  );
  rightFootlightBar.position.set(0, 0.098, 1.11);
  stageRightWing.add(rightDaisLower, rightDais, rightDaisTrim, rightDaisUpperTrim, rightFootlightBar);

  const rightArchHeader = createChamferedBox({
    width: 4.44,
    height: 0.54,
    depth: 0.28,
    cornerRadius: 0.12,
    material: peacockEnamelMat,
  });
  rightArchHeader.position.set(0, 3.12, -0.52);
  const rightArchChrome = createChamferedBox({
    width: 4.56,
    height: 0.6,
    depth: 0.22,
    cornerRadius: 0.14,
    material: aluminumMat,
  });
  rightArchChrome.position.set(0, 3.12, -0.55);
  for (const rx of [-2.12, 2.12] as const) {
    const col = createChamferedBox({
      width: 0.24,
      height: 2.98,
      depth: 0.26,
      cornerRadius: 0.06,
      material: peacockEnamelMat,
    });
    col.position.set(rx, 1.58, -0.52);
    stageRightWing.add(col);
  }
  if (typeof document !== 'undefined') {
    const rac = document.createElement('canvas');
    rac.width = 1592; // Exact 9.950:1 match to PlaneGeometry(4.18, 0.42) = 9.952:1!
    rac.height = 160;
    const rctx = rac.getContext('2d');
    if (rctx) {
      const rGrad = rctx.createLinearGradient(0, 0, 0, 160);
      rGrad.addColorStop(0, '#1B7480');
      rGrad.addColorStop(1, '#104952');
      rctx.fillStyle = rGrad;
      rctx.fillRect(0, 0, 1592, 160);
      rctx.strokeStyle = '#FFD166';
      rctx.lineWidth = 8;
      rctx.strokeRect(10, 10, 1572, 140);
      rctx.fillStyle = '#FFE494';
      rctx.font = '900 58px "Jost", Arial, sans-serif';
      rctx.textAlign = 'center';
      rctx.textBaseline = 'middle';
      rctx.fillText('★  SHOWROOM  ·  CURTAINS 1 · 2 · 3  ★', 796, 82, 1500);
    }
    const raTex = new THREE.CanvasTexture(rac);
    raTex.colorSpace = THREE.SRGBColorSpace;
    raTex.anisotropy = 8;
    const raFace = new THREE.Mesh(
      new THREE.PlaneGeometry(4.18, 0.42),
      new THREE.MeshBasicMaterial({ map: raTex, toneMapped: false }),
    );
    raFace.position.set(0, 3.12, -0.36);
    stageRightWing.add(raFace);
  }
  stageRightWing.add(rightArchChrome, rightArchHeader);
  addChasingBulbsAlongHeader(stageRightWing, 4.14, 3.12, 0.48, -0.35);

  // Three Physical 3D Pleated Velvet Mystery Curtains (#1 Cerise, #2 Harvest Gold, #3 Peacock Teal)
  // w/ Bunching Pleats, Swaying Gold Rope Tassels, Rising Brass Spotlight Iris & Floating Dust Motes!
  const rightCurtainsGroup = new THREE.Group();
  rightCurtainsGroup.name = 'RightWing3DCurtainsGroup';
  const curtainSpecs = [
    { x: -1.38, mat: ceriseVelvetMat, num: '1', badgeHex: '#B81F48', irisHex: 0xffd578 },
    { x: 0, mat: goldVelvetMat, num: '2', badgeHex: '#B8740A', irisHex: 0xffe694 },
    { x: 1.38, mat: tealVelvetMat, num: '3', badgeHex: '#0F6C76', irisHex: 0x7ef2ff },
  ] as const;

  interface CurtainFoldTrackV14 {
    readonly mesh: THREE.Mesh;
    readonly side: -1 | 1;
    readonly baseX: number;
    readonly baseZ: number;
    readonly normFromSeam: number;
  }
  interface CurtainBayRigV14 {
    readonly bayIdx: number;
    readonly folds: CurtainFoldTrackV14[];
    readonly leftTasselPivot: THREE.Group;
    readonly rightTasselPivot: THREE.Group;
    readonly medallionGroup: THREE.Group | null;
    readonly irisMat: THREE.MeshBasicMaterial;
    readonly irisMesh: THREE.Mesh;
    readonly floorIrisMat: THREE.MeshBasicMaterial;
    readonly floorIrisMesh: THREE.Mesh;
  }
  const rightCurtainBays: CurtainBayRigV14[] = [];
  const curtainIrisTex = createFloorLightPoolTexture(
    'rgba(255, 240, 188, 0.92)',
    'rgba(255, 206, 102, 0.28)',
  );

  const foldGeom = new THREE.CylinderGeometry(0.068, 0.082, 2.68, 14);
  const scallopGeom = new THREE.SphereGeometry(0.062, 10, 8);
  const tasselCordGeom = new THREE.TorusGeometry(0.11, 0.012, 8, 18, Math.PI * 0.85);
  const tasselBellGeom = new THREE.CylinderGeometry(0.014, 0.044, 0.19, 10);

  for (let bayIdx = 0; bayIdx < curtainSpecs.length; bayIdx++) {
    const cs = curtainSpecs[bayIdx];
    const cBay = new THREE.Group();
    cBay.position.set(cs.x, 0.16, -0.55);

    const irisMat = new THREE.MeshBasicMaterial({
      color: cs.irisHex,
      map: curtainIrisTex,
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      toneMapped: false,
    });
    const irisMesh = new THREE.Mesh(new THREE.PlaneGeometry(1.18, 2.42), irisMat);
    irisMesh.position.set(0, 1.24, -0.14);
    irisMesh.renderOrder = 4;
    cBay.add(irisMesh);

    const floorIrisMat = new THREE.MeshBasicMaterial({
      color: 0xffd56b,
      map: curtainIrisTex,
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      toneMapped: false,
    });
    const floorIrisMesh = new THREE.Mesh(new THREE.PlaneGeometry(1.32, 1.18), floorIrisMat);
    floorIrisMesh.rotation.x = -Math.PI * 0.5;
    floorIrisMesh.position.set(0, 0.03, 0.24);
    floorIrisMesh.renderOrder = 4;
    cBay.add(floorIrisMesh);

    const folds: CurtainFoldTrackV14[] = [];
    for (const side of [-1, 1] as const) {
      for (let k = 0; k < 5; k++) {
        const normFromSeam = k / 4;
        const baseX = side * (0.056 + k * 0.114);
        const baseZ = (k % 2) * 0.038;
        const fMesh = new THREE.Mesh(foldGeom, cs.mat);
        fMesh.position.set(baseX, 1.34, baseZ);
        fMesh.scale.set(1.0, 1.0, 0.84);
        cBay.add(fMesh);
        folds.push({ mesh: fMesh, side, baseX, baseZ, normFromSeam });
      }
    }

    const buildTasselSide = (side: -1 | 1): THREE.Group => {
      const pivot = new THREE.Group();
      pivot.position.set(side * 0.48, 1.54, 0.13);
      const cord = new THREE.Mesh(tasselCordGeom, goldMat);
      cord.rotation.z = side < 0 ? 0.55 : -0.55;
      cord.position.set(-side * 0.06, 0.04, 0);
      const collar = new THREE.Mesh(new THREE.SphereGeometry(0.03, 10, 8), goldMat);
      collar.position.set(0, -0.02, 0.02);
      const bell = new THREE.Mesh(tasselBellGeom, goldMat);
      bell.position.set(0, -0.12, 0.02);
      pivot.add(cord, collar, bell);
      cBay.add(pivot);
      return pivot;
    };
    const leftTasselPivot = buildTasselSide(-1);
    const rightTasselPivot = buildTasselSide(1);

    const valance = createChamferedBox({
      width: 1.24,
      height: 0.22,
      depth: 0.28,
      cornerRadius: 0.05,
      material: walnutMat,
    });
    valance.position.set(0, 2.68, 0.03);
    const valanceTrim = createChamferedBox({
      width: 1.28,
      height: 0.06,
      depth: 0.3,
      cornerRadius: 0.03,
      material: goldMat,
    });
    valanceTrim.position.set(0, 2.55, 0.04);
    for (let sc = -4; sc <= 4; sc++) {
      const tassel = new THREE.Mesh(scallopGeom, goldMat);
      tassel.position.set(sc * 0.135, 2.49, 0.14);
      tassel.scale.set(1.0, 1.25, 0.55);
      cBay.add(tassel);
    }
    cBay.add(valance, valanceTrim);

    let medallionGroup: THREE.Group | null = null;
    if (typeof document !== 'undefined') {
      const nc = document.createElement('canvas');
      nc.width = 128;
      nc.height = 128;
      const nctx = nc.getContext('2d');
      if (nctx) {
        nctx.fillStyle = '#FFF7E6';
        nctx.beginPath();
        nctx.arc(64, 64, 58, 0, Math.PI * 2);
        nctx.fill();
        nctx.strokeStyle = '#D9A441';
        nctx.lineWidth = 10;
        nctx.stroke();
        nctx.fillStyle = cs.badgeHex;
        nctx.font = '900 68px "Caprasimo", "Jost", Georgia, serif';
        nctx.textAlign = 'center';
        nctx.textBaseline = 'middle';
        nctx.fillText(cs.num, 64, 68);
      }
      const nTex = new THREE.CanvasTexture(nc);
      nTex.colorSpace = THREE.SRGBColorSpace;
      medallionGroup = new THREE.Group();
      medallionGroup.position.set(0, 1.56, 0.16);
      const bezelRing = new THREE.Mesh(new THREE.TorusGeometry(0.225, 0.022, 10, 28), goldMat);
      const nDisc = new THREE.Mesh(
        new THREE.CircleGeometry(0.21, 28),
        new THREE.MeshBasicMaterial({ map: nTex, toneMapped: false }),
      );
      nDisc.position.z = 0.012;
      medallionGroup.add(bezelRing, nDisc);
      cBay.add(medallionGroup);
    }

    rightCurtainsGroup.add(cBay);
    rightCurtainBays.push({
      bayIdx,
      folds,
      leftTasselPivot,
      rightTasselPivot,
      medallionGroup,
      irisMat,
      irisMesh,
      floorIrisMat,
      floorIrisMesh,
    });
  }

  // Floating 3D Dust Motes inside Stage-Right Curtain Showcase Bays
  const curtainMoteCount = 42;
  const curtainMotePositions = new Float32Array(curtainMoteCount * 3);
  const curtainMoteSeeds = new Float32Array(curtainMoteCount * 3);
  for (let m = 0; m < curtainMoteCount; m++) {
    const bayX = curtainSpecs[m % 3].x;
    const rx = ((Math.sin(m * 12.9898) * 43758.5453) % 1 + 1) % 1;
    const ry = ((Math.sin(m * 78.233) * 43758.5453) % 1 + 1) % 1;
    const rz = ((Math.sin(m * 39.425) * 43758.5453) % 1 + 1) % 1;
    curtainMoteSeeds[m * 3 + 0] = bayX + (rx - 0.5) * 0.95;
    curtainMoteSeeds[m * 3 + 1] = 0.35 + ry * 2.1;
    curtainMoteSeeds[m * 3 + 2] = -0.52 + (rz - 0.5) * 0.36;
    curtainMotePositions[m * 3 + 0] = curtainMoteSeeds[m * 3 + 0];
    curtainMotePositions[m * 3 + 1] = curtainMoteSeeds[m * 3 + 1];
    curtainMotePositions[m * 3 + 2] = curtainMoteSeeds[m * 3 + 2];
  }
  const curtainMoteGeom = new THREE.BufferGeometry();
  curtainMoteGeom.setAttribute('position', new THREE.BufferAttribute(curtainMotePositions, 3));
  const curtainMoteMat = new THREE.PointsMaterial({
    color: 0xffe49c,
    map: wingBulbHaloTex ?? curtainIrisTex,
    size: 0.085,
    transparent: true,
    opacity: 0,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    toneMapped: false,
  });
  const curtainDustPoints = new THREE.Points(curtainMoteGeom, curtainMoteMat);
  curtainDustPoints.renderOrder = 5;
  curtainDustPoints.visible = false;
  rightCurtainsGroup.add(curtainDustPoints);

  const rightCurtainAnimState = {
    active: false,
    elapsedMs: 0,
    peekMs: 350,
    durationMs: 1400,
    targetBays: new Set<number>(),
    bayOpenAmt: [0, 0, 0] as [number, number, number],
  };

  const applyRightCurtainBayPose = (bayIdx: number, openAmt: number, elapsedSec: number): void => {
    const bay = rightCurtainBays[bayIdx];
    if (!bay) return;
    const clamped = THREE.MathUtils.clamp(openAmt, 0, 1);
    for (let i = 0; i < bay.folds.length; i++) {
      const f = bay.folds[i];
      const localProgress = THREE.MathUtils.clamp((clamped - f.normFromSeam * 0.1) / 0.9, 0, 1);
      const gatherX = f.side * (0.37 + f.normFromSeam * 0.18);
      f.mesh.position.x = THREE.MathUtils.lerp(f.baseX, gatherX, localProgress);
      f.mesh.position.z = f.baseZ + localProgress * 0.03 * (1 - f.normFromSeam);
      f.mesh.scale.x = 1.0 - localProgress * 0.36;
      f.mesh.scale.z = 0.84 + localProgress * 0.42;
      const sway = reducedMotionMode
        ? 0
        : f.side * localProgress * (1 - localProgress) * 0.095;
      f.mesh.rotation.z = sway;
    }

    const tasselSwing = reducedMotionMode
      ? 0
      : Math.sin(elapsedSec * 5.2 + bayIdx * 1.3) * 0.06 * clamped +
        clamped * (1 - clamped) * 0.36;
    bay.leftTasselPivot.position.x = THREE.MathUtils.lerp(-0.48, -0.56, clamped);
    bay.rightTasselPivot.position.x = THREE.MathUtils.lerp(0.48, 0.56, clamped);
    bay.leftTasselPivot.rotation.z = -tasselSwing - clamped * 0.12;
    bay.rightTasselPivot.rotation.z = tasselSwing + clamped * 0.12;

    if (bay.medallionGroup) {
      bay.medallionGroup.position.y = THREE.MathUtils.lerp(1.56, 2.38, clamped);
      const ms = THREE.MathUtils.lerp(1.0, 0.68, clamped);
      bay.medallionGroup.scale.setScalar(ms);
    }

    const irisGlow = clamped > 0.02 ? Math.pow(clamped, 0.72) : 0;
    bay.irisMat.opacity = irisGlow * 0.58 * apertureDimFactor;
    const irisScale = 0.48 + irisGlow * 0.68;
    bay.irisMesh.scale.set(irisScale, 0.62 + irisGlow * 0.44, 1);
    bay.floorIrisMat.opacity = irisGlow * 0.44 * apertureDimFactor;
    bay.floorIrisMesh.scale.set(irisScale, irisScale, 1);
  };

  stageRightWing.add(rightCurtainsGroup);

  // Motorized Walnut & Brushed-Brass Revolving Prize Turntable (`rightWingTurntable`)
  const rightWingTurntable = new THREE.Group();
  rightWingTurntable.position.set(0, 0.22, 0.42);
  const ttBrassRim = createFilletedShaft({ radius: 0.92, height: 0.11, material: goldMat });
  const ttWalnutTop = createFilletedShaft({ radius: 0.84, height: 0.05, material: walnutMat });
  ttWalnutTop.position.y = 0.09;
  const ttCrownStar = createMidCenturyStarburst({
    radius: 0.42,
    rays: 12,
    depth: 0.05,
    primaryMat: goldMat,
    accentMat: aluminumMat,
    bulbMat: goldVelvetMat,
  });
  ttCrownStar.position.set(0, 0.56, 0);
  rightWingTurntable.add(ttBrassRim, ttWalnutTop, ttCrownStar);
  stageRightWing.add(rightWingTurntable);
  unifiedStudioGroup.add(stageRightWing);

  // --------------------------------------------------------------------------
  // 2F) Continuous Coiled Black Broadcast Floor Cables Connecting Center Tote to Both Wings!
  // --------------------------------------------------------------------------
  for (const side of [-1, 1] as const) {
    const floorCableCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(side * 1.35, 0.032, 0.22),
      new THREE.Vector3(side * 2.15, 0.026, 0.68),
      new THREE.Vector3(side * 2.95, 0.026, 0.42),
      new THREE.Vector3(side * 3.85, 0.026, -0.28),
      new THREE.Vector3(side * 4.95, 0.028, -1.15),
    ]);
    const cableMesh = new THREE.Mesh(
      new THREE.TubeGeometry(floorCableCurve, 36, 0.028, 10, false),
      studioCableMat,
    );
    cableMesh.castShadow = true;
    cableMesh.receiveShadow = true;
    unifiedStudioGroup.add(cableMesh);

    // Extra coiled cable loop right beside the Upright Tote Cabinet plinth (matching studio floor detail!)
    const coilLoop = new THREE.Mesh(
      new THREE.TorusGeometry(0.32, 0.022, 8, 28),
      studioCableMat,
    );
    coilLoop.rotation.x = Math.PI * 0.5;
    coilLoop.scale.set(1.35, 0.78, 1.0);
    coilLoop.position.set(side * 2.18, 0.024, 0.54);
    unifiedStudioGroup.add(coilLoop);
  }

  // --------------------------------------------------------------------------
  // 2G) Colossal 3D Sculpted `WORLD'S SMARTEST` Hero Marquee (`WorldSmartest3DHeroMarquee`)
  //     Suspended over Center Stage during Start Screen `HUB` Establishing Shot;
  //     hoists cleanly into the studio fly-loft when camera cranes in to `BOARD_SELECT`!
  // --------------------------------------------------------------------------
  const hero3DMarqueeGroup = new THREE.Group();
  hero3DMarqueeGroup.name = 'WorldSmartest3DHeroMarquee';
  hero3DMarqueeGroup.position.set(0, 3.55, -0.55);
  hero3DMarqueeGroup.visible = false;

  // Twin subtle dark gunmetal fly-loft rigging cables (zero bright white stripes!)
  const riggingWireMat = new THREE.MeshStandardMaterial({
    color: 0x252c35,
    emissive: 0x000000,
    emissiveIntensity: 0,
    roughness: 0.78,
    metalness: 0.22,
  });
  for (const fx of [-1.75, 1.75] as const) {
    const flyCable = new THREE.Mesh(
      new THREE.CylinderGeometry(0.015, 0.015, 4.2, 10),
      riggingWireMat,
    );
    flyCable.position.set(fx, 2.4, -0.08);
    hero3DMarqueeGroup.add(flyCable);
  }

  // Sculpted 3D Multi-Ring Polychrome Sunburst Crown + Gold 5-Point Stars behind the 3D Marquee
  const sunburstCrownRim = new THREE.Mesh(
    new THREE.TorusGeometry(1.62, 0.055, 14, 48, Math.PI),
    goldMat,
  );
  sunburstCrownRim.position.set(0, 0.42, -0.17);
  hero3DMarqueeGroup.add(sunburstCrownRim);

  const fanCrestColors = [0x00a5b5, 0xf4a91f, 0xff6738, 0xe63b7a, 0x1e56c5];
  const rayBladeGeom = createChamferedBox({
    width: 0.22,
    height: 1.48,
    depth: 0.075,
    cornerRadius: 0.04,
    material: goldMat,
    castShadow: false,
  });
  for (let r = -7; r <= 7; r++) {
    const ang = r * 0.175;
    const rMat = new THREE.MeshStandardMaterial({
      color: fanCrestColors[Math.abs(r) % fanCrestColors.length],
      emissive: fanCrestColors[Math.abs(r) % fanCrestColors.length],
      emissiveIntensity: 0.72,
      roughness: 0.22,
      metalness: 0.35,
    });
    const ray = new THREE.Mesh(rayBladeGeom.geometry, rMat);
    ray.position.set(Math.sin(ang) * 1.48, Math.cos(ang) * 0.68 + 0.2, -0.22);
    ray.rotation.z = -ang;
    hero3DMarqueeGroup.add(ray);
  }
  for (const [sx, sy, sr] of [
    [-2.05, 0.96, 0.22],
    [-1.42, 1.18, 0.18],
    [0, 1.32, 0.24],
    [1.42, 1.18, 0.18],
    [2.05, 0.96, 0.22],
  ] as const) {
    const star = createMidCenturyStarburst({
      radius: sr,
      rays: 5,
      depth: 0.05,
      primaryMat: goldMat,
      accentMat: aluminumMat,
      bulbMat: goldVelvetMat,
    });
    star.position.set(sx, sy, -0.11);
    hero3DMarqueeGroup.add(star);
  }

  const heroMarqueeOuter = createChamferedBox({
    width: 4.96,
    height: 1.78,
    depth: 0.26,
    cornerRadius: 0.22,
    material: goldMat,
  });
  const heroMarqueeEnamel = createChamferedBox({
    width: 4.72,
    height: 1.56,
    depth: 0.29,
    cornerRadius: 0.18,
    material: peacockEnamelMat,
  });
  hero3DMarqueeGroup.add(heroMarqueeOuter, heroMarqueeEnamel);

  let heroMarqueeTex: THREE.CanvasTexture | null = null;
  if (typeof document !== 'undefined') {
    const hmc = document.createElement('canvas');
    hmc.width = 2048;
    hmc.height = 668; // Exact 3.066:1 match to PlaneGeometry(4.54, 1.48) = 3.068:1!
    heroMarqueeTex = new THREE.CanvasTexture(hmc);
    heroMarqueeTex.colorSpace = THREE.SRGBColorSpace;
    heroMarqueeTex.anisotropy = 16;

    const paintHeroMarqueeFace = (): void => {
      const hctx = hmc.getContext('2d');
      if (!hctx) return;
      const bg = hctx.createRadialGradient(1024, 334, 70, 1024, 334, 1060);
      bg.addColorStop(0, '#FFF9E6');
      bg.addColorStop(0.55, '#F6E6BD');
      bg.addColorStop(1, '#DFBE7E');
      hctx.fillStyle = bg;
      hctx.fillRect(0, 0, 2048, 668);

      // Polychrome carnival-broadcast sunburst rays inside cream marquee face
      const rayPalette = [
        'rgba(244, 169, 31, 0.22)',
        'rgba(0, 150, 166, 0.14)',
        'rgba(255, 107, 53, 0.14)',
        'rgba(230, 57, 122, 0.11)',
      ];
      hctx.save();
      hctx.translate(1024, 355);
      for (let i = 0; i < 28; i++) {
        hctx.rotate((Math.PI * 2) / 28);
        hctx.fillStyle = rayPalette[i % rayPalette.length];
        hctx.beginPath();
        hctx.moveTo(0, 0);
        hctx.lineTo(-68, -1200);
        hctx.lineTo(68, -1200);
        hctx.closePath();
        hctx.fill();
      }
      hctx.restore();

      // Outer brass & turquoise double border
      hctx.strokeStyle = '#146874';
      hctx.lineWidth = 24;
      hctx.strokeRect(22, 22, 2004, 624);
      hctx.strokeStyle = '#D99B26';
      hctx.lineWidth = 10;
      hctx.strokeRect(42, 42, 1964, 584);

      // Top turquoise & gold pill: WORLD'S
      hctx.fillStyle = '#135E6A';
      hctx.beginPath();
      hctx.roundRect(604, 54, 840, 112, 56);
      hctx.fill();
      hctx.strokeStyle = '#FFD166';
      hctx.lineWidth = 8;
      hctx.stroke();
      hctx.fillStyle = '#FFE48F';
      hctx.font = '900 76px "Jost", "Futura", Arial, sans-serif';
      hctx.textAlign = 'center';
      hctx.textBaseline = 'middle';
      hctx.fillText('★  WORLD’S  ★', 1024, 112);

      // Monumental 3D Extruded Bulb-Lit Hero Title: SMARTEST (true 1:1 unstretched proportions!)
      hctx.font = '900 228px "Caprasimo", "Fraunces", Georgia, serif';
      hctx.fillStyle = '#3B1D0E';
      hctx.fillText('SMARTEST', 1036, 372, 1880);
      hctx.fillStyle = '#B85A0E';
      hctx.fillText('SMARTEST', 1030, 365, 1880);
      const titleGrad = hctx.createLinearGradient(0, 220, 0, 480);
      titleGrad.addColorStop(0, '#FFFDF2');
      titleGrad.addColorStop(0.45, '#FFE07D');
      titleGrad.addColorStop(1, '#F29F18');
      hctx.fillStyle = titleGrad;
      hctx.strokeStyle = '#4A2410';
      hctx.lineWidth = 14;
      hctx.strokeText('SMARTEST', 1024, 356, 1880);
      hctx.fillText('SMARTEST', 1024, 356, 1880);

      // Bottom broadcast ribbon: 100% contained inside wide walnut/gold cartouche
      hctx.fillStyle = '#4A2410';
      hctx.beginPath();
      hctx.roundRect(128, 508, 1792, 88, 44);
      hctx.fill();
      hctx.strokeStyle = '#F4A91F';
      hctx.lineWidth = 6;
      hctx.stroke();
      hctx.fillStyle = '#FFF7E6';
      hctx.font = '900 39px "Jost", Arial, sans-serif';
      hctx.fillText(
        'LIVE FROM STUDIO 6A  ·  IN LIVING COLOR  ·  FIFTY MILLION WATCHING',
        1024,
        554,
        1710,
      );
      if (heroMarqueeTex) heroMarqueeTex.needsUpdate = true;
    };

    paintHeroMarqueeFace();
    if (document.fonts?.ready) {
      void document.fonts.ready.then(() => {
        if (!isDisposed) paintHeroMarqueeFace();
      });
    }

    const hmFace = new THREE.Mesh(
      new THREE.PlaneGeometry(4.54, 1.48),
      new THREE.MeshBasicMaterial({
        map: heroMarqueeTex,
        toneMapped: false,
        polygonOffset: true,
        polygonOffsetFactor: -1,
        polygonOffsetUnits: -1,
      }),
    );
    // Clean >= 0.05m Z clearance forward of heroMarqueeEnamel (+0.145) for 0% mobile 16-bit Z-fighting!
    hmFace.position.set(0, 0, 0.195);
    hmFace.renderOrder = 2;
    hero3DMarqueeGroup.add(hmFace);
  }

  // Optical Gold Glint Sweep Plane gliding smoothly across the 1966 Hero Marquee Crest
  let heroMarqueeGlintTex: THREE.CanvasTexture | null = null;
  let heroMarqueeGlintMat: THREE.MeshBasicMaterial | null = null;
  let heroMarqueeGlintMesh: THREE.Mesh | null = null;
  if (typeof document !== 'undefined') {
    const gc = document.createElement('canvas');
    gc.width = 256;
    gc.height = 256;
    const gctx = gc.getContext('2d');
    if (gctx) {
      const grad = gctx.createLinearGradient(0, 0, 256, 128);
      grad.addColorStop(0.0, 'rgba(255, 240, 180, 0.0)');
      grad.addColorStop(0.38, 'rgba(255, 232, 148, 0.08)');
      grad.addColorStop(0.5, 'rgba(255, 252, 224, 0.62)');
      grad.addColorStop(0.62, 'rgba(255, 214, 102, 0.12)');
      grad.addColorStop(1.0, 'rgba(255, 214, 102, 0.0)');
      gctx.fillStyle = grad;
      gctx.fillRect(0, 0, 256, 256);
    }
    heroMarqueeGlintTex = new THREE.CanvasTexture(gc);
    heroMarqueeGlintTex.colorSpace = THREE.SRGBColorSpace;
    heroMarqueeGlintMat = new THREE.MeshBasicMaterial({
      map: heroMarqueeGlintTex,
      color: 0xffe48c,
      transparent: true,
      opacity: 0.0,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      toneMapped: false,
    });
    heroMarqueeGlintMesh = new THREE.Mesh(new THREE.PlaneGeometry(1.18, 1.42), heroMarqueeGlintMat);
    heroMarqueeGlintMesh.position.set(-1.6, 0, 0.215);
    heroMarqueeGlintMesh.renderOrder = 5;
    hero3DMarqueeGroup.add(heroMarqueeGlintMesh);
  }

  // 36 Chasing #11 Tungsten Bulbs + Additive Bloom Halos around the 3D Hero Marquee perimeter
  const heroBulbPts: Array<[number, number]> = [];
  for (let i = 0; i < 12; i++) {
    const bx = -2.24 + (i / 11) * 4.48;
    heroBulbPts.push([bx, 0.76], [bx, -0.76]);
  }
  for (let j = 1; j <= 5; j++) {
    const by = -0.76 + (j / 6) * 1.52;
    heroBulbPts.push([-2.34, by], [2.34, by]);
  }
  const heroBulbOrbG = new THREE.SphereGeometry(0.044, 10, 8);
  const heroBulbHaloG = new THREE.PlaneGeometry(0.24, 0.24);
  const heroBulbCircuitMats: THREE.MeshStandardMaterial[] = [];
  const hbDummy = new THREE.Object3D();
  for (let c = 0; c < 4; c++) {
    const cMat = new THREE.MeshStandardMaterial({
      color: 0xf0c25e,
      emissive: 0xffd166,
      emissiveIntensity: 1.65,
      roughness: 0.14,
    });
    if (wingBulbHaloTex) {
      const hMat = new THREE.MeshBasicMaterial({
        map: wingBulbHaloTex,
        color: 0xffd56b,
        transparent: true,
        opacity: 0.72,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        toneMapped: false,
      });
      (cMat.userData as Record<string, unknown>).haloMat = hMat;
    }
    heroBulbCircuitMats.push(cMat);
    const cPts = heroBulbPts.filter((_, idx) => idx % 4 === c);
    const cInst = new THREE.InstancedMesh(heroBulbOrbG, cMat, cPts.length);
    const hm = (cMat.userData as { haloMat?: THREE.MeshBasicMaterial }).haloMat;
    const hInst = hm ? new THREE.InstancedMesh(heroBulbHaloG, hm, cPts.length) : null;
    if (hInst) hInst.renderOrder = 4;
    for (let k = 0; k < cPts.length; k++) {
      hbDummy.position.set(cPts[k][0], cPts[k][1], 0.205);
      hbDummy.updateMatrix();
      cInst.setMatrixAt(k, hbDummy.matrix);
      if (hInst) {
        hbDummy.position.set(cPts[k][0], cPts[k][1], 0.235);
        hbDummy.updateMatrix();
        hInst.setMatrixAt(k, hbDummy.matrix);
      }
    }
    cInst.instanceMatrix.needsUpdate = true;
    hero3DMarqueeGroup.add(cInst);
    if (hInst) {
      hInst.instanceMatrix.needsUpdate = true;
      hero3DMarqueeGroup.add(hInst);
    }
  }
  unifiedStudioGroup.add(hero3DMarqueeGroup);

  // --------------------------------------------------------------------------
  // 2H) Sweeping Twin 3D Volumetric Studio 6A Searchlights + Warm Drifting Dust Motes
  //     Visible on `HUB_WIDE` Start Screen & during Finale Ceremony Spotlight Sweeps!
  // --------------------------------------------------------------------------
  const hubSearchlightGroup = new THREE.Group();
  hubSearchlightGroup.name = 'Studio6ASweepingSearchlightsGroup';
  const hubSearchlightPivots: Array<{
    pivot: THREE.Group;
    mat: THREE.MeshBasicMaterial;
    baseZRot: number;
    baseOpacity: number;
    phase: number;
    speed: number;
    amp: number;
  }> = [];

  for (const [idx, sx, hex, baseZRot, phase, speed] of [
    [0, -4.35, 0xffe08c, -0.34, 0.0, 0.44],
    [1, 4.35, 0x8ef3ff, 0.34, Math.PI * 0.72, 0.51],
  ] as const) {
    const projectorBase = new THREE.Group();
    projectorBase.position.set(sx, 0.08, -3.75);
    const housing = createFilletedShaft({
      radius: 0.16,
      topRadius: 0.19,
      height: 0.36,
      radialSegments: 18,
      centered: true,
      material: trussMat,
      castShadow: false,
    });
    const lensGlow = new THREE.Mesh(
      new THREE.CircleGeometry(0.15, 18),
      new THREE.MeshBasicMaterial({ color: hex, toneMapped: false }),
    );
    lensGlow.rotation.x = -Math.PI * 0.5;
    lensGlow.position.y = 0.19;
    projectorBase.add(housing, lensGlow);

    const beamPivot = new THREE.Group();
    beamPivot.position.set(0, 0.18, 0);
    beamPivot.rotation.set(0.14, 0, baseZRot);

    const beam = createVolumetricLightCone({
      topRadius: 1.55,
      bottomRadius: 0.16,
      height: 8.8,
      colorHex: hex,
      opacity: 0.13,
      name: `HubSweepingSearchlightBeam_${idx}`,
    });
    beam.mesh.position.set(0, 4.4, 0);
    beam.mesh.renderOrder = 3;
    beamPivot.add(beam.mesh);
    projectorBase.add(beamPivot);
    hubSearchlightGroup.add(projectorBase);

    hubSearchlightPivots.push({
      pivot: beamPivot,
      mat: beam.material,
      baseZRot,
      baseOpacity: 0.13,
      phase,
      speed,
      amp: 0.24,
    });
  }
  unifiedStudioGroup.add(hubSearchlightGroup);

  const hubMoteCount = 96;
  const hubMotePositions = new Float32Array(hubMoteCount * 3);
  const hubMoteSeeds = new Float32Array(hubMoteCount * 3);
  for (let i = 0; i < hubMoteCount; i++) {
    const rx = ((Math.sin(i * 17.31 + 1.1) * 43758.5453) % 1 + 1) % 1;
    const ry = ((Math.sin(i * 61.73 + 2.7) * 43758.5453) % 1 + 1) % 1;
    const rz = ((Math.sin(i * 91.19 + 4.3) * 43758.5453) % 1 + 1) % 1;
    hubMoteSeeds[i * 3 + 0] = (rx - 0.5) * 9.2;
    hubMoteSeeds[i * 3 + 1] = 0.55 + ry * 4.85;
    hubMoteSeeds[i * 3 + 2] = -3.4 + rz * 4.6;
    hubMotePositions[i * 3 + 0] = hubMoteSeeds[i * 3 + 0];
    hubMotePositions[i * 3 + 1] = hubMoteSeeds[i * 3 + 1];
    hubMotePositions[i * 3 + 2] = hubMoteSeeds[i * 3 + 2];
  }
  const hubMoteGeom = new THREE.BufferGeometry();
  hubMoteGeom.setAttribute('position', new THREE.BufferAttribute(hubMotePositions, 3));
  const hubMoteMat = new THREE.PointsMaterial({
    color: 0xffe4a0,
    map: wingBulbHaloTex ?? curtainIrisTex,
    size: 0.095,
    transparent: true,
    opacity: 0.48,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    toneMapped: false,
  });
  const hubDustMotes = new THREE.Points(hubMoteGeom, hubMoteMat);
  hubDustMotes.name = 'HubAndFinaleWarmDustMotes';
  hubDustMotes.renderOrder = 5;
  unifiedStudioGroup.add(hubDustMotes);

  root.add(unifiedStudioGroup);

  const coveBarMat = new THREE.MeshStandardMaterial({
    color: spec.coveLightHex,
    emissive: spec.coveLightHex,
    emissiveIntensity: 1.15,
    roughness: 0.2,
  });
  const coveArcGeom = new THREE.TorusGeometry(14.8, 0.12, 14, 56, Math.PI * 0.72);
  coveArcGeom.rotateX(Math.PI * 0.5);
  coveArcGeom.rotateY(Math.PI * 0.14 + Math.PI);
  const coveTrough = new THREE.Mesh(coveArcGeom, coveBarMat);
  coveTrough.position.set(0, 0.08, 1.5);
  coveTrough.visible = !isStage1Painted;
  root.add(coveTrough);

  // --------------------------------------------------------------------------
  // 3) Sleek Smooth-Ring Studio Floor Accents (Concentric Brass + Neon Rings) + Light Pools
  // --------------------------------------------------------------------------
  const floorAccentGroup = new THREE.Group();
  floorAccentGroup.name = 'GlossyStageMedallionAndLightPools';

  const ringCenterZ = isStage1Painted ? -0.35 : -0.05;

  // Sleek smooth beveled satin-brass inner bezel
  const brassRingInner = createSmoothBeveledRing({
    innerRadius: 2.74,
    outerRadius: 2.86,
    thickness: 0.016,
    material: goldMat,
    name: 'StudioFloorBrassRingOuter',
  });
  brassRingInner.position.set(0, 0.009, ringCenterZ);

  const floorRingGlowMat = new THREE.MeshStandardMaterial({
    color: isStage1Painted ? 0x00e5ff : palette.ringGlowHex,
    emissive: isStage1Painted ? 0x00d4eb : palette.ringGlowHex,
    emissiveIntensity: isStage1Painted ? 1.65 : 1.05,
    roughness: 0.12,
    polygonOffset: true,
    polygonOffsetFactor: -1,
    polygonOffsetUnits: -1,
  });
  const floorAmberNeonMat = new THREE.MeshStandardMaterial({
    color: 0xffd166,
    emissive: 0xffb830,
    emissiveIntensity: 1.48,
    roughness: 0.12,
    polygonOffset: true,
    polygonOffsetFactor: -1,
    polygonOffsetUnits: -1,
  });

  const neonRingA = new THREE.Mesh(new THREE.RingGeometry(2.58, 2.67, 72), floorRingGlowMat);
  neonRingA.rotation.x = -Math.PI * 0.5;
  neonRingA.position.set(0, 0.022, ringCenterZ);

  const neonRingB = new THREE.Mesh(
    new THREE.RingGeometry(3.52, 3.61, 72),
    isStage1Painted ? floorAmberNeonMat : floorRingGlowMat,
  );
  neonRingB.rotation.x = -Math.PI * 0.5;
  neonRingB.position.set(0, 0.021, ringCenterZ);

  const brassRingFar = createSmoothBeveledRing({
    innerRadius: 3.66,
    outerRadius: 3.8,
    thickness: 0.014,
    material: isStage1Painted ? goldMat : aluminumMat,
    name: 'StudioFloorAluminumRingOuter',
  });
  brassRingFar.position.set(0, 0.008, ringCenterZ);

  if (isStage1Painted) {
    // Innermost showcase ring visible curving across center floor in HUB + hugging dais perimeter
    const innerShowcaseNeon = new THREE.Mesh(new THREE.RingGeometry(1.66, 1.73, 64), floorAmberNeonMat);
    innerShowcaseNeon.rotation.x = -Math.PI * 0.5;
    innerShowcaseNeon.position.set(0, 0.024, -1.65);

    // Outer Peacock Turquoise neon + brass rim sweeping between podiums and proscenium arches
    const neonRingC = new THREE.Mesh(new THREE.RingGeometry(4.44, 4.52, 80), floorRingGlowMat);
    neonRingC.rotation.x = -Math.PI * 0.5;
    neonRingC.position.set(0, 0.020, ringCenterZ);

    const brassRingRim = createSmoothBeveledRing({
      innerRadius: 4.55,
      outerRadius: 4.68,
      thickness: 0.012,
      material: goldMat,
      name: 'StudioFloorBrassRimFar',
    });
    brassRingRim.position.set(0, 0.007, ringCenterZ);

    floorAccentGroup.add(innerShowcaseNeon, neonRingC, brassRingRim);

    // 8 flush radial 24K brass sunburst floor inlay strips connecting inner & outer rings
    const spokeStripTemplate = createChamferedBox({
      width: 0.036,
      height: 0.008,
      depth: 1.68,
      bevelThickness: 0.003,
      bevelSize: 0.003,
      bevelSegments: 2,
      material: goldMat,
      castShadow: false,
      receiveShadow: true,
    });
    for (let s = 0; s < 8; s++) {
      const ang = (s / 8) * Math.PI * 2 + Math.PI / 8;
      const spoke = new THREE.Mesh(spokeStripTemplate.geometry.clone(), goldMat);
      spoke.castShadow = false;
      spoke.receiveShadow = true;
      spoke.position.set(
        Math.sin(ang) * 3.65,
        0.006,
        ringCenterZ + Math.cos(ang) * 3.65,
      );
      spoke.rotation.y = ang;
      floorAccentGroup.add(spoke);
    }
    spokeStripTemplate.geometry.dispose();
  }

  // Rich dual Warm (3200K key) + Cool (stage Living Color rim) floor specular light pools
  // Separated >= 0.025m vertically above floor strips (`y = 0.006..0.024`) for 0% mobile Z-fighting!
  const poolTexSoft = createFloorLightPoolTexture(
    'rgba(255, 255, 255, 0.28)',
    'rgba(255, 255, 255, 0.08)',
  );
  const baseWarmPoolOpacity = isStage1Painted ? 0.14 : 0.36;
  const baseCoolLPoolOpacity = isStage1Painted ? 0.22 : 0.32;
  const baseWarmRPoolOpacity = isStage1Painted ? 0.22 : 0.28;

  const poolMatWarm = new THREE.MeshBasicMaterial({
    color: palette.warmPoolHex,
    map: poolTexSoft,
    transparent: true,
    opacity: baseWarmPoolOpacity,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  });
  const centerPool = new THREE.Mesh(
    new THREE.PlaneGeometry(isStage1Painted ? 4.8 : 7.6, isStage1Painted ? 3.8 : 7.6),
    poolMatWarm,
  );
  centerPool.rotation.x = -Math.PI * 0.5;
  centerPool.position.set(0, 0.042, isStage1Painted ? -2.4 : -0.35);
  centerPool.renderOrder = 3;

  const poolMatCoolL = new THREE.MeshBasicMaterial({
    color: palette.coolPoolHex,
    map: poolTexSoft,
    transparent: true,
    opacity: baseCoolLPoolOpacity,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  });
  const leftPool = new THREE.Mesh(
    new THREE.PlaneGeometry(isStage1Painted ? 4.4 : 5.8, isStage1Painted ? 4.4 : 5.8),
    poolMatCoolL,
  );
  leftPool.rotation.x = -Math.PI * 0.5;
  leftPool.position.set(-3.2, 0.039, isStage1Painted ? -3.4 : -3.5);
  leftPool.renderOrder = 3;

  const poolMatWarmR = new THREE.MeshBasicMaterial({
    color: palette.warmPoolHex,
    map: poolTexSoft,
    transparent: true,
    opacity: baseWarmRPoolOpacity,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  });
  const rightPool = new THREE.Mesh(
    new THREE.PlaneGeometry(isStage1Painted ? 4.4 : 5.8, isStage1Painted ? 4.4 : 5.8),
    poolMatWarmR,
  );
  rightPool.rotation.x = -Math.PI * 0.5;
  rightPool.position.set(3.2, 0.039, isStage1Painted ? -3.4 : -3.5);
  rightPool.renderOrder = 3;

  if (isStage1Painted) {
    // Twin warm amber stage-floor spotlight reflections matching stage01_studio6a_scenic.webp
    for (const sx of [-2.15, 2.15] as const) {
      const spotPool = new THREE.Mesh(new THREE.PlaneGeometry(3.2, 2.4), poolMatWarmR);
      spotPool.rotation.x = -Math.PI * 0.5;
      spotPool.position.set(sx, 0.042, -5.6);
      spotPool.renderOrder = 3;
      floorAccentGroup.add(spotPool);
    }
  }

  floorAccentGroup.add(
    brassRingInner,
    neonRingA,
    neonRingB,
    brassRingFar,
    centerPool,
    leftPool,
    rightPool,
  );
  root.add(floorAccentGroup);

  // --------------------------------------------------------------------------
  // 4) Layer 1 Studio 6A Lighting Towers (Mole-Richardson Barn-Door Fresnels + 18" Studio Scoops!)
  // --------------------------------------------------------------------------
  const mrLampBodyMat = new THREE.MeshPhysicalMaterial({
    color: 0x24282e,
    roughness: 0.44,
    metalness: 0.52,
    clearcoat: 0.22,
    envMap,
    envMapIntensity: 0.95,
  });
  const scoopReflectorMat = new THREE.MeshStandardMaterial({
    color: 0xfff0cc,
    emissive: 0xffc857,
    emissiveIntensity: 0.85,
    roughness: 0.24,
    metalness: 0.45,
    side: THREE.DoubleSide,
  });
  const towerTungstenLensMat = new THREE.MeshStandardMaterial({
    color: 0xfff6dc,
    emissive: 0xffc952,
    emissiveIntensity: 1.55,
    roughness: 0.12,
  });

  const buildLateralTruss = (name: string, aimSide: -1 | 1): THREE.Group => {
    const tg = new THREE.Group();
    tg.name = name;
    const shoe = createFloorShoe(0.66, 0.66, 0.12, goldMat, trussMat);
    tg.add(shoe);

    for (const [cx, cz] of [
      [-0.16, -0.16],
      [0.16, -0.16],
      [-0.16, 0.16],
      [0.16, 0.16],
    ] as const) {
      const chord = createFilletedShaft({
        radius: 0.032,
        height: 4.8,
        anglageBevel: 0.006,
        radialSegments: 24,
        material: trussMat,
      });
      chord.position.set(cx, 0.12, cz);
      tg.add(chord);
    }

    for (let r = 0; r < 7; r++) {
      const collar = createChamferedBox({
        width: 0.44,
        height: 0.055,
        depth: 0.44,
        cornerRadius: 0.06,
        material: r % 2 === 0 ? aluminumMat : goldMat,
      });
      collar.position.y = 0.48 + r * 0.62;
      tg.add(collar);
    }

    // Mount 2 Mole-Richardson Barn-Door Fresnel Spotlights (`y = 2.48m` & `y = 3.68m`) w/ C-clamps & 2700K glow!
    for (const fy of [2.48, 3.68] as const) {
      const rig = new THREE.Group();
      rig.position.set(-aimSide * 0.28, fy, 0.22);
      rig.rotation.set(0.24, -aimSide * 0.52, 0);

      const cClamp = createChamferedBox({
        width: 0.14,
        height: 0.09,
        depth: 0.12,
        cornerRadius: 0.02,
        material: aluminumMat,
        castShadow: false,
      });
      cClamp.position.set(aimSide * 0.16, 0.18, -0.08);

      const yoke = createChamferedBox({
        width: 0.34,
        height: 0.24,
        depth: 0.05,
        cornerRadius: 0.03,
        material: mrLampBodyMat,
        castShadow: false,
      });
      yoke.position.y = 0.08;

      const drum = createFilletedShaft({
        radius: 0.145,
        height: 0.32,
        baseCollarFlare: 0.02,
        neckCollarFlare: 0.024,
        anglageBevel: 0.008,
        radialSegments: 28,
        centered: true,
        material: mrLampBodyMat,
        castShadow: false,
      });
      drum.rotation.x = Math.PI * 0.5;

      const lens = createFilletedShaft({
        radius: 0.125,
        height: 0.028,
        radialSegments: 24,
        centered: true,
        material: towerTungstenLensMat,
        castShadow: false,
      });
      lens.rotation.x = Math.PI * 0.5;
      lens.position.z = 0.165;

      const halo = createTungstenBulbHaloSprite({
        scale: 0.48,
        opacity: 0.64,
        colorHex: 0xffd56b,
      });
      halo.position.z = 0.22;

      // 4 Angled Mole-Richardson Matte-Black Barn-Door Leaves!
      for (const [bx, by, rx, ry] of [
        [0, 0.15, -0.45, 0],
        [0, -0.15, 0.45, 0],
        [-0.15, 0, 0, 0.45],
        [0.15, 0, 0, -0.45],
      ] as const) {
        const door = createChamferedBox({
          width: bx === 0 ? 0.22 : 0.026,
          height: by === 0 ? 0.22 : 0.026,
          depth: 0.11,
          cornerRadius: 0.01,
          material: mrLampBodyMat,
          castShadow: false,
        });
        door.position.set(bx, by, 0.21);
        door.rotation.set(rx, ry, 0);
        rig.add(door);
      }

      rig.add(cClamp, yoke, drum, lens, halo);
      tg.add(rig);
    }

    // Broad 18-inch Spun-Aluminum Incandescent Studio Scoop Floodlight (`y = 1.32m`) washing the stage warmly!
    const scoopGroup = new THREE.Group();
    scoopGroup.position.set(-aimSide * 0.26, 1.32, 0.24);
    scoopGroup.rotation.set(0.12, -aimSide * 0.46, 0);
    const scoopOuter = createTurnedOrb({
      radius: 0.22,
      heightScale: 0.78,
      hemiOnly: true,
      radialSegments: 28,
      material: aluminumMat,
      castShadow: false,
    });
    scoopOuter.rotation.x = -Math.PI * 0.5;
    const scoopInner = createTurnedOrb({
      radius: 0.205,
      heightScale: 0.74,
      hemiOnly: true,
      radialSegments: 24,
      material: scoopReflectorMat,
      castShadow: false,
    });
    scoopInner.rotation.x = -Math.PI * 0.5;
    scoopInner.position.z = 0.01;
    const scoopBulb = createTurnedOrb({
      radius: 0.065,
      radialSegments: 16,
      material: towerTungstenLensMat,
      castShadow: false,
    });
    scoopBulb.position.z = 0.05;
    const scoopHalo = createTungstenBulbHaloSprite({
      scale: 0.54,
      opacity: 0.56,
      colorHex: 0xffe094,
    });
    scoopHalo.position.z = 0.12;
    scoopGroup.add(scoopOuter, scoopInner, scoopBulb, scoopHalo);
    tg.add(scoopGroup);

    return tg;
  };

  const leftWingTruss = buildLateralTruss('LeftWingTruss', -1);
  const rightWingTruss = buildLateralTruss('RightWingTruss', 1);
  leftWingTruss.position.set(-7.6, 0, -4.8);
  rightWingTruss.position.set(7.6, 0, -4.8);
  compactStaticMeshesInGroup(leftWingTruss);
  compactStaticMeshesInGroup(rightWingTruss);
  root.add(leftWingTruss, rightWingTruss);

  const fresnel = buildComplianceFresnelLamp(envMap);
  fresnel.group.position.set(-0.24, 1.72, 0.24);
  compactStaticMeshesInGroup(fresnel.group);
  rightWingTruss.add(fresnel.group);

  // --------------------------------------------------------------------------
  // 5) Layer 2 Upstage Props (`z <= -6.2m`): Row-C Booth-Tell Risers & VIP Jury Architecture
  // --------------------------------------------------------------------------
  const rowC = buildRowCAcousticRisers(spec, envMap, isStage1Painted);
  rowC.group.position.set(isStage1Painted ? -4.55 : -4.85, 0, isStage1Painted ? 0.72 : 0.65);
  root.add(rowC.group);

  const vipJury = buildVipJuryLoges(envMap);
  vipJury.group.position.set(4.88, 0, 0.85);
  if (isStage1Painted) {
    vipJury.group.visible = false;
  }
  root.add(vipJury.group);

  // Smooth Full-Width Theatrical Dark Floor Vignette Gradient along the bottom edge (ZERO corner blob stickers!)
  const vignetteCanvas = document.createElement('canvas');
  vignetteCanvas.width = 64;
  vignetteCanvas.height = 128;
  const vCtx = vignetteCanvas.getContext('2d');
  if (vCtx) {
    const vGrad = vCtx.createLinearGradient(0, 0, 0, 128);
    vGrad.addColorStop(0.0, 'rgba(6, 10, 18, 0.0)');
    vGrad.addColorStop(0.32, 'rgba(6, 10, 18, 0.06)');
    vGrad.addColorStop(0.66, 'rgba(6, 10, 18, 0.28)');
    vGrad.addColorStop(1.0, 'rgba(6, 10, 18, 0.72)');
    vCtx.fillStyle = vGrad;
    vCtx.fillRect(0, 0, 64, 128);
  }
  const floorVignetteTex = new THREE.CanvasTexture(vignetteCanvas);
  floorVignetteTex.colorSpace = THREE.SRGBColorSpace;
  const floorVignetteMat = new THREE.MeshBasicMaterial({
    map: floorVignetteTex,
    transparent: true,
    depthWrite: false,
    depthTest: false,
    toneMapped: false,
  });
  const floorVignetteMesh = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), floorVignetteMat);
  floorVignetteMesh.name = 'ForegroundTheatricalFloorVignette';
  floorVignetteMesh.renderOrder = 6;
  floorVignetteMesh.castShadow = false;
  floorVignetteMesh.receiveShadow = false;
  root.add(floorVignetteMesh);

  // --------------------------------------------------------------------------
  // 6) Distinct Per-Season 1966 Architecture & Unobstructed Hero Setpiece!
  // --------------------------------------------------------------------------
  const bespokeSet = buildSeasonSignatureSetV9(stageId, activeSeason, envMap);
  root.add(bespokeSet.group);

  // --------------------------------------------------------------------------
  // 7) Framing Marquee Pillars + Sliding "ON THE AIR · IN LIVING COLOR" Crown
  //    + 4 Bigger Reactive Studio Lightboxes + Animated Twin RCA TK-41C Cameras
  // --------------------------------------------------------------------------
  const framingGroup = new THREE.Group();
  framingGroup.name = 'LivingColorMarqueeAndCameras';

  const chasingBulbGroups: THREE.MeshStandardMaterial[][] = [
    ...bespokeSet.chasingBulbGroups,
    heroBulbCircuitMats,
    wingArchBulbCircuitMats,
  ];
  const innerMarqueePillars: THREE.Group[] = [];

  // Instanced 4-circuit `#11` Marquee Pillars (`12` draw calls total instead of `54`!)
  const pillarHaloTex = typeof document !== 'undefined' ? getTungstenBulbHaloTexture() : null;
  const pillarStyle =
    activeSeason === 1
      ? stageId === 'STAGE_01_IBC_DAYTIME_FUNK' || stageId === 'STAGE_06_ATLANTIC_CITY_PIER'
        ? 'WALNUT'
        : 'ALUMINUM_COBALT'
      : seasonOverride.pillarStyle;
  for (const side of [-1, 1] as const) {
    const pGroup = new THREE.Group();
    pGroup.name = side < 0 ? 'InnerMarqueePillarL' : 'InnerMarqueePillarR';
    const ph = 2.75;
    const pBodyMat =
      pillarStyle === 'WALNUT'
        ? walnutMat
        : pillarStyle === 'CREAM_CHROME'
          ? creamPillarMat
          : pillarStyle === 'GOLD'
            ? goldMat
            : aluminumMat;
    const pTrimMat =
      pillarStyle === 'ALUMINUM_COBALT'
        ? bluedMat
        : pillarStyle === 'CREAM_CHROME'
          ? aluminumMat
          : goldMat;
    pGroup.add(createContactShadowDisc({ radius: 0.44, opacity: 0.56, yOffset: 0.004 }));
    pGroup.add(
      createFilletedShaft({
        radius: 0.21,
        topRadius: 0.16,
        height: 0.12,
        baseCollarFlare: 0.03,
        neckCollarFlare: 0.015,
        anglageBevel: 0.01,
        radialSegments: 28,
        material: pTrimMat,
      }),
    );
    const pShaft = createFilletedShaft({
      radius: 0.125,
      topRadius: 0.155,
      height: ph - 0.12,
      baseCollarFlare: 0.02,
      neckCollarFlare: 0.035,
      anglageBevel: 0.01,
      radialSegments: 28,
      material: pBodyMat,
    });
    pShaft.position.y = 0.12;
    const pCrown = createTurnedOrb({
      radius: 0.145,
      heightScale: 0.72,
      radialSegments: 24,
      material: pTrimMat,
      castShadow: false,
    });
    pCrown.position.y = ph + 0.08;
    pGroup.add(pShaft, pCrown);

    const pCircuitMats: THREE.MeshStandardMaterial[] = [];
    for (let c = 0; c < 4; c++) {
      const bm = new THREE.MeshStandardMaterial({
        color: 0xfff6dc,
        emissive: 0xffd56b,
        emissiveIntensity: 0.9,
        roughness: 0.12,
        metalness: 0.05,
      });
      const hm = new THREE.MeshBasicMaterial({
        map: pillarHaloTex,
        color: 0xffd56b,
        transparent: true,
        opacity: 0.68,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        toneMapped: false,
      });
      (bm.userData as Record<string, unknown>).haloMat = hm;
      pCircuitMats.push(bm);
    }

    const pBulbCount = 8;
    const pOrbGeom = new THREE.SphereGeometry(0.044, 10, 8);
    const pHaloGeom = new THREE.PlaneGeometry(0.24, 0.24);
    const pDummy = new THREE.Object3D();
    for (let i = 0; i < pBulbCount; i++) {
      const t = (i + 0.5) / pBulbCount;
      const by = 0.34 + t * (ph - 0.56);
      const localR = 0.128 + (0.154 - 0.128) * t;
      const sock = createSmoothBeveledRing({
        outerRadius: 0.054,
        innerRadius: 0.034,
        thickness: 0.024,
        segments: 16,
        material: goldMat,
      });
      sock.rotation.x = Math.PI * 0.5;
      sock.position.set(0, by, localR + 0.01);
      pGroup.add(sock);
    }
    compactStaticMeshesInGroup(pGroup);

    for (let c = 0; c < 4; c++) {
      const idxs = [0, 1, 2, 3, 4, 5, 6, 7].filter((idx) => idx % 4 === c);
      const hm = (pCircuitMats[c].userData as { haloMat: THREE.MeshBasicMaterial }).haloMat;
      const bInst = new THREE.InstancedMesh(pOrbGeom, pCircuitMats[c], idxs.length);
      const hInst = new THREE.InstancedMesh(pHaloGeom, hm, idxs.length);
      hInst.renderOrder = 4;
      for (let k = 0; k < idxs.length; k++) {
        const t = (idxs[k] + 0.5) / pBulbCount;
        const by = 0.34 + t * (ph - 0.56);
        const localR = 0.128 + (0.154 - 0.128) * t;
        pDummy.position.set(0, by, localR + 0.038);
        pDummy.updateMatrix();
        bInst.setMatrixAt(k, pDummy.matrix);
        pDummy.position.set(0, by, localR + 0.068);
        pDummy.updateMatrix();
        hInst.setMatrixAt(k, pDummy.matrix);
      }
      bInst.instanceMatrix.needsUpdate = true;
      hInst.instanceMatrix.needsUpdate = true;
      pGroup.add(bInst, hInst);
    }

    pGroup.position.set(side * 2.02, 0, -4.52);
    pGroup.rotation.y = -side * 0.14;
    framingGroup.add(pGroup);
    innerMarqueePillars.push(pGroup);
    chasingBulbGroups.push(pCircuitMats);
  }

  // Roof-Mounted "ON THE AIR" Brushed-Chrome Backlit Sign + Twin Red Glass Rotary Studio Beacons (`OnTheAirLivingColorCrown`)
  const marqueeCrownGroup = new THREE.Group();
  marqueeCrownGroup.name = 'OnTheAirLivingColorCrown';
  marqueeCrownGroup.position.set(0, 2.72, -0.14);

  const ceilingDropStrutLen = 4.8;
  const ceilingDropStruts: THREE.Mesh[] = [];
  const ceilingDropCollars: THREE.Mesh[] = [];
  for (const sx of [-0.48, 0.48] as const) {
    const strut = createFilletedShaft({
      radius: 0.018,
      height: ceilingDropStrutLen,
      anglageBevel: 0.004,
      radialSegments: 16,
      centered: true,
      material: aluminumMat,
      castShadow: false,
      name: sx < 0 ? 'ProsceniumCeilingDropStrutL' : 'ProsceniumCeilingDropStrutR',
    });
    strut.position.set(sx, 0.22 + ceilingDropStrutLen * 0.5, -0.04);
    const collar = createFilletedShaft({
      radius: 0.036,
      height: 0.042,
      anglageBevel: 0.006,
      radialSegments: 16,
      centered: true,
      material: goldMat,
      castShadow: false,
      name: sx < 0 ? 'ProsceniumCeilingCollarL' : 'ProsceniumCeilingCollarR',
    });
    collar.position.set(sx, 0.18, -0.04);
    strut.visible = false;
    collar.visible = false;
    marqueeCrownGroup.add(strut, collar);
    ceilingDropStruts.push(strut);
    ceilingDropCollars.push(collar);
  }

  const crownStarburstBulbMat = new THREE.MeshStandardMaterial({
    color: 0xfff8df,
    emissive: 0xff3b30,
    emissiveIntensity: 1.65,
    roughness: 0.12,
  });

  const buildCrownMarqueeTex = (
    mode: 'RESTING' | 'APPLAUSE' | 'LAUGH' | 'JACKPOT',
  ): THREE.CanvasTexture => {
    const c = document.createElement('canvas');
    c.width = 1024;
    c.height = 212; // Exact 4.830:1 match to PlaneGeometry(1.16, 0.24) = 4.833:1!
    const ctx = c.getContext('2d');
    if (ctx) {
      const chromeGrad = ctx.createLinearGradient(0, 0, 0, 212);
      chromeGrad.addColorStop(0, '#F1F5F9');
      chromeGrad.addColorStop(0.5, '#94A3B8');
      chromeGrad.addColorStop(1, '#CBD5E1');
      ctx.fillStyle = chromeGrad;
      ctx.fillRect(0, 0, 1024, 212);

      ctx.fillStyle = '#1E1A18';
      ctx.fillRect(16, 14, 992, 184);

      const bg = ctx.createLinearGradient(0, 22, 0, 190);
      if (mode === 'JACKPOT') {
        bg.addColorStop(0, '#F59E0B');
        bg.addColorStop(0.5, '#D97706');
        bg.addColorStop(1, '#92400E');
      } else if (mode === 'APPLAUSE') {
        bg.addColorStop(0, '#1496A4');
        bg.addColorStop(0.55, '#0D7480');
        bg.addColorStop(1, '#084C54');
      } else if (mode === 'LAUGH') {
        bg.addColorStop(0, '#E6397A');
        bg.addColorStop(0.55, '#BE185D');
        bg.addColorStop(1, '#831843');
      } else {
        bg.addColorStop(0, '#EF233C');
        bg.addColorStop(0.5, '#C81428');
        bg.addColorStop(1, '#7F0916');
      }
      ctx.fillStyle = bg;
      ctx.fillRect(24, 22, 976, 168);

      const glow = ctx.createRadialGradient(512, 106, 26, 512, 106, 460);
      glow.addColorStop(0, 'rgba(255, 240, 200, 0.34)');
      glow.addColorStop(1, 'rgba(255, 240, 200, 0)');
      ctx.fillStyle = glow;
      ctx.fillRect(24, 22, 976, 168);

      ctx.strokeStyle = '#FFD166';
      ctx.lineWidth = 5;
      ctx.strokeRect(32, 30, 960, 152);

      const heroText =
        mode === 'JACKPOT'
          ? '★ JACKPOT! ★'
          : mode === 'APPLAUSE'
            ? '★ APPLAUSE ★'
            : mode === 'LAUGH'
              ? '★ STUDIO LAUGH ★'
              : 'ON THE AIR';
      ctx.font = '900 100px "Jost", "Futura", "Arial Black", sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillStyle = 'rgba(24, 8, 8, 0.65)';
      ctx.fillText(heroText, 516, 114, 910);
      ctx.fillStyle = '#FFFDF5';
      ctx.shadowColor = 'rgba(255, 236, 179, 0.75)';
      ctx.shadowBlur = 14;
      ctx.fillText(heroText, 512, 109, 910);
    }
    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = 16;
    return tex;
  };

  const signTex = buildCrownMarqueeTex('RESTING');
  const signApplauseTex = buildCrownMarqueeTex('APPLAUSE');
  const signLaughTex = buildCrownMarqueeTex('LAUGH');
  const signJackpotTex = buildCrownMarqueeTex('JACKPOT');

  const signFaceMat = new THREE.MeshBasicMaterial({
    map: signTex,
    color: 0xffffff,
    toneMapped: false,
    polygonOffset: true,
    polygonOffsetFactor: -2,
    polygonOffsetUnits: -2,
  });

  const signFrame = createChamferedBox({
    width: 1.26,
    height: 0.31,
    depth: 0.14,
    cornerRadius: 0.055,
    material: aluminumMat,
  });
  signFrame.position.set(0, 0.16, 0);
  const signFace = new THREE.Mesh(new THREE.PlaneGeometry(1.16, 0.24), signFaceMat);
  signFace.position.set(0, 0, 0.074);
  signFrame.add(signFace);

  // Twin Sculpted 1966 Red Glass Rotary Studio Beacon Domes flanking ON THE AIR!
  const rotaryBeaconSpinners: THREE.Object3D[] = [];
  const beaconRubyGlassMat = new THREE.MeshPhysicalMaterial({
    color: 0xff2233,
    emissive: 0xd90429,
    emissiveIntensity: 1.45,
    roughness: 0.08,
    metalness: 0.05,
    transmission: 0.55,
    transparent: true,
    opacity: 0.9,
    clearcoat: 1.0,
    envMap,
  });
  for (const bx of [-0.82, 0.82] as const) {
    const beaconGroup = new THREE.Group();
    beaconGroup.position.set(bx, -0.02, 0);
    const chromeCollar = createFilletedShaft({
      radius: 0.115,
      topRadius: 0.1,
      height: 0.075,
      anglageBevel: 0.008,
      radialSegments: 24,
      material: aluminumMat,
      castShadow: false,
    });
    const glassDome = createTurnedOrb({
      radius: 0.092,
      heightScale: 1.32,
      hemiOnly: true,
      radialSegments: 24,
      material: beaconRubyGlassMat,
      castShadow: false,
    });
    glassDome.position.y = 0.072;

    const spinner = new THREE.Group();
    spinner.position.y = 0.12;
    const innerReflector = createChamferedBox({
      width: 0.09,
      height: 0.07,
      depth: 0.03,
      cornerRadius: 0.01,
      material: crownStarburstBulbMat,
      castShadow: false,
    });
    spinner.add(innerReflector);
    rotaryBeaconSpinners.push(spinner);

    const rubyHalo = createTungstenBulbHaloSprite({
      scale: 0.36,
      opacity: 0.72,
      colorHex: 0xff2a3d,
    });
    rubyHalo.position.set(0, 0.14, 0.04);
    beaconGroup.add(chromeCollar, glassDome, spinner, rubyHalo);
    signFrame.add(beaconGroup);
  }

  marqueeCrownGroup.add(signFrame);
  framingGroup.add(marqueeCrownGroup);

  // Twin Historically Authentic 1966 RCA TK-41C Network Television Pedestal Cameras (ZERO blue!):
  // - RCA Studio Gray / CBS 18% Gray (`#767A80` brushed cast-aluminum upper cowling)
  // - Dark Charcoal Crinkle-Enamel (`#282C32`) lower frame, turret, matte-box & Houston-Fearless dolly
  // - 6 Horizontal side cooling louvers (3-tube Image Orthicon heat vents) + embossed crimson/gold RCA plaque
  // - 4-Lens mechanical turret + black anodized zoom barrel + angled barn-doors
  // - Rigid top rectangular CRT viewfinder w/ black sun-visor + glowing red `ON AIR` tally box + dual rear pan-bars
  // - Houston-Fearless pneumatic column + 3-spoke steering wheel + coiled black triaxial floor cable!
  const brushedCamTex = typeof document !== 'undefined' ? getBrushedAnodizedTexture() : null;
  const rcaStudioGrayMat = new THREE.MeshPhysicalMaterial({
    color: 0x9c9ea3,
    map: brushedCamTex,
    roughness: 0.28,
    metalness: 0.62,
    clearcoat: 0.34,
    envMap,
    envMapIntensity: 1.25,
  });
  const rcaCharcoalCrinkleMat = new THREE.MeshPhysicalMaterial({
    color: 0x282c32,
    roughness: 0.56,
    metalness: 0.34,
    clearcoat: 0.16,
    envMap,
    envMapIntensity: 0.85,
  });
  const blackRubberCableMat = new THREE.MeshStandardMaterial({
    color: 0x2b2420,
    roughness: 0.64,
    metalness: 0.12,
  });
  const lensGlassMultiCoatMat = new THREE.MeshPhysicalMaterial({
    color: 0x005b64,
    emissive: 0x008b94,
    emissiveIntensity: 0.35,
    roughness: 0.06,
    metalness: 0.15,
    clearcoat: 1.0,
    envMap,
    envMapIntensity: 1.8,
  });

  // Embossed Crimson & 24K Gold `RCA · IN LIVING COLOR` side identification nameplate texture
  const camBadgeCanvas = document.createElement('canvas');
  camBadgeCanvas.width = 256;
  camBadgeCanvas.height = 64;
  const cbCtx = camBadgeCanvas.getContext('2d');
  if (cbCtx) {
    cbCtx.fillStyle = '#B81428';
    cbCtx.fillRect(0, 0, 256, 64);
    cbCtx.strokeStyle = '#F4A91F';
    cbCtx.lineWidth = 5;
    cbCtx.strokeRect(4, 4, 248, 56);
    cbCtx.fillStyle = '#FFF9EC';
    cbCtx.font = '900 20px "Jost", Arial, sans-serif';
    cbCtx.textAlign = 'center';
    cbCtx.textBaseline = 'middle';
    cbCtx.fillText('RCA · LIVING COLOR', 128, 33);
  }
  const camBadgeTex = new THREE.CanvasTexture(camBadgeCanvas);
  camBadgeTex.colorSpace = THREE.SRGBColorSpace;
  camBadgeTex.anisotropy = 8;
  const camBadgeFaceMat = new THREE.MeshBasicMaterial({
    map: camBadgeTex,
    toneMapped: false,
    polygonOffset: true,
    polygonOffsetFactor: -2,
    polygonOffsetUnits: -2,
  });

  const studioCameraGroups: THREE.Group[] = [];
  const camTurretHeads: THREE.Group[] = [];
  const camBaseYaw: number[] = [];
  const camTallyMats: THREE.MeshStandardMaterial[] = [];

  for (const side of [-1, 1] as const) {
    const tkCam = new THREE.Group();
    tkCam.name = side < 0 ? 'RCA_TK41C_Camera_1' : 'RCA_TK41C_Camera_2';
    tkCam.position.set(side * 4.48, 0, 0.72);
    const baseYaw = -side * 0.58;
    tkCam.rotation.y = baseYaw;

    tkCam.add(
      createContactShadowDisc({
        radius: 0.72,
        opacity: 0.6,
        yOffset: 0.004,
        name: 'CameraDollyContactAO',
      }),
    );

    // 1. Heavy Houston-Fearless 3-Arm Cast-Iron Crab Dolly Base + Chrome Caster Skirts!
    const dollyHub = createFilletedShaft({
      radius: 0.22,
      topRadius: 0.18,
      height: 0.11,
      anglageBevel: 0.01,
      radialSegments: 28,
      material: rcaCharcoalCrinkleMat,
    });
    tkCam.add(dollyHub);
    for (let legIdx = 0; legIdx < 3; legIdx++) {
      const la = (legIdx / 3) * Math.PI * 2 + Math.PI / 6;
      const legArm = createChamferedBox({
        width: 0.13,
        height: 0.075,
        depth: 0.44,
        cornerRadius: 0.03,
        material: rcaCharcoalCrinkleMat,
      });
      legArm.position.set(Math.sin(la) * 0.22, 0.055, Math.cos(la) * 0.22);
      legArm.rotation.y = la;
      const casterSkirt = createFilletedShaft({
        radius: 0.078,
        height: 0.068,
        anglageBevel: 0.008,
        radialSegments: 20,
        material: aluminumMat,
      });
      casterSkirt.position.set(Math.sin(la) * 0.39, 0.01, Math.cos(la) * 0.39);
      tkCam.add(legArm, casterSkirt);
    }

    // Two-stage Houston-Fearless Pneumatic Column (charcoal outer cylinder + polished chrome inner ram)
    const pedOuterSleeve = createFilletedShaft({
      radius: 0.135,
      topRadius: 0.125,
      height: 0.64,
      baseCollarFlare: 0.025,
      neckCollarFlare: 0.02,
      anglageBevel: 0.008,
      radialSegments: 32,
      material: rcaCharcoalCrinkleMat,
    });
    pedOuterSleeve.position.y = 0.09;
    const pedChromeRam = createFilletedShaft({
      radius: 0.092,
      height: 0.56,
      neckCollarFlare: 0.028,
      anglageBevel: 0.006,
      radialSegments: 28,
      material: aluminumMat,
    });
    pedChromeRam.position.y = 0.68;

    // 3-Spoke Houston-Fearless Steering Wheel Ring (Black Bakelite Rim + 3 Chrome Spokes!)
    const steeringGroup = new THREE.Group();
    steeringGroup.position.y = 0.94;
    const steeringRim = new THREE.Mesh(
      new THREE.TorusGeometry(0.28, 0.024, 14, 36),
      rcaCharcoalCrinkleMat,
    );
    steeringRim.rotation.x = Math.PI * 0.5;
    steeringGroup.add(steeringRim);
    for (let sp = 0; sp < 3; sp++) {
      const sa = (sp / 3) * Math.PI * 2;
      const spoke = createChamferedBox({
        width: 0.026,
        height: 0.022,
        depth: 0.27,
        cornerRadius: 0.008,
        material: aluminumMat,
        castShadow: false,
      });
      spoke.position.set(Math.sin(sa) * 0.135, 0, Math.cos(sa) * 0.135);
      spoke.rotation.y = sa;
      steeringGroup.add(spoke);
    }

    // Thick Coiled Black Triaxial Camera Cable snaking across the studio floor!
    const cableCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, 0.42, -0.14),
      new THREE.Vector3(side * 0.18, 0.03, -0.46),
      new THREE.Vector3(side * 0.56, 0.028, -0.68),
      new THREE.Vector3(side * 0.34, 0.028, -1.08),
      new THREE.Vector3(side * 0.88, 0.028, -1.36),
      new THREE.Vector3(side * 1.38, 0.028, -1.58),
    ]);
    const triaxCable = new THREE.Mesh(
      new THREE.TubeGeometry(cableCurve, 28, 0.026, 10, false),
      blackRubberCableMat,
    );
    const cableAO = createContactShadowDisc({
      radiusX: 0.76,
      radiusZ: 0.62,
      opacity: 0.38,
      yOffset: 0.0035,
      name: 'CameraTriaxCableContactAO',
    });
    cableAO.position.set(side * 0.68, 0.0035, -1.02);
    tkCam.add(pedOuterSleeve, pedChromeRam, steeringGroup, triaxCable, cableAO);

    // 2. Articulated RCA TK-41C Pan-Tilt Camera Head!
    const headPivot = new THREE.Group();
    headPivot.position.set(0, 1.38, 0.04);

    // Lower Dark Charcoal Crinkle-Enamel Chassis Base (`y = -0.13`)
    const lowerChassis = createChamferedBox({
      width: 0.4,
      height: 0.17,
      depth: 0.74,
      cornerRadius: 0.045,
      material: rcaCharcoalCrinkleMat,
    });
    lowerChassis.position.y = -0.13;

    // Upper Brushed RCA Studio Gray Optical Cowling (`y = +0.07`)
    const upperCowling = createChamferedBox({
      width: 0.39,
      height: 0.28,
      depth: 0.72,
      cornerRadius: 0.065,
      material: rcaStudioGrayMat,
    });
    upperCowling.position.y = 0.07;

    // Polished Chrome Beltline Molding Strip + Hinged Top Optical Access Lid
    const chromeBelt = createChamferedBox({
      width: 0.408,
      height: 0.024,
      depth: 0.745,
      cornerRadius: 0.03,
      material: aluminumMat,
      castShadow: false,
    });
    chromeBelt.position.y = -0.042;
    const topAccessLid = createChamferedBox({
      width: 0.35,
      height: 0.028,
      depth: 0.64,
      cornerRadius: 0.04,
      material: aluminumMat,
      castShadow: false,
    });
    topAccessLid.position.y = 0.215;

    // Signature TK-41C Horizontal Side Cooling Louvers (6 Image-Orthicon heat vents per flank) + Embossed RCA Plaque!
    for (const flank of [-1, 1] as const) {
      for (let lv = 0; lv < 6; lv++) {
        const louver = createChamferedBox({
          width: 0.018,
          height: 0.016,
          depth: 0.34,
          cornerRadius: 0.004,
          material: rcaCharcoalCrinkleMat,
          castShadow: false,
        });
        louver.position.set(flank * 0.198, 0.01 + lv * 0.028, -0.12);
        headPivot.add(louver);
      }
      const badgeHolder = createChamferedBox({
        width: 0.018,
        height: 0.088,
        depth: 0.28,
        cornerRadius: 0.012,
        material: goldMat,
        castShadow: false,
      });
      badgeHolder.position.set(flank * 0.2, 0.11, 0.16);
      const badgeFace = new THREE.Mesh(new THREE.PlaneGeometry(0.25, 0.068), camBadgeFaceMat);
      badgeFace.position.set(flank * 0.211, 0.11, 0.16);
      badgeFace.rotation.y = flank > 0 ? Math.PI * 0.5 : -Math.PI * 0.5;
      headPivot.add(badgeHolder, badgeFace);
    }

    // Forward 4-Lens Mechanical Turret Plate + 3 Auxiliary Multi-Coated Turret Lenses!
    const turretDisc = createFilletedShaft({
      radius: 0.19,
      height: 0.055,
      anglageBevel: 0.006,
      radialSegments: 32,
      centered: true,
      material: rcaCharcoalCrinkleMat,
    });
    turretDisc.rotation.x = Math.PI * 0.5;
    turretDisc.position.set(0, 0.03, 0.385);
    const turretChromeHub = createFilletedShaft({
      radius: 0.042,
      height: 0.075,
      radialSegments: 20,
      centered: true,
      material: aluminumMat,
      castShadow: false,
    });
    turretChromeHub.rotation.x = Math.PI * 0.5;
    turretChromeHub.position.set(0, 0.03, 0.39);
    headPivot.add(turretDisc, turretChromeHub);

    // 3 Auxiliary Turret Prime Lenses (`90°`, `180°`, `270°` positions around turret; `0°` holds primary zoom matte-box!)
    for (const [lx, ly, lr, lh] of [
      [-0.105, 0.03, 0.042, 0.13],
      [0.105, 0.03, 0.046, 0.16],
      [0, -0.075, 0.038, 0.11],
    ] as const) {
      const auxBarrel = createFilletedShaft({
        radius: lr,
        height: lh,
        anglageBevel: 0.005,
        radialSegments: 22,
        centered: true,
        material: aluminumMat,
        castShadow: false,
      });
      auxBarrel.rotation.x = Math.PI * 0.5;
      auxBarrel.position.set(lx, ly, 0.41 + lh * 0.5);
      const auxGlass = createFilletedShaft({
        radius: lr * 0.78,
        height: 0.016,
        radialSegments: 18,
        centered: true,
        material: lensGlassMultiCoatMat,
        castShadow: false,
      });
      auxGlass.rotation.x = Math.PI * 0.5;
      auxGlass.position.set(lx, ly, 0.412 + lh);
      headPivot.add(auxBarrel, auxGlass);
    }

    // Primary Top Turret Black Anodized Zoom Barrel + Rectangular Matte-Box + 4 Angled Barn-Doors!
    const primeLens = createFilletedShaft({
      radius: 0.068,
      height: 0.22,
      anglageBevel: 0.006,
      radialSegments: 28,
      centered: true,
      material: rcaCharcoalCrinkleMat,
    });
    primeLens.rotation.x = Math.PI * 0.5;
    primeLens.position.set(0, 0.115, 0.49);

    const matteBox = createChamferedBox({
      width: 0.21,
      height: 0.16,
      depth: 0.12,
      cornerRadius: 0.02,
      bevelThickness: 0.005,
      bevelSize: 0.005,
      bevelSegments: 2,
      material: rcaCharcoalCrinkleMat,
      castShadow: false,
    });
    matteBox.position.set(0, 0.115, 0.61);

    const frontOpticGlass = createFilletedShaft({
      radius: 0.056,
      height: 0.018,
      radialSegments: 22,
      centered: true,
      material: lensGlassMultiCoatMat,
      castShadow: false,
    });
    frontOpticGlass.rotation.x = Math.PI * 0.5;
    frontOpticGlass.position.set(0, 0.115, 0.605);

    // 4 Angled Matte-Black Studio Zoom Barn-Doors!
    for (const [bx, by, rx, ry] of [
      [0, 0.095, -0.42, 0],
      [0, -0.095, 0.36, 0],
      [-0.12, 0, 0, 0.42],
      [0.12, 0, 0, -0.42],
    ] as const) {
      const bLeaf = createChamferedBox({
        width: bx === 0 ? 0.22 : 0.022,
        height: by === 0 ? 0.165 : 0.022,
        depth: 0.095,
        cornerRadius: 0.008,
        material: rcaCharcoalCrinkleMat,
        castShadow: false,
      });
      bLeaf.position.set(bx, 0.115 + by, 0.695);
      bLeaf.rotation.set(rx, ry, 0);
      headPivot.add(bLeaf);
    }

    // Rigid Top Rectangular CRT Electronic Viewfinder + Black Metal Sun-Visor Hood!
    const vfBody = createChamferedBox({
      width: 0.25,
      height: 0.17,
      depth: 0.32,
      cornerRadius: 0.032,
      bevelThickness: 0.006,
      bevelSize: 0.006,
      bevelSegments: 2,
      material: rcaStudioGrayMat,
      castShadow: false,
    });
    vfBody.position.set(0, 0.305, -0.14);
    const vfSunHood = createChamferedBox({
      width: 0.26,
      height: 0.18,
      depth: 0.14,
      cornerRadius: 0.024,
      material: rcaCharcoalCrinkleMat,
      castShadow: false,
    });
    vfSunHood.position.set(0, 0.31, -0.34);

    // Dual Rear Panning & Twist-Focus Operator Handles w/ Black Rubber Grips!
    for (const hs of [-1, 1] as const) {
      const barCurve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(hs * 0.15, -0.08, -0.32),
        new THREE.Vector3(hs * 0.24, -0.18, -0.58),
        new THREE.Vector3(hs * 0.28, -0.28, -0.78),
      ]);
      const panBar = new THREE.Mesh(
        new THREE.TubeGeometry(barCurve, 12, 0.013, 8, false),
        aluminumMat,
      );
      const grip = createFilletedShaft({
        radius: 0.022,
        height: 0.18,
        radialSegments: 14,
        centered: true,
        material: blackRubberCableMat,
        castShadow: false,
      });
      grip.position.set(hs * 0.27, -0.25, -0.72);
      grip.rotation.set(0.46, hs * 0.18, 0);
      headPivot.add(panBar, grip);
    }

    // Rectangular Chrome-Trimmed Red `"ON AIR"` Tally Lightbox perched atop front of Viewfinder!
    const tallyHousing = createChamferedBox({
      width: 0.16,
      height: 0.072,
      depth: 0.08,
      cornerRadius: 0.016,
      material: aluminumMat,
      castShadow: false,
    });
    tallyHousing.position.set(0, 0.31, 0.14);

    const tallyMat = new THREE.MeshStandardMaterial({
      color: 0xff2840,
      emissive: 0xff1e38,
      emissiveIntensity: side < 0 ? 2.25 : 0.32,
      roughness: 0.14,
    });
    const tallyLens = createChamferedBox({
      width: 0.135,
      height: 0.052,
      depth: 0.088,
      cornerRadius: 0.012,
      material: tallyMat,
      castShadow: false,
    });
    tallyLens.position.set(0, 0.31, 0.145);

    const tallyHalo = createTungstenBulbHaloSprite({
      scale: 0.28,
      opacity: side < 0 ? 0.74 : 0.1,
      colorHex: 0xff3b5c,
    });
    tallyHalo.position.set(0, 0.32, 0.2);
    (tallyMat.userData as Record<string, unknown>).haloSprite = tallyHalo;

    headPivot.add(
      lowerChassis,
      upperCowling,
      chromeBelt,
      topAccessLid,
      primeLens,
      matteBox,
      frontOpticGlass,
      vfBody,
      vfSunHood,
      tallyHousing,
      tallyLens,
      tallyHalo,
    );
    compactStaticMeshesInGroup(headPivot);
    tkCam.add(headPivot);
    compactStaticMeshesInGroup(tkCam, new Set([headPivot]));
    tkCam.visible = false;
    framingGroup.add(tkCam);

    studioCameraGroups.push(tkCam);
    camTurretHeads.push(headPivot);
    camBaseYaw.push(0);
    camTallyMats.push(tallyMat);
  }

  root.add(framingGroup);

  let activeWingOverlayMode:
    | 'NONE'
    | 'BIG_WHEEL'
    | 'GREMLIN'
    | 'PLINKO'
    | 'CURTAINS'
    | 'BARGAIN'
    | 'SHOWROOM' = 'NONE';
  let lastFramingState = { isPortrait: false, aspect: 1.6, viewportHeight: 900 };
  let rowCGlintActive = false;
  let finaleSpotlightSweepActive = false;
  let lastElapsedSec = 0;

  const syncUnifiedStudioVisibility = (): void => {
    bespokeSet.group.visible = !isStage1Painted && !isStudioHubMode;
    for (let i = 0; i < innerMarqueePillars.length; i++) {
      innerMarqueePillars[i].visible = false;
    }
    hero3DMarqueeGroup.visible = isStudioHubMode;
    marqueeCrownGroup.visible = !isStudioHubMode && activeCameraZone === 'CENTER_TOTE';
    duelPodiumsGroup.visible =
      isStudioHubMode ||
      (activeCameraZone === 'LEFT_APPARATUS' && activeWingOverlayMode === 'NONE') ||
      (activeCameraZone === 'RIGHT_SHOWCASE' && activeWingOverlayMode === 'NONE');
    const hideLeftApparatusStandins =
      activeWingOverlayMode === 'BIG_WHEEL' ||
      activeWingOverlayMode === 'GREMLIN' ||
      activeWingOverlayMode === 'PLINKO';
    const keepRightShowcaseVisible =
      activeCameraZone === 'RIGHT_SHOWCASE' ||
      activeWingOverlayMode === 'NONE' ||
      activeWingOverlayMode === 'CURTAINS' ||
      activeWingOverlayMode === 'SHOWROOM' ||
      activeWingOverlayMode === 'BARGAIN';
    leftWheelStand.visible = !hideLeftApparatusStandins;
    leftGremlinRig.visible = !hideLeftApparatusStandins;
    leftPlinkoRig.visible = !hideLeftApparatusStandins;
    rightCurtainsGroup.visible = keepRightShowcaseVisible;
    rightWingTurntable.visible = keepRightShowcaseVisible;
    const hideWingsOnPortraitHub = isStudioHubMode && lastFramingState.isPortrait;
    stageLeftWing.visible = !hideWingsOnPortraitHub;
    stageRightWing.visible = !hideWingsOnPortraitHub;
    const showHubOrFinaleAtmosphere = isStudioHubMode || finaleSpotlightSweepActive;
    hubSearchlightGroup.visible = showHubOrFinaleAtmosphere;
    hubDustMotes.visible = showHubOrFinaleAtmosphere;
    leftWingTruss.visible = activeCameraZone !== 'LEFT_APPARATUS';
    rightWingTruss.visible = activeCameraZone !== 'RIGHT_SHOWCASE';
    rowC.group.visible =
      activeCameraZone !== 'LEFT_APPARATUS' &&
      !isStudioHubMode &&
      (activeCameraZone !== 'CENTER_TOTE' || rowCGlintActive);
    for (let i = 0; i < studioCameraGroups.length; i++) {
      studioCameraGroups[i].visible = isStudioHubMode;
    }
    if (paintedCycMesh && paintedStage1Tex) {
      paintedCycMesh.visible = true;
      pleatInst.visible = true;
      auditoriumRiserGroup.visible = false;
    }
    if (isStudioHubMode || isBoardActive) {
      scheduleStageAssetsLoad();
    }
  };
  syncUnifiedStudioVisibility();

  // --------------------------------------------------------------------------
  // 8) Chiaroscuro Overhead Volumetric Studio Spotlight Cones (Aligned to Fresnel Cans!)
  // --------------------------------------------------------------------------
  const volCones: Array<{
    mesh: THREE.Mesh;
    mat: THREE.MeshBasicMaterial;
    baseOpacity: number;
    baseRotZ: number;
    phase: number;
    sweepAmp: number;
  }> = [];
  const coneSpecs: ReadonlyArray<{
    pos: [number, number, number];
    rot: [number, number, number];
    topR: number;
    botR: number;
    h: number;
    hex: number;
    opacity: number;
    sweepAmp?: number;
  }> = [
    { pos: [-2.65, 2.75, 0.45], rot: [-0.14, 0, -0.44], topR: 0.18, botR: 1.95, h: 4.85, hex: 0xffd885, opacity: 0.22, sweepAmp: 0.03 },
    { pos: [2.65, 2.75, 0.45], rot: [-0.14, 0, 0.44], topR: 0.18, botR: 1.95, h: 4.85, hex: 0xffcf72, opacity: 0.22, sweepAmp: 0.03 },
    { pos: [0, 2.85, -1.25], rot: [0.06, 0, 0], topR: 0.28, botR: 2.35, h: 5.1, hex: palette.spotTintHex, opacity: 0.14, sweepAmp: 0.025 },
    { pos: [-5.15, 2.68, -1.05], rot: [-0.12, 0, 0.24], topR: 0.19, botR: 1.85, h: 4.75, hex: 0x19d3e6, opacity: 0.2, sweepAmp: 0.055 },
    { pos: [-3.95, 2.74, -0.85], rot: [-0.1, 0, -0.18], topR: 0.17, botR: 1.65, h: 4.65, hex: 0xff9f45, opacity: 0.16, sweepAmp: 0.045 },
    { pos: [5.15, 2.68, -1.05], rot: [-0.12, 0, -0.24], topR: 0.19, botR: 1.85, h: 4.75, hex: 0xffcb5c, opacity: 0.2, sweepAmp: 0.055 },
    { pos: [3.95, 2.74, -0.85], rot: [-0.1, 0, 0.18], topR: 0.17, botR: 1.65, h: 4.65, hex: 0xffbe55, opacity: 0.16, sweepAmp: 0.045 },
  ];

  for (let i = 0; i < coneSpecs.length; i++) {
    const cs = coneSpecs[i];
    const cone = createVolumetricLightCone({
      topRadius: cs.topR,
      bottomRadius: cs.botR,
      height: cs.h,
      colorHex: cs.hex,
      opacity: cs.opacity,
      name: `OverheadStudioSpotCone_${i}`,
    });
    cone.mesh.position.set(...cs.pos);
    cone.mesh.rotation.set(...cs.rot);
    root.add(cone.mesh);
    volCones.push({
      mesh: cone.mesh,
      mat: cone.material,
      baseOpacity: cs.opacity,
      baseRotZ: cs.rot[2],
      phase: i * 1.45,
      sweepAmp: cs.sweepAmp ?? 0.045,
    });
  }

  // --------------------------------------------------------------------------
  // 9) 3 Live Booth Coup Regime Architectural Overlays (`z = -9.5m .. -12.5m`)
  // --------------------------------------------------------------------------
  const rozGroup = new THREE.Group();
  rozGroup.name = 'CoupRegimeA_RozPharma';
  rozGroup.visible = false;
  for (const sx of [-4.6, 4.6]) {
    const shoe = createFloorShoe(0.48, 0.48, 0.1, goldMat, bluedMat);
    shoe.position.set(sx, 0, -9.8);
    const post = createFilletedShaft({
      radius: 0.08,
      height: 3.1,
      anglageBevel: 0.008,
      radialSegments: 32,
      material: goldMat,
    });
    post.position.set(sx, 0.1, -9.8);
    rozGroup.add(shoe, post);
  }
  const rozCanopyBar = createChamferedBox({
    width: 9.6,
    height: 0.22,
    depth: 0.22,
    cornerRadius: 0.06,
    material: goldMat,
  });
  rozCanopyBar.position.set(0, 3.15, -9.8);
  rozGroup.add(rozCanopyBar);

  const rozBulbMats: THREE.MeshStandardMaterial[] = [];
  for (let b = 0; b < 16; b++) {
    const hex = b % 2 === 0 ? 0xe63b7a : 0xffc233;
    const bMat = new THREE.MeshStandardMaterial({
      color: hex,
      emissive: hex,
      emissiveIntensity: 0.45,
      roughness: 0.15,
    });
    const bulb = createTurnedOrb({ radius: 0.095, material: bMat, castShadow: false });
    bulb.position.set((b - 7.5) * 0.58, 3.0, -9.68);
    rozGroup.add(bulb);
    rozBulbMats.push(bMat);
  }
  root.add(rozGroup);

  const bellamyGroup = new THREE.Group();
  bellamyGroup.name = 'CoupRegimeB_BellamyUHF';
  bellamyGroup.visible = false;
  const bellamySpot = createVolumetricLightCone({
    topRadius: 0.35,
    bottomRadius: 2.45,
    height: 5.8,
    colorHex: 0xffc857,
    opacity: 0.11,
  });
  bellamySpot.mesh.position.set(0, 2.9, -0.4);
  bellamyGroup.add(bellamySpot.mesh);

  const uhfScanBars: THREE.Mesh[] = [];
  const uhfBarMat = new THREE.MeshStandardMaterial({
    color: 0xf2a922,
    emissive: 0xd98a12,
    emissiveIntensity: 1.05,
    transparent: true,
    opacity: 0.34,
    depthWrite: false,
  });
  for (let s = 0; s < 5; s++) {
    const bar = createChamferedBox({
      width: 11.5,
      height: 0.055,
      depth: 0.06,
      material: uhfBarMat,
      castShadow: false,
    });
    bar.renderOrder = 3;
    bar.position.set(0, 0.65 + s * 0.58, -11.4);
    bellamyGroup.add(bar);
    uhfScanBars.push(bar);
  }
  root.add(bellamyGroup);

  const veraGroup = new THREE.Group();
  veraGroup.name = 'CoupRegimeC_VeraForensic';
  veraGroup.visible = false;
  const worklight4000KMat = new THREE.MeshStandardMaterial({
    color: 0xfff8eb,
    emissive: 0xfff3d6,
    emissiveIntensity: 1.75,
    roughness: 0.15,
  });
  const veraGears: THREE.Group[] = [];
  for (const vx of [-2.45, 2.45]) {
    const shoe = createFloorShoe(0.5, 0.5, 0.1, aluminumMat, bluedMat);
    shoe.position.set(vx, 0, -9.4);
    const mast = createFilletedShaft({
      radius: 0.065,
      height: 2.85,
      anglageBevel: 0.008,
      radialSegments: 32,
      material: aluminumMat,
    });
    mast.position.set(vx, 0.1, -9.4);
    const bulb = createTurnedOrb({
      radius: 0.14,
      heightScale: 1.25,
      material: worklight4000KMat,
      castShadow: false,
    });
    bulb.position.set(vx, 2.55, -9.15);
    const guardRing = createNotchedBezel({
      notchShape: 'HEX',
      outerRadius: 0.22,
      innerRadius: 0.17,
      thickness: 0.05,
      material: goldMat,
    });
    guardRing.position.set(vx, 2.55, -9.15);
    const gear = createInvoluteGear({
      pitchRadius: 0.58,
      teeth: 22,
      thickness: 0.075,
      spokes: 5,
    });
    gear.position.set(vx * 0.88, 1.55, -9.22);
    veraGears.push(gear);
    veraGroup.add(shoe, mast, bulb, guardRing, gear);
  }
  root.add(veraGroup);

  // --------------------------------------------------------------------------
  // 10) Live State & Animation Envelope Controllers
  // --------------------------------------------------------------------------
  let activeRegime: CoupRegimeIdV7 = 'NONE';
  let apertureDimFactor = 1.0;

  let fresnelTimerSec = -1;
  let fresnelPeakHdr = 3.0;
  let baseCycEmissive = 0.56;
  let baseCoveEmissive = 1.15;
  let reducedMotionMode = false;

  const signControllers: Record<
    ReactiveSignIdV9,
    {
      active: boolean;
      remainingSec: number; // Infinity for persistent
    }
  > = {
    ON_THE_AIR: { active: true, remainingSec: Infinity },
    APPLAUSE: { active: false, remainingSec: 0 },
    LAUGH: { active: false, remainingSec: 0 },
    JACKPOT: { active: false, remainingSec: 0 },
  };

  const signBaseScale = new THREE.Vector3(0.94, 0.88, 1.0);
  const tmpCamFwd = new THREE.Vector3();
  const tmpCamRight = new THREE.Vector3();
  const tmpCamUp = new THREE.Vector3();
  const tmpWorldUp = new THREE.Vector3(0, 1, 0);
  const tmpLookMat = new THREE.Matrix4();

  let activeCrowdMood: CrowdMoodV9 = 'IDLE';
  let crowdMoodRemainingSec = 0;

  const applyDimmingToBackdrop = () => {
    cycMat.emissiveIntensity = baseCycEmissive * apertureDimFactor;
    coveBarMat.emissiveIntensity = baseCoveEmissive * apertureDimFactor;
    floorRingGlowMat.emissiveIntensity = (isStage1Painted ? 1.65 : 1.05) * apertureDimFactor;
    floorAmberNeonMat.emissiveIntensity = 1.48 * apertureDimFactor;
    signFaceMat.color.setScalar(Math.max(0.58, apertureDimFactor));
    if (paintedStage1Mat) {
      paintedStage1Mat.color.setScalar(Math.max(0.45, apertureDimFactor));
    }
    const standeeDim = Math.max(0.55, apertureDimFactor);
    challengerStandeeRig?.faceMaterial.color.setScalar(standeeDim);
    grantStandeeRig?.faceMaterial.color.setScalar(standeeDim);
    championStandeeRig?.faceMaterial.color.setScalar(standeeDim);
    for (let i = 0; i < bespokeSet.dimmableAcryliteMats.length; i++) {
      bespokeSet.dimmableAcryliteMats[i].emissiveIntensity = 0.82 * apertureDimFactor;
    }
    poolMatWarm.opacity = baseWarmPoolOpacity * apertureDimFactor;
    poolMatCoolL.opacity = baseCoolLPoolOpacity * apertureDimFactor;
    poolMatWarmR.opacity = baseWarmRPoolOpacity * apertureDimFactor;
    for (let i = 0; i < volCones.length; i++) {
      volCones[i].mat.opacity = volCones[i].baseOpacity * apertureDimFactor;
    }
    for (let i = 0; i < hubSearchlightPivots.length; i++) {
      hubSearchlightPivots[i].mat.opacity =
        hubSearchlightPivots[i].baseOpacity *
        (finaleSpotlightSweepActive ? 1.45 : 1.0) *
        apertureDimFactor;
    }
    for (let b = 0; b < 3; b++) {
      applyRightCurtainBayPose(b, rightCurtainAnimState.bayOpenAmt[b], lastElapsedSec);
    }
  };

  return {
    stageId,
    season: activeSeason,
    spec,
    root,
    reactiveSigns: {
      MARQUEE_TITLE: signFrame,
    },

    triggerFresnelTell(isRubySpite = false): void {
      const tellHex = isRubySpite ? 0xff1744 : 0xffb84d;
      fresnel.filamentMat.emissive.setHex(tellHex);
      fresnel.lensMat.emissive.setHex(tellHex);
      fresnelPeakHdr = 3.0;
      fresnelTimerSec = 0;
    },

    triggerRowCGlint(active: boolean): void {
      rowCGlintActive = active;
      rowC.rolledProgram.visible = active;
      rowC.brassBand.visible = active;
      rowC.glintGroup.visible = active;
      syncUnifiedStudioVisibility();
      if (!active) {
        rowC.programMat.emissiveIntensity = 0.14;
        rowC.glintFlareMat.emissiveIntensity = 0.0;
        rowC.glintFlareMat.opacity = 0.0;
      } else {
        rowC.programMat.emissiveIntensity = 2.6;
        rowC.glintFlareMat.emissiveIntensity = 3.0;
        rowC.glintFlareMat.opacity = 0.92;
      }
    },

    triggerApplauseSign(durationSec = 2.4): void {
      this.setReactiveSignState('APPLAUSE', true, Math.max(0.6, durationSec) * 1000);
    },

    setReactiveSignState(
      signId: ReactiveSignIdV9,
      active: boolean,
      durationMs?: number,
    ): void {
      const entry = signControllers[signId];
      if (!entry) return;
      entry.active = active;
      if (!active) {
        entry.remainingSec = 0;
        return;
      }
      if (durationMs === undefined) {
        entry.remainingSec = signId === 'ON_THE_AIR' ? Infinity : 2.4;
      } else if (durationMs <= 0) {
        entry.remainingSec = Infinity;
      } else {
        entry.remainingSec = Math.max(0.4, durationMs / 1000);
      }
    },

    getStudioSignStates(): Record<ReactiveSignIdV9, boolean> {
      return {
        ON_THE_AIR: signControllers.ON_THE_AIR.active,
        APPLAUSE: signControllers.APPLAUSE.active,
        LAUGH: signControllers.LAUGH.active,
        JACKPOT: signControllers.JACKPOT.active,
      };
    },

    setCrowdMood(mood: CrowdMoodV9, durationMs?: number): void {
      activeCrowdMood = mood;
      if (mood === 'IDLE') {
        crowdMoodRemainingSec = 0;
        return;
      }
      if (durationMs === undefined) {
        crowdMoodRemainingSec = 2.6;
      } else if (durationMs <= 0) {
        crowdMoodRemainingSec = Infinity;
      } else {
        crowdMoodRemainingSec = Math.max(0.4, durationMs / 1000);
      }
    },

    getCrowdMood(): CrowdMoodV9 {
      return activeCrowdMood;
    },

    getSeasonId(): SeasonIdV7 {
      return activeSeason;
    },

    setReducedMotion(reduced: boolean): void {
      reducedMotionMode = Boolean(reduced);
    },

    getRowCColliderMesh(): THREE.Mesh {
      return rowC.colliderMesh;
    },

    setVipJuryState(boonActive: boolean, baneActive: boolean): void {
      vipJury.boonMat.emissiveIntensity = boonActive ? 2.15 : 0.34;
      vipJury.baneMat.emissiveIntensity = baneActive ? 2.15 : 0.34;
    },

    setCoupRegime(regime: CoupRegimeIdV7): void {
      const effectiveRegime: CoupRegimeIdV7 = isStudioHubMode ? 'NONE' : regime;
      activeRegime = effectiveRegime;
      rozGroup.visible = effectiveRegime === 'REGIME_A_ROZ_PHARMA';
      bellamyGroup.visible = effectiveRegime === 'REGIME_B_BELLAMY_UHF';
      veraGroup.visible = effectiveRegime === 'REGIME_C_VERA_FORENSIC';

      if (effectiveRegime === 'REGIME_A_ROZ_PHARMA') {
        cycMat.color.setHex(0x66f0ff);
        cycMat.emissive.setHex(0x00e5ff);
        coveBarMat.color.setHex(0x00e5ff);
        coveBarMat.emissive.setHex(0x00e5ff);
        baseCycEmissive = 0.62;
        baseCoveEmissive = 1.35;
      } else if (effectiveRegime === 'REGIME_B_BELLAMY_UHF') {
        cycMat.color.setHex(0x9a7eff);
        cycMat.emissive.setHex(0x6540b8);
        coveBarMat.color.setHex(0x7c4dff);
        coveBarMat.emissive.setHex(0x7c4dff);
        baseCycEmissive = 0.48;
        baseCoveEmissive = 1.2;
      } else if (effectiveRegime === 'REGIME_C_VERA_FORENSIC') {
        cycMat.color.setHex(0xc4d0dc);
        cycMat.emissive.setHex(0xffeacc);
        coveBarMat.color.setHex(0xfff1d6);
        coveBarMat.emissive.setHex(0xfff1d6);
        baseCycEmissive = 0.44;
        baseCoveEmissive = 1.15;
      } else {
        cycMat.color.setHex(0xffffff);
        cycMat.emissive.setHex(0xffffff);
        coveBarMat.color.setHex(spec.coveLightHex);
        coveBarMat.emissive.setHex(spec.coveLightHex);
        baseCycEmissive = 0.56;
        baseCoveEmissive = 1.15;
      }
      applyDimmingToBackdrop();
    },

    getActiveCoupRegime(): CoupRegimeIdV7 {
      return activeRegime;
    },

    setApertureDimFactor(factor: number): void {
      apertureDimFactor = Math.max(0.2, Math.min(1.0, factor));
      applyDimmingToBackdrop();
    },

    setWingSpanX(halfSpanMeters: number, wingZ = -4.8): void {
      const clampedX = Math.max(5.8, Math.min(11.5, halfSpanMeters));
      leftWingTruss.position.set(-clampedX, 0, wingZ);
      rightWingTruss.position.set(clampedX, 0, wingZ);
    },

    setBoardActive(active: boolean): void {
      isBoardActive = Boolean(active);
      syncUnifiedStudioVisibility();
      this.setPortraitFraming?.(
        lastFramingState.isPortrait,
        lastFramingState.aspect,
        lastFramingState.viewportHeight,
      );
    },

    setStudioHubMode(hubActive: boolean): void {
      const next = Boolean(hubActive);
      if (isStudioHubMode === next) return;
      isStudioHubMode = next;
      if (next) {
        activeCameraZone = 'HUB_WIDE';
      }
      syncUnifiedStudioVisibility();
      this.setPortraitFraming?.(
        lastFramingState.isPortrait,
        lastFramingState.aspect,
        lastFramingState.viewportHeight,
      );
    },

    setActiveCameraZone(
      zone: 'HUB_WIDE' | 'CENTER_TOTE' | 'LEFT_APPARATUS' | 'RIGHT_SHOWCASE',
    ): void {
      activeCameraZone = zone;
      isStudioHubMode = zone === 'HUB_WIDE';
      if (zone === 'HUB_WIDE' || zone === 'CENTER_TOTE') {
        activeWingOverlayMode = 'NONE';
      }
      syncUnifiedStudioVisibility();
      this.setPortraitFraming?.(
        lastFramingState.isPortrait,
        lastFramingState.aspect,
        lastFramingState.viewportHeight,
      );
    },

    setActiveWingOverlayMode(
      mode: 'NONE' | 'BIG_WHEEL' | 'GREMLIN' | 'PLINKO' | 'CURTAINS' | 'BARGAIN' | 'SHOWROOM',
    ): void {
      activeWingOverlayMode = mode;
      syncUnifiedStudioVisibility();
    },

    setPodiumMatchState(
      playerCash: number,
      rivalCash: number,
      rivalName = 'CHAMPION',
      rivalPortraitAsset?: string,
      hubMode = isStudioHubMode,
      activeTurnSide: 'PLAYER' | 'RIVAL' | 'BOTH' = hubMode ? 'BOTH' : 'PLAYER',
    ): void {
      const playerDisplay = resolveContestantProfileV12().displayName;
      const shortChamp = rivalName.trim().split(/\s+/).slice(-1)[0]?.toUpperCase() || 'CHAMP';
      const playerTally = activeTurnSide === 'PLAYER' || activeTurnSide === 'BOTH';
      const rivalTally = activeTurnSide === 'RIVAL' || activeTurnSide === 'BOTH';
      challengerRig.setTallyActive(playerTally);
      championRig.setTallyActive(rivalTally);
      if (hubMode) {
        challengerRig.repaint('CHALLENGER', playerDisplay, playerTally);
        championRig.repaint('CHAMPION', shortChamp, rivalTally);
      } else {
        challengerRig.repaint(
          playerDisplay,
          `$${Math.max(0, Math.round(playerCash)).toLocaleString()}`,
          playerTally,
        );
        championRig.repaint(
          shortChamp,
          `$${Math.max(0, Math.round(rivalCash)).toLocaleString()}`,
          rivalTally,
        );
      }
      if (rivalPortraitAsset && rivalPortraitAsset !== activeChampAssetFile) {
        activeChampAssetFile = rivalPortraitAsset;
        activeChampSlot = resolveRivalStandeeSlotV11(rivalPortraitAsset);
        if (activeChampSlot.pack === 'B') {
          ensureRivalsPackBLoaded();
        }
        applyChampionSlotTextureAndUv();
      }
    },

    refreshContestantProfileV12(): void {
      ensureStagePortraitsLoaded();
      reloadChallengerStandeeTexture();
      const playerDisplay = resolveContestantProfileV12().displayName;
      const challState = challengerRig.getState();
      if (challState.readout.startsWith('$')) {
        challengerRig.repaint(playerDisplay, challState.readout, challState.tallyLit);
      } else {
        challengerRig.repaint('CHALLENGER', playerDisplay, challState.tallyLit);
      }
    },

    setStageCharacterPoses(
      grantPose: GrantStandeePoseV11,
      challengerPose: ChallengerStandeePoseV11,
      holdSec = 0,
    ): void {
      activeGrantPose = grantPose;
      activeChallengerPose = challengerPose;
      poseHoldRemainingSec = holdSec > 0 ? holdSec : 0;
      applyGrantPoseUv();
      applyChallengerPoseUv();
    },

    triggerStageCelebrationWave(durationSec = 2.4): void {
      celebrationBoostSec = Math.max(celebrationBoostSec, Math.max(0.6, durationSec));
    },

    getStandeeDiagnosticsV11(): StandeeDiagnosticsV11 {
      const grantUv = GRANT_POSE_UV_V11[activeGrantPose];
      const challUv = CHALLENGER_POSE_UV_V11[activeChallengerPose];
      const challState = challengerRig.getState();
      const champState = championRig.getState();
      const playerMeta = resolveContestantProfileV12();
      return {
        grant: {
          mounted: Boolean(grantStandeeRig && grantStandeeRig.planeMesh.parent),
          loaded: Boolean(hostPortraitTex),
          pose: activeGrantPose,
          aspectRatio: 1,
          offset: [grantUv[0], grantUv[1]],
        },
        challenger: {
          mounted: Boolean(challengerStandeeRig && challengerStandeeRig.planeMesh.parent),
          loaded: Boolean(challengerPortraitTex),
          pose: activeChallengerPose,
          aspectRatio: 1,
          offset: [challUv[0], challUv[1]],
          header: challState.header,
          readout: challState.readout,
          tallyLit: challState.tallyLit,
          textureUrl: activeChallengerTexUrl || playerMeta.standeeSheetUrl,
          characterId: playerMeta.characterId,
        },
        champion: {
          mounted: Boolean(championStandeeRig && championStandeeRig.planeMesh.parent),
          loaded: Boolean(activeChampSlot.pack === 'B' ? rivalsPackBTex : rivalsPackATex),
          pack: activeChampSlot.pack,
          aspectRatio: 1,
          offset: [activeChampSlot.uv[0], activeChampSlot.uv[1]],
          readout: champState.readout,
          tallyLit: champState.tallyLit,
        },
      };
    },

    spinLeftWingWheel(boostRadPerSec = 9.5): void {
      leftWheelBoostVel = Math.max(leftWheelBoostVel, boostRadPerSec);
    },

    setMarqueeCrownY(yMeters: number): void {
      const clampedY = THREE.MathUtils.clamp(yMeters, 1.32, 4.9);
      marqueeCrownGroup.position.set(0, clampedY, -0.14);
    },

    setPortraitFraming(
      isPortrait: boolean,
      aspect = isPortrait ? 0.52 : 1.6,
      viewportHeight = isPortrait ? 844 : 900,
    ): void {
      lastFramingState = { isPortrait, aspect, viewportHeight };
      marqueeCrownGroup.scale.setScalar(1.0);
      const hideWingsOnPortraitHub = isStudioHubMode && isPortrait;
      stageLeftWing.visible = !hideWingsOnPortraitHub;
      stageRightWing.visible = !hideWingsOnPortraitHub;
      if (isStudioHubMode && !isPortrait) {
        stageLeftWing.position.set(-5.12, 0, -1.86);
        stageRightWing.position.set(5.12, 0, -1.86);
      } else {
        stageLeftWing.position.set(-5.55, 0, -1.75);
        stageRightWing.position.set(5.55, 0, -1.75);
      }

      const isCompactPhonePortrait = isPortrait && aspect < 0.72;
      if (!isPortrait) {
        challengerPodium.position.set(-3.44, 0, -0.22);
        challengerPodium.scale.setScalar(0.86);
        championPodium.position.set(3.14, 0, -0.18);
        championPodium.scale.setScalar(0.86);
        hostLectern.position.set(-2.52, 0, -0.06);
        hostLectern.scale.setScalar(0.82);
      } else if (isCompactPhonePortrait && isStudioHubMode) {
        challengerPodium.position.set(-2.22, 0, 0.04);
        challengerPodium.scale.setScalar(0.74);
        championPodium.position.set(2.04, 0, 0.04);
        championPodium.scale.setScalar(0.75);
        hostLectern.position.set(-1.5, 0, 0.22);
        hostLectern.scale.setScalar(0.7);
      } else if (isCompactPhonePortrait) {
        // Mobile Portrait BOARD_SELECT: frame Challenger & Champion upstage-wide behind board margins (0% tile occlusion!)
        challengerPodium.position.set(-1.68, 0, -0.68);
        challengerPodium.scale.setScalar(0.64);
        championPodium.position.set(1.68, 0, -0.68);
        championPodium.scale.setScalar(0.64);
        hostLectern.position.set(-2.38, 0, -0.78);
        hostLectern.scale.setScalar(0.62);
      } else {
        // Tablet Portrait (e.g. 768x1024)
        challengerPodium.position.set(-2.36, 0, -0.28);
        challengerPodium.scale.setScalar(0.8);
        championPodium.position.set(2.18, 0, -0.24);
        championPodium.scale.setScalar(0.8);
        hostLectern.position.set(-1.72, 0, -0.18);
        hostLectern.scale.setScalar(0.74);
      }

      if (!isPortrait) {
        const isShortLandscape = viewportHeight <= 500;
        const sCrown = isShortLandscape ? 0.68 : aspect >= 1.45 ? 0.92 : 0.88;
        signBaseScale.set(sCrown, sCrown, 1.0);
        signFrame.position.set(0, isShortLandscape ? 0.1 : 0.16, 0.0);
        hero3DMarqueeGroup.scale.setScalar(aspect >= 1.45 ? 0.94 : 0.86);
        hero3DMarqueeGroup.position.set(0, 4.34, 0.16);
      } else if (aspect >= 0.7) {
        signBaseScale.set(0.84, 0.84, 1.0);
        signFrame.position.set(0, 0.14, 0.0);
        hero3DMarqueeGroup.scale.setScalar(0.82);
        hero3DMarqueeGroup.position.set(0, 4.54, 0.16);
      } else if (viewportHeight >= 700) {
        signBaseScale.set(0.76, 0.76, 1.0);
        signFrame.position.set(0, 0.12, 0.0);
        hero3DMarqueeGroup.scale.setScalar(0.81);
        hero3DMarqueeGroup.position.set(0, 4.46, 0.16);
      } else {
        signBaseScale.set(0.68, 0.68, 1.0);
        signFrame.position.set(0, 0.1, 0.0);
        hero3DMarqueeGroup.scale.setScalar(0.76);
        hero3DMarqueeGroup.position.set(0, 4.42, 0.16);
      }

      signFrame.scale.copy(signBaseScale);
      const signTopY = signFrame.position.y + 0.16 * signBaseScale.y;
      const strutOffsetX = 0.48 * signBaseScale.x;
      for (let i = 0; i < ceilingDropStruts.length; i++) {
        const sx = i === 0 ? -strutOffsetX : strutOffsetX;
        ceilingDropStruts[i].position.set(sx, signTopY - 0.04 + ceilingDropStrutLen * 0.5, -0.04);
        ceilingDropCollars[i].position.set(sx, signTopY + 0.012, -0.04);
      }
    },

    setCameraParallax(
      camPos: THREE.Vector3,
      lookAt: THREE.Vector3,
      fovDeg: number,
      aspect: number,
    ): void {
      if (paintedCycMesh) {
        const isStage1HubOrCenter =
          stageId === 'STAGE_01_IBC_DAYTIME_FUNK' &&
          (isStudioHubMode ||
            activeCameraZone === 'HUB_WIDE' ||
            activeCameraZone === 'CENTER_TOTE');
        const stage1AudienceYaw = isStage1HubOrCenter
          ? aspect < 0.85
            ? -0.44
            : aspect < 1.15
              ? -0.26
              : -0.12
          : 0;
        const parallaxYaw = reducedMotionMode ? 0 : -camPos.x * 0.012;
        paintedCycMesh.rotation.y = stage1AudienceYaw + parallaxYaw;
      }

      tmpCamFwd.subVectors(lookAt, camPos);
      if (tmpCamFwd.lengthSq() < 1e-6) return;
      tmpCamFwd.normalize();
      tmpCamRight.crossVectors(tmpCamFwd, tmpWorldUp);
      if (tmpCamRight.lengthSq() < 1e-6) tmpCamRight.set(1, 0, 0);
      else tmpCamRight.normalize();
      tmpCamUp.crossVectors(tmpCamRight, tmpCamFwd).normalize();

      const vigDist = 2.2;
      const halfH = vigDist * Math.tan(THREE.MathUtils.degToRad(fovDeg * 0.5));
      const halfW = halfH * Math.max(0.35, aspect);
      const vigW = halfW * 2.3;
      const vigH = halfH * 0.24;

      tmpLookMat.makeBasis(tmpCamRight, tmpCamUp, tmpCamFwd.clone().negate());
      floorVignetteMesh.position
        .copy(camPos)
        .addScaledVector(tmpCamFwd, vigDist)
        .addScaledVector(tmpCamUp, -halfH + vigH * 0.48);
      floorVignetteMesh.quaternion.setFromRotationMatrix(tmpLookMat);
      floorVignetteMesh.scale.set(vigW, vigH, 1);
    },

    triggerRightCurtainReveal(opts?: {
      chosenBay?: number;
      peekMs?: number;
      durationMs?: number;
      skip?: boolean;
    }): void {
      rightCurtainAnimState.targetBays.clear();
      if (typeof opts?.chosenBay === 'number' && Number.isFinite(opts.chosenBay)) {
        const clampedBay = Math.max(0, Math.min(2, Math.round(opts.chosenBay)));
        rightCurtainAnimState.targetBays.add(clampedBay);
      } else {
        rightCurtainAnimState.targetBays.add(0);
        rightCurtainAnimState.targetBays.add(1);
        rightCurtainAnimState.targetBays.add(2);
      }
      rightCurtainAnimState.peekMs = Math.max(80, opts?.peekMs ?? 350);
      rightCurtainAnimState.durationMs = Math.max(
        rightCurtainAnimState.peekMs + 150,
        opts?.durationMs ?? 1400,
      );
      rightCurtainAnimState.elapsedMs = 0;

      if (opts?.skip || reducedMotionMode) {
        rightCurtainAnimState.active = false;
        for (const b of rightCurtainAnimState.targetBays) {
          rightCurtainAnimState.bayOpenAmt[b] = 1;
          applyRightCurtainBayPose(b, 1, lastElapsedSec);
        }
        curtainDustPoints.visible = true;
        curtainMoteMat.opacity = 0.28 * apertureDimFactor;
      } else {
        rightCurtainAnimState.active = true;
        curtainDustPoints.visible = true;
      }
    },

    skipRightCurtainReveal(): void {
      const bays =
        rightCurtainAnimState.targetBays.size > 0
          ? Array.from(rightCurtainAnimState.targetBays)
          : [0, 1, 2];
      rightCurtainAnimState.active = false;
      for (const b of bays) {
        rightCurtainAnimState.bayOpenAmt[b] = 1;
        applyRightCurtainBayPose(b, 1, lastElapsedSec);
      }
      curtainDustPoints.visible = true;
      curtainMoteMat.opacity = 0.28 * apertureDimFactor;
    },

    resetRightCurtain(): void {
      rightCurtainAnimState.active = false;
      rightCurtainAnimState.elapsedMs = 0;
      rightCurtainAnimState.targetBays.clear();
      for (let b = 0; b < 3; b++) {
        rightCurtainAnimState.bayOpenAmt[b] = 0;
        applyRightCurtainBayPose(b, 0, lastElapsedSec);
      }
      curtainMoteMat.opacity = 0;
      curtainDustPoints.visible = false;
    },

    triggerFinaleSpotlightSweep(active: boolean): void {
      finaleSpotlightSweepActive = Boolean(active);
      if (active) {
        celebrationBoostSec = Math.max(celebrationBoostSec, 4.0);
        this.setReactiveSignState('JACKPOT', true, 4000);
      }
      syncUnifiedStudioVisibility();
      applyDimmingToBackdrop();
    },

    update(dtSec: number, elapsedSec: number): void {
      lastElapsedSec = elapsedSec;
      if (!reducedMotionMode) {
        if (leftWheelBoostVel > 0.01) {
          leftWingWheelRotor.rotation.z -= leftWheelBoostVel * dtSec;
          leftWheelBoostVel *= Math.exp(-dtSec * 1.45);
        } else {
          leftWingWheelRotor.rotation.z -= 0.42 * dtSec;
        }
        rightWingTurntable.rotation.y += 0.55 * dtSec;

        const gremStep = Math.floor(elapsedSec * 5.2) % gremlinSquareMats.length;
        for (let gi = 0; gi < gremlinSquareMats.length; gi++) {
          gremlinSquareMats[gi].emissiveIntensity = gi === gremStep ? 2.25 : 0.48;
        }
        for (let rb = 0; rb < rotaryBeaconSpinners.length; rb++) {
          rotaryBeaconSpinners[rb].rotation.y = elapsedSec * 6.4 + rb * Math.PI;
        }
      }

      if (poseHoldRemainingSec > 0) {
        poseHoldRemainingSec = Math.max(0, poseHoldRemainingSec - dtSec);
        if (poseHoldRemainingSec <= 0) {
          activeGrantPose = 'WELCOME';
          activeChallengerPose = 'IDLE';
          applyGrantPoseUv();
          applyChallengerPoseUv();
        }
      }
      if (celebrationBoostSec > 0) {
        celebrationBoostSec = Math.max(0, celebrationBoostSec - dtSec);
      }
      const celebBoost01 = celebrationBoostSec > 0 ? Math.min(1, celebrationBoostSec / 0.6) : 0;

      // R2 Physical 3D Stage-Right Curtain Opening & Dust Motes
      if (rightCurtainAnimState.active) {
        rightCurtainAnimState.elapsedMs += dtSec * 1000;
        const { elapsedMs, peekMs, durationMs } = rightCurtainAnimState;
        let openAmt = 0;
        if (elapsedMs < peekMs) {
          const uPeek = THREE.MathUtils.clamp(elapsedMs / peekMs, 0, 1);
          const easePeek = 1 - Math.pow(1 - uPeek, 2);
          openAmt = easePeek * 0.24;
        } else {
          const uOpen = THREE.MathUtils.clamp((elapsedMs - peekMs) / (durationMs - peekMs), 0, 1);
          const easeOpen = 1 - Math.pow(1 - uOpen, 3);
          const settle = Math.sin(uOpen * Math.PI * 2.2) * Math.exp(-uOpen * 3.4) * 0.04;
          openAmt = THREE.MathUtils.clamp(0.24 + easeOpen * 0.76 + settle, 0, 1);
        }
        for (const b of rightCurtainAnimState.targetBays) {
          rightCurtainAnimState.bayOpenAmt[b] = openAmt;
          applyRightCurtainBayPose(b, openAmt, elapsedSec);
        }
        if (elapsedMs >= durationMs) {
          rightCurtainAnimState.active = false;
          for (const b of rightCurtainAnimState.targetBays) {
            rightCurtainAnimState.bayOpenAmt[b] = 1;
            applyRightCurtainBayPose(b, 1, elapsedSec);
          }
        }
      }
      const maxBayOpen = Math.max(
        rightCurtainAnimState.bayOpenAmt[0],
        rightCurtainAnimState.bayOpenAmt[1],
        rightCurtainAnimState.bayOpenAmt[2],
      );
      if (maxBayOpen > 0.02 && rightCurtainsGroup.visible) {
        curtainDustPoints.visible = true;
        curtainMoteMat.opacity = Math.min(0.45, maxBayOpen * 0.36) * apertureDimFactor;
        if (!reducedMotionMode) {
          const posAttr = curtainMoteGeom.getAttribute('position') as THREE.BufferAttribute;
          for (let m = 0; m < curtainMoteCount; m++) {
            const bx = curtainMoteSeeds[m * 3 + 0];
            const by = curtainMoteSeeds[m * 3 + 1];
            const bz = curtainMoteSeeds[m * 3 + 2];
            const driftY = ((by + elapsedSec * 0.16 + m * 0.07) % 2.1) + 0.35;
            posAttr.setXYZ(
              m,
              bx + Math.sin(elapsedSec * 1.1 + m) * 0.06,
              driftY,
              bz + Math.cos(elapsedSec * 0.9 + m * 0.5) * 0.04,
            );
          }
          posAttr.needsUpdate = true;
        }
      } else if (!rightCurtainAnimState.active) {
        curtainDustPoints.visible = false;
      }

      // 60fps Waist-Pivoted Standee Breathing, Empathetic Lean, Celebration Hop & Rattled Shake
      if (!reducedMotionMode) {
        const crowdCheering =
          activeCrowdMood === 'APPLAUSE' ||
          activeCrowdMood === 'OVATION' ||
          activeCrowdMood === 'LAUGH';
        const crowdRattled =
          activeCrowdMood === 'GASP' || activeCrowdMood === 'SYMPATHY' || fresnelTimerSec >= 0;
        if (challengerStandeeRig) {
          const isCeleb = activeChallengerPose === 'CELEBRATING' || celebBoost01 > 0.1 || crowdCheering;
          const isSweating = activeChallengerPose === 'SWEATING';
          const breathe = Math.sin(elapsedSec * 2.2) * 0.014;
          const hop = isCeleb ? Math.abs(Math.sin(elapsedSec * 8.4)) * 0.045 : 0;
          const rattle = isSweating ? Math.sin(elapsedSec * 26.0) * 0.024 : 0;
          const lean =
            activeChallengerPose === 'LOCKING'
              ? -0.025
              : isSweating
                ? Math.sin(elapsedSec * 9.5) * 0.018 + rattle
                : Math.sin(elapsedSec * 1.1) * 0.008;
          challengerStandeeRig.planeMesh.scale.set(1.0 - breathe * 0.35, 1.0 + breathe, 1.0);
          challengerStandeeRig.planeMesh.position.y = hop;
          challengerStandeeRig.planeMesh.rotation.z = lean;
        }
        if (grantStandeeRig) {
          const isApplaud = activeGrantPose === 'APPLAUDING' || celebBoost01 > 0.1 || crowdCheering;
          const breathe = Math.sin(elapsedSec * 2.0 + 1.1) * 0.013;
          const hop = isApplaud ? Math.abs(Math.sin(elapsedSec * 7.6)) * 0.032 : 0;
          const lean =
            activeGrantPose === 'POINTING'
              ? -0.024
              : Math.sin(elapsedSec * 1.05 + 0.6) * 0.01;
          grantStandeeRig.planeMesh.scale.set(1.0 - breathe * 0.35, 1.0 + breathe, 1.0);
          grantStandeeRig.planeMesh.position.y = hop;
          grantStandeeRig.planeMesh.rotation.z = lean;
        }
        if (championStandeeRig) {
          const isRivalCeleb = celebBoost01 > 0.1 || crowdCheering;
          const isRivalRattled = crowdRattled || activeChallengerPose === 'CELEBRATING';
          const breathe = Math.sin(elapsedSec * 1.9 + 2.3) * 0.013;
          const hop = isRivalCeleb ? Math.abs(Math.sin(elapsedSec * 8.0 + 0.7)) * 0.042 : 0;
          const rattle = isRivalRattled ? Math.sin(elapsedSec * 27.5 + 0.8) * 0.018 : 0;
          const lean = Math.sin(elapsedSec * 0.95 + 1.8) * 0.009 + rattle;
          championStandeeRig.planeMesh.scale.set(1.0 - breathe * 0.35, 1.0 + breathe, 1.0);
          championStandeeRig.planeMesh.position.y = hop;
          championStandeeRig.planeMesh.rotation.z = lean;
        }
      } else {
        for (const rig of [challengerStandeeRig, grantStandeeRig, championStandeeRig]) {
          if (rig) {
            rig.planeMesh.scale.set(1, 1, 1);
            rig.planeMesh.position.y = 0;
            rig.planeMesh.rotation.z = 0;
          }
        }
      }

      // R4 HUB_WIDE & Finale Twin Searchlights + Optical Gold Crest Glint + Warm 3D Dust Motes
      if (hubSearchlightGroup.visible) {
        const finaleMult = finaleSpotlightSweepActive ? 1.55 : 1.0;
        for (let i = 0; i < hubSearchlightPivots.length; i++) {
          const sp = hubSearchlightPivots[i];
          const sweep = reducedMotionMode
            ? 0
            : Math.sin(elapsedSec * sp.speed * finaleMult + sp.phase) * sp.amp * finaleMult;
          sp.pivot.rotation.z = sp.baseZRot + sweep;
          sp.mat.opacity =
            sp.baseOpacity * (finaleSpotlightSweepActive ? 1.45 : 1.0) * apertureDimFactor;
        }
      }
      if (hubDustMotes.visible) {
        hubMoteMat.opacity =
          (reducedMotionMode ? 0.22 : finaleSpotlightSweepActive ? 0.62 : 0.46) * apertureDimFactor;
        if (!reducedMotionMode) {
          const mAttr = hubMoteGeom.getAttribute('position') as THREE.BufferAttribute;
          for (let i = 0; i < hubMoteCount; i++) {
            const sx = hubMoteSeeds[i * 3 + 0];
            const sy = hubMoteSeeds[i * 3 + 1];
            const sz = hubMoteSeeds[i * 3 + 2];
            const yDrift = 0.55 + ((sy - 0.55 + elapsedSec * 0.14 + i * 0.05) % 4.85);
            mAttr.setXYZ(
              i,
              sx + Math.sin(elapsedSec * 0.55 + i * 0.7) * 0.18,
              yDrift,
              sz + Math.cos(elapsedSec * 0.48 + i * 0.9) * 0.14,
            );
          }
          mAttr.needsUpdate = true;
        }
      }
      if (heroMarqueeGlintMesh && heroMarqueeGlintMat) {
        if (!isStudioHubMode || reducedMotionMode) {
          heroMarqueeGlintMat.opacity = 0;
        } else {
          const cycle = (elapsedSec * 0.24) % 1.0; // ~4.16s per glint sweep
          if (cycle < 0.52) {
            const u = cycle / 0.52;
            const env = Math.sin(u * Math.PI);
            heroMarqueeGlintMesh.position.x = THREE.MathUtils.lerp(-1.68, 1.68, u);
            heroMarqueeGlintMat.opacity = env * 0.65 * apertureDimFactor;
          } else {
            heroMarqueeGlintMat.opacity = 0;
          }
        }
      }

      const chaseSpeed = 4.5 + celebBoost01 * 7.5;
      const chasePhase = elapsedSec * chaseSpeed;
      for (let g = 0; g < chasingBulbGroups.length; g++) {
        const bulbs = chasingBulbGroups[g];
        for (let b = 0; b < bulbs.length; b++) {
          const wave = 0.5 + 0.5 * Math.sin(chasePhase - b * 0.95 + g * 0.6);
          const dimClamp = Math.max(0.45, apertureDimFactor);
          const emissive = (0.44 + wave * (1.35 + celebBoost01 * 0.95)) * dimClamp;
          bulbs[b].emissiveIntensity = emissive;
          const ud = bulbs[b].userData as {
            haloSprite?: THREE.Sprite;
            haloMat?: THREE.MeshBasicMaterial;
          };
          if (ud.haloSprite) {
            ud.haloSprite.material.opacity = (0.2 + wave * (0.68 + celebBoost01 * 0.25)) * dimClamp;
            const baseS = ((ud.haloSprite.userData as { baseScale?: number }).baseScale ?? 0.22);
            const s = baseS * (0.86 + wave * (0.26 + celebBoost01 * 0.16));
            ud.haloSprite.scale.set(s, s, 1);
          }
          if (ud.haloMat) {
            ud.haloMat.opacity = (0.2 + wave * (0.68 + celebBoost01 * 0.25)) * dimClamp;
          }
        }
      }

      for (const signId of ['ON_THE_AIR', 'APPLAUSE', 'LAUGH', 'JACKPOT'] as const) {
        const ctrl = signControllers[signId];
        if (ctrl.active && Number.isFinite(ctrl.remainingSec)) {
          ctrl.remainingSec = Math.max(0, ctrl.remainingSec - dtSec);
          if (ctrl.remainingSec <= 0) {
            ctrl.active = false;
          }
        }
      }

      const activeCrownMode: 'JACKPOT' | 'LAUGH' | 'APPLAUSE' | 'RESTING' = signControllers.JACKPOT.active
        ? 'JACKPOT'
        : signControllers.LAUGH.active
          ? 'LAUGH'
          : signControllers.APPLAUSE.active
            ? 'APPLAUSE'
            : 'RESTING';
      const targetCrownTex =
        activeCrownMode === 'JACKPOT'
          ? signJackpotTex
          : activeCrownMode === 'LAUGH'
            ? signLaughTex
            : activeCrownMode === 'APPLAUSE'
              ? signApplauseTex
              : signTex;
      if (signFaceMat.map !== targetCrownTex) {
        signFaceMat.map = targetCrownTex;
        signFaceMat.needsUpdate = true;
      }

      const isExcited = activeCrownMode !== 'RESTING';
      const crownPulse =
        isExcited && !reducedMotionMode
          ? 1.0 + (activeCrownMode === 'JACKPOT' ? 0.055 : 0.038) * Math.abs(Math.sin(elapsedSec * 9.0))
          : 1.0;
      signFrame.scale.set(
        signBaseScale.x * crownPulse,
        signBaseScale.y * crownPulse,
        signBaseScale.z,
      );
      crownStarburstBulbMat.emissiveIntensity =
        (isExcited ? 2.4 : 1.65) * Math.max(0.55, apertureDimFactor);

      if (activeCrowdMood !== 'IDLE' && Number.isFinite(crowdMoodRemainingSec)) {
        crowdMoodRemainingSec = Math.max(0, crowdMoodRemainingSec - dtSec);
        if (crowdMoodRemainingSec <= 0) {
          activeCrowdMood = 'IDLE';
        }
      }

      const liveCamIdx = Math.floor(elapsedSec / 6.5) % 2;
      for (let c = 0; c < camTurretHeads.length; c++) {
        const sweep = Math.sin(elapsedSec * 0.36 + c * 2.1) * 0.14;
        const nod = Math.cos(elapsedSec * 0.28 + c * 1.4) * 0.04;
        camTurretHeads[c].rotation.y = camBaseYaw[c] + sweep;
        camTurretHeads[c].rotation.x = 0.08 + nod;
        const targetTally = c === liveCamIdx ? 2.25 : 0.32;
        camTallyMats[c].emissiveIntensity +=
          (targetTally - camTallyMats[c].emissiveIntensity) * Math.min(1, dtSec * 8);
        const tallyHalo = (camTallyMats[c].userData as { haloSprite?: THREE.Sprite }).haloSprite;
        if (tallyHalo) {
          tallyHalo.material.opacity = THREE.MathUtils.clamp(
            (camTallyMats[c].emissiveIntensity - 0.25) * 0.38,
            0.08,
            0.78,
          );
        }
      }

      const spotAmpScale = reducedMotionMode
        ? 0.15
        : (1.0 + celebBoost01 * 2.1) * (finaleSpotlightSweepActive ? 1.75 : 1.0);
      const spotSpeed = (0.42 + celebBoost01 * 2.2) * (finaleSpotlightSweepActive ? 1.45 : 1.0);
      for (let i = 0; i < volCones.length; i++) {
        const vc = volCones[i];
        vc.mesh.rotation.z =
          vc.baseRotZ + Math.sin(elapsedSec * spotSpeed + vc.phase) * vc.sweepAmp * spotAmpScale;
        vc.mat.opacity =
          vc.baseOpacity *
          (1.0 + celebBoost01 * 0.42 + (finaleSpotlightSweepActive ? 0.35 : 0)) *
          apertureDimFactor;
      }

      if (fresnelTimerSec >= 0) {
        fresnelTimerSec += dtSec;
        let env = 0;
        if (fresnelTimerSec <= 0.008) {
          env = fresnelTimerSec / 0.008;
        } else if (fresnelTimerSec <= 0.118) {
          const decayT = (fresnelTimerSec - 0.008) / 0.11;
          env = Math.exp(-decayT * 3.4);
        } else {
          fresnelTimerSec = -1;
          env = 0;
        }
        const hdr = 0.24 + env * (fresnelPeakHdr - 0.24);
        fresnel.filamentMat.emissiveIntensity = hdr;
        fresnel.lensMat.emissiveIntensity = hdr * 0.92;
      }

      if (rowCGlintActive) {
        const twinkle = 2.65 + Math.sin(elapsedSec * 14.0) * 0.45;
        rowC.programMat.emissiveIntensity = twinkle * 0.85;
        rowC.glintFlareMat.emissiveIntensity = twinkle;
        rowC.glintGroup.rotation.z = elapsedSec * 1.8;
      }

      if (activeRegime === 'REGIME_A_ROZ_PHARMA') {
        const phase = Math.floor(elapsedSec * 6.0);
        for (let i = 0; i < rozBulbMats.length; i++) {
          const on = ((i + phase) & 1) === 0;
          rozBulbMats[i].emissiveIntensity = (on ? 2.25 : 0.24) * apertureDimFactor;
        }
      } else if (activeRegime === 'REGIME_B_BELLAMY_UHF') {
        for (let i = 0; i < uhfScanBars.length; i++) {
          const scroll = ((elapsedSec * 0.65 + i * 0.2) % 1.0) * 2.8;
          uhfScanBars[i].position.y = 0.45 + scroll;
        }
      } else if (activeRegime === 'REGIME_C_VERA_FORENSIC') {
        for (let i = 0; i < veraGears.length; i++) {
          veraGears[i].rotation.z = elapsedSec * (i % 2 === 0 ? 0.55 : -0.55);
        }
      }
    },

    dispose(): void {
      isDisposed = true;
      camBadgeTex.dispose();
      signTex.dispose();
      signApplauseTex.dispose();
      signLaughTex.dispose();
      signJackpotTex.dispose();
      floorVignetteTex.dispose();
      wheelDiscTex?.dispose();
      wheelDiscTex = null;
      curtainIrisTex.dispose();
      heroMarqueeGlintTex?.dispose();
      heroMarqueeGlintTex = null;
      heroMarqueeTex?.dispose();
      heroMarqueeTex = null;
      challengerPortraitTex?.dispose();
      challengerPortraitTex = null;
      hostPortraitTex?.dispose();
      hostPortraitTex = null;
      rivalsPackATex?.dispose();
      rivalsPackATex = null;
      rivalsPackBTex?.dispose();
      rivalsPackBTex = null;
      challengerStandinTex?.dispose();
      challengerStandinTex = null;
      hostStandinTex?.dispose();
      hostStandinTex = null;
      champStandinTex?.dispose();
      champStandinTex = null;
      challengerRig.tex?.dispose();
      championRig.tex?.dispose();
      hostNameplateTex?.dispose();
      hostNameplateTex = null;
      hostMedallionTex?.dispose();
      hostMedallionTex = null;
      hostMedallionCanvas = null;
      boothGlassTex?.dispose();
      paintedStage1Tex?.dispose();
      paintedStage1Tex = null;
      disposeObject3DTree(root);
    },
  };
}

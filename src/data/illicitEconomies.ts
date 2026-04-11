// Illicit economies — aggregated, model-based, or index data only.
// Sources (conceptual): Transparency International CPI; Schneider et al. shadow economy estimates;
// UNODC regional narratives for coarse route arcs. Not smuggling volumes or real-time trafficking.

export type IllicitEconomyCategory = 'corruptionCpi' | 'shadowEconomy' | 'narcoticsRoutes';

export type CorruptionTier = 'low' | 'moderate' | 'elevated' | 'high' | 'severe';

export type ShadowTier = 'modest' | 'notable' | 'large' | 'veryLarge';

export interface IllicitLayerDef {
  id: IllicitEconomyCategory;
  label: string;
  color: string;
  description: string;
}

export const ILLICIT_LAYER_DEFS: IllicitLayerDef[] = [
  {
    id: 'corruptionCpi',
    label: 'Corruption perception (CPI-style)',
    color: '#6a1b9a',
    description:
      'Survey-based governance index (ordinal buckets). Procurement and integrity risk — not proof of crime. Tooltip labels this as an index.',
  },
  {
    id: 'shadowEconomy',
    label: 'Shadow economy (model proxy)',
    color: '#37474f',
    description:
      'Composite / model estimate of informal economic activity where published. Wide uncertainty; use for relative context, not point precision.',
  },
  {
    id: 'narcoticsRoutes',
    label: 'Narcotics — macro corridors',
    color: '#c62828',
    description:
      'Coarse illustrative arcs between regions (production → transit → consumption). Not street routes or live flows.',
  },
];

export const CORRUPTION_COLORS: Record<CorruptionTier, string> = {
  low: '#e8f5e9',
  moderate: '#fff9c4',
  elevated: '#ffcc80',
  high: '#ef6c00',
  severe: '#b71c1c',
};

export const CORRUPTION_LABELS: Record<CorruptionTier, string> = {
  low: 'Lower perceived corruption (index)',
  moderate: 'Moderate (index)',
  elevated: 'Elevated (index)',
  high: 'High (index)',
  severe: 'Severe (index)',
};

/** CPI-inspired ordinal buckets (alpha-3). Missing = no overlay. */
export const CORRUPTION_DATA: Record<string, CorruptionTier> = {
  DNK: 'low',
  FIN: 'low',
  NZL: 'low',
  NOR: 'low',
  SGP: 'low',
  SWE: 'low',
  CHE: 'low',
  NLD: 'low',
  DEU: 'low',
  LUX: 'low',
  CAN: 'low',
  AUS: 'low',
  JPN: 'low',
  GBR: 'low',
  AUT: 'low',
  BEL: 'low',
  IRL: 'low',
  ISL: 'low',
  EST: 'low',
  FRA: 'moderate',
  USA: 'moderate',
  ARE: 'moderate',
  TWN: 'moderate',
  BTN: 'moderate',
  KOR: 'moderate',
  ESP: 'moderate',
  PRT: 'moderate',
  CYP: 'moderate',
  ISR: 'moderate',
  POL: 'moderate',
  CZE: 'moderate',
  SVN: 'moderate',
  CHL: 'moderate',
  URY: 'moderate',
  MLT: 'moderate',
  ITA: 'elevated',
  HUN: 'elevated',
  SVK: 'elevated',
  LVA: 'elevated',
  LTU: 'elevated',
  MYS: 'elevated',
  JOR: 'elevated',
  SAU: 'elevated',
  ZAF: 'elevated',
  GRC: 'elevated',
  MUS: 'elevated',
  CUB: 'elevated',
  BRA: 'high',
  COL: 'high',
  PER: 'high',
  IND: 'high',
  THA: 'high',
  ARG: 'high',
  MEX: 'high',
  PHL: 'high',
  TUR: 'high',
  UKR: 'high',
  BGR: 'high',
  ROU: 'high',
  PAK: 'high',
  EGY: 'high',
  NGA: 'high',
  KEN: 'high',
  IDN: 'high',
  CHN: 'high',
  RUS: 'severe',
  VEN: 'severe',
  SYR: 'severe',
  SSD: 'severe',
  SOM: 'severe',
  YEM: 'severe',
  AFG: 'severe',
  IRQ: 'severe',
  LBY: 'severe',
  COD: 'severe',
  CAF: 'severe',
  TCD: 'severe',
  ERI: 'severe',
  PRK: 'severe',
  TKM: 'severe',
  UZB: 'severe',
  KAZ: 'elevated',
  MMR: 'severe',
  BGD: 'high',
  LKA: 'moderate',
  NPL: 'elevated',
};

export const SHADOW_COLORS: Record<ShadowTier, string> = {
  modest: '#eceff1',
  notable: '#b0bec5',
  large: '#546e7a',
  veryLarge: '#263238',
};

export const SHADOW_LABELS: Record<ShadowTier, string> = {
  modest: 'Modest informal share (model band)',
  notable: 'Notable (model band)',
  large: 'Large (model band)',
  veryLarge: 'Very large (model band)',
};

/** Informal-economy proxy tiers (alpha-3). Model / literature aggregates — not ground truth. */
export const SHADOW_ECONOMY_DATA: Record<string, ShadowTier> = {
  USA: 'modest',
  DEU: 'modest',
  JPN: 'modest',
  CHE: 'modest',
  NOR: 'modest',
  AUS: 'modest',
  GBR: 'modest',
  FRA: 'modest',
  CAN: 'modest',
  NLD: 'modest',
  SWE: 'modest',
  KOR: 'notable',
  ITA: 'notable',
  ESP: 'notable',
  ISR: 'notable',
  CHL: 'notable',
  MEX: 'large',
  BRA: 'large',
  TUR: 'large',
  ARG: 'large',
  ZAF: 'large',
  THA: 'large',
  MYS: 'large',
  RUS: 'large',
  POL: 'notable',
  GRC: 'large',
  COL: 'large',
  PER: 'large',
  IND: 'veryLarge',
  NGA: 'veryLarge',
  EGY: 'veryLarge',
  PAK: 'veryLarge',
  BGD: 'veryLarge',
  IDN: 'veryLarge',
  VEN: 'veryLarge',
  UKR: 'large',
  PHL: 'large',
  KEN: 'large',
  GHA: 'large',
  TZA: 'large',
  ETH: 'large',
  MMR: 'veryLarge',
  AFG: 'veryLarge',
  YEM: 'veryLarge',
  HTI: 'veryLarge',
  BOL: 'large',
  PRY: 'notable',
};

export interface NarcoticsRoute {
  id: string;
  name: string;
  /** Macro corridor label — not a literal vessel track */
  description: string;
  coordinates: [number, number][]; // [lat, lng] — converted to GeoJSON in layer
}

export const NARCOTICS_ROUTES: NarcoticsRoute[] = [
  {
    id: 'andes-north-america',
    name: 'Andes → Central America → N. America',
    description:
      'Indicative coca-derived supply arc toward North American markets (regional aggregate).',
    coordinates: [
      [-75.5, 1.2],
      [-72, 4.5],
      [-85, 12],
      [-96, 19],
      [-106, 32],
    ],
  },
  {
    id: 'andes-europe',
    name: 'Andes → Caribbean → Europe',
    description:
      'Illustrative trans-Atlantic corridor used in UNODC regional reporting (not vessel tracks).',
    coordinates: [
      [-72, -14],
      [-60, 10],
      [-40, 35],
      [-8, 50],
    ],
  },
  {
    id: 'afghanistan-europe',
    name: 'SW Asia → Balkans → Europe',
    description: 'Macro opiate route toward European consumption (highly simplified).',
    coordinates: [
      [67.7, 34.5],
      [60, 35],
      [44, 40],
      [20, 45],
      [13, 48],
    ],
  },
  {
    id: 'golden-triangle-pacific',
    name: 'Golden Triangle → SE Asia / Pacific',
    description: 'Regional synthetic and plant-based flows within East / SE Asia (schematic).',
    coordinates: [
      [100.5, 20.3],
      [105, 18],
      [110, 14],
      [120, 10],
      [135, -25],
    ],
  },
  {
    id: 'west-africa-europe',
    name: 'West Africa → Mediterranean',
    description: 'Transit hub narrative toward EU markets (coastal / hub aggregate).',
    coordinates: [
      [-17, 14.5],
      [-5, 10],
      [5, 36],
      [12, 42],
    ],
  },
];

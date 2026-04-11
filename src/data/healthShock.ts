// Health & shock — slow-update indices and endemic context. Not outbreak surveillance.
// Sources (conceptual): GHS Index / JEE-style tiers; WHO endemicity summaries; facility open reporting.

import type { FeatureCollection, Polygon, MultiPolygon } from 'geojson';

export type HealthShockCategory = 'healthSecurity' | 'vaccineHubs' | 'diseaseBelts';

export type HealthSecurityTier = 'strong' | 'capable' | 'mixed' | 'weak' | 'critical';

export interface VaccineHub {
  id: string;
  name: string;
  country: string;
  coordinates: [number, number]; // [lng, lat]
  notes: string;
}

export interface HealthLayerDef {
  id: HealthShockCategory;
  label: string;
  color: string;
  description: string;
}

export const HEALTH_LAYER_DEFS: HealthLayerDef[] = [
  {
    id: 'healthSecurity',
    label: 'Health security (index)',
    color: '#00695c',
    description:
      'Composite preparedness / capacity tier (ordinal). Slow cadence — use for relative resilience, not live disease burden.',
  },
  {
    id: 'vaccineHubs',
    label: 'Vaccine & API manufacturing',
    color: '#0277bd',
    description:
      'Major fill-finish, bulk antigen, or API sites from public industry references — illustrative, not exhaustive.',
  },
  {
    id: 'diseaseBelts',
    label: 'Endemic disease belts',
    color: '#558b2f',
    description:
      'Static WHO-style endemicity regions (malaria / dengue). Vintage context — not current outbreak status.',
  },
];

export const HEALTH_SECURITY_COLORS: Record<HealthSecurityTier, string> = {
  strong: '#e0f2f1',
  capable: '#80cbc4',
  mixed: '#ffb74d',
  weak: '#ff8a65',
  critical: '#c62828',
};

export const HEALTH_SECURITY_LABELS: Record<HealthSecurityTier, string> = {
  strong: 'Strong capacity (index tier)',
  capable: 'Capable (index tier)',
  mixed: 'Mixed (index tier)',
  weak: 'Weak (index tier)',
  critical: 'Critical gaps (index tier)',
};

/** Ordinal health-security tiers (alpha-3). Model / index aggregate — not clinical data. */
export const HEALTH_SECURITY_DATA: Record<string, HealthSecurityTier> = {
  USA: 'strong',
  CAN: 'strong',
  GBR: 'strong',
  DEU: 'strong',
  FRA: 'strong',
  SWE: 'strong',
  NOR: 'strong',
  FIN: 'strong',
  NLD: 'strong',
  CHE: 'strong',
  AUS: 'strong',
  NZL: 'strong',
  JPN: 'strong',
  KOR: 'strong',
  ITA: 'capable',
  ESP: 'capable',
  BEL: 'capable',
  AUT: 'capable',
  IRL: 'capable',
  ISR: 'capable',
  SGP: 'capable',
  ARE: 'capable',
  TWN: 'capable',
  CHL: 'capable',
  URY: 'capable',
  CZE: 'capable',
  PRT: 'capable',
  POL: 'mixed',
  HUN: 'mixed',
  GRC: 'mixed',
  SAU: 'mixed',
  MYS: 'mixed',
  THA: 'mixed',
  ZAF: 'mixed',
  BRA: 'mixed',
  MEX: 'mixed',
  ARG: 'mixed',
  RUS: 'weak',
  TUR: 'weak',
  IRN: 'weak',
  PAK: 'weak',
  EGY: 'weak',
  NGA: 'weak',
  KEN: 'weak',
  ETH: 'weak',
  UKR: 'weak',
  IND: 'weak',
  IDN: 'weak',
  PHL: 'weak',
  VNM: 'weak',
  CHN: 'mixed',
  BGD: 'weak',
  MMR: 'critical',
  AFG: 'critical',
  YEM: 'critical',
  SSD: 'critical',
  SOM: 'critical',
  SYR: 'critical',
  CAF: 'critical',
  TCD: 'critical',
  COD: 'critical',
  MLI: 'critical',
  BFA: 'critical',
  HTI: 'critical',
  LBR: 'critical',
  SLE: 'critical',
  NER: 'critical',
};

export const vaccineHubs: VaccineHub[] = [
  {
    id: 'hub-serum',
    name: 'Serum Institute of India (Pune)',
    country: 'India',
    coordinates: [73.8567, 18.5204],
    notes: 'Large-scale vaccine fill-finish and bulk supply (public reporting).',
  },
  {
    id: 'hub-bharat',
    name: 'Bharat Biotech cluster',
    country: 'India',
    coordinates: [78.4747, 17.385],
    notes: 'R&D and manufacturing hub — illustrative point.',
  },
  {
    id: 'hub-pfizer-puurs',
    name: 'Pfizer Puurs (Belgium)',
    country: 'Belgium',
    coordinates: [4.2885, 51.0259],
    notes: 'Major mRNA fill-finish site in EU network.',
  },
  {
    id: 'hub-sanofi-fr',
    name: 'Sanofi (multiple EU sites)',
    country: 'France',
    coordinates: [2.3522, 48.8566],
    notes: 'Representative EU vaccine / antigen manufacturing footprint.',
  },
  {
    id: 'hub-moderna',
    name: 'Moderna manufacturing (US)',
    country: 'USA',
    coordinates: [-71.0589, 42.3601],
    notes: 'US mRNA network anchor (simplified).',
  },
  {
    id: 'hub-csl-seqirus',
    name: 'Seqirus / CSL (Australia)',
    country: 'Australia',
    coordinates: [144.9631, -37.8136],
    notes: 'Southern Hemisphere influenza & vaccine supply.',
  },
  {
    id: 'hub-sinovac',
    name: 'Sinovac / Beijing biotech cluster',
    country: 'China',
    coordinates: [116.4074, 39.9042],
    notes: 'Illustrative PRC vaccine production cluster.',
  },
  {
    id: 'hub-bio-manguinhos',
    name: 'Fiocruz / Bio-Manguinhos',
    country: 'Brazil',
    coordinates: [-43.1729, -22.9068],
    notes: 'Latin America public vaccine production.',
  },
  {
    id: 'hub-incepta',
    name: 'Incepta Vaccines',
    country: 'Bangladesh',
    coordinates: [90.4125, 23.8103],
    notes: 'Regional fill-finish capacity.',
  },
];

/** Coarse endemicity polygons — not outbreak polygons. Vintage ~WHO GHO summaries. */
export const DISEASE_BELTS_GEOJSON: FeatureCollection<Polygon | MultiPolygon> = {
  type: 'FeatureCollection',
  features: [
    {
      type: 'Feature',
      id: 'belt-africa-malaria',
      properties: {
        name: 'Sub-Saharan malaria belt',
        disease: 'malaria',
        vintageNote: 'Stable endemic transmission — coarse region',
        fillColor: '#33691e',
      },
      geometry: {
        type: 'Polygon',
        coordinates: [
          [
            [-18, -35],
            [52, -35],
            [52, 15],
            [-18, 15],
            [-18, -35],
          ],
        ],
      },
    },
    {
      type: 'Feature',
      id: 'belt-seasia-dengue',
      properties: {
        name: 'SE Asia dengue endemic',
        disease: 'dengue',
        vintageNote: 'Year-round / seasonal transmission — schematic',
        fillColor: '#827717',
      },
      geometry: {
        type: 'Polygon',
        coordinates: [
          [
            [92, -12],
            [142, -12],
            [142, 22],
            [92, 22],
            [92, -12],
          ],
        ],
      },
    },
    {
      type: 'Feature',
      id: 'belt-amazon-malaria',
      properties: {
        name: 'Amazon / Orinoco malaria',
        disease: 'malaria',
        vintageNote: 'Forest frontier transmission — simplified envelope',
        fillColor: '#558b2f',
      },
      geometry: {
        type: 'Polygon',
        coordinates: [
          [
            [-78, -18],
            [-44, -18],
            [-44, 5],
            [-78, 5],
            [-78, -18],
          ],
        ],
      },
    },
    {
      type: 'Feature',
      id: 'belt-india-dengue',
      properties: {
        name: 'South Asia dengue risk',
        disease: 'dengue',
        vintageNote: 'Urban & peri-urban transmission — broad envelope',
        fillColor: '#9e9d24',
      },
      geometry: {
        type: 'Polygon',
        coordinates: [
          [
            [68, 6],
            [92, 6],
            [92, 35],
            [68, 35],
            [68, 6],
          ],
        ],
      },
    },
  ],
};

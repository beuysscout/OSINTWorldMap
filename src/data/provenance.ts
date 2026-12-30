import type { TradeLaneCategory } from './tradeLanes';
import type { NaturalFeatureCategory } from './naturalFeatures';
import type { MilitaryFeatureCategory } from './militaryFeatures';
import type { ResourcesClimateCategory } from './resourcesClimate';
import type { PowerAllianceCategory } from './powerAlliances';
import type { FoodWaterCategory } from './foodWaterSystems';
import type { IllicitEconomyCategory } from './illicitEconomies';
import type { SpacePntCategory } from './spacePnt';
import type { HealthShockCategory } from './healthShock';

/**
 * How far a reader can trace a claim. Upgrade an entry only when the data itself
 * carries what the new status promises, not when a source merely seems likely.
 */
export type ProvenanceStatus = 'sourced' | 'unverified' | 'unsourced' | 'analysis';

export interface Provenance {
  status: ProvenanceStatus;
  note: string;
}

export const PROVENANCE_META: Record<ProvenanceStatus, { label: string; meaning: string }> = {
  sourced: { label: 'Sourced', meaning: 'Comes from a named provider or links to its source.' },
  unverified: {
    label: 'Source not verified',
    meaning: 'A source is named, but the values cannot be traced back to it.',
  },
  unsourced: { label: 'Unsourced', meaning: 'Entered by hand with no source recorded.' },
  analysis: { label: 'Analysis', meaning: 'A judgment or scenario, not a recorded fact.' },
};

type LayerId =
  | 'terrain'
  | TradeLaneCategory
  | NaturalFeatureCategory
  | MilitaryFeatureCategory
  | ResourcesClimateCategory
  | PowerAllianceCategory
  | FoodWaterCategory
  | IllicitEconomyCategory
  | SpacePntCategory
  | HealthShockCategory;

const sourced = (note: string): Provenance => ({ status: 'sourced', note });
const unverified = (note: string): Provenance => ({ status: 'unverified', note });
const unsourced = (note: string): Provenance => ({ status: 'unsourced', note });
const analysis = (note: string): Provenance => ({ status: 'analysis', note });

const MEMBERS = unsourced('Member list entered by hand; no source recorded.');
const SPHERE = analysis('Our grouping by treaties, economic ties and diplomatic alignment.');
const UN_VOTES = unverified(
  'Said to reflect 2022–2024 votes on Ukraine, but the resolutions are not named.',
);
const SANCTIONS = unsourced('Entered by hand as of 2024; may be out of date.');
const ROUTES = unsourced('Simplified paths and figures entered by hand; no source recorded.');
const SITES = unsourced('Locations and descriptions entered by hand; no source per site.');
const SHAPES = unsourced('Simplified shapes drawn by hand; no source recorded.');

export const LAYER_PROVENANCE: Record<LayerId, Provenance> = {
  terrain: sourced('Elevation data from Mapbox.'),

  nato: MEMBERS,
  csto: MEMBERS,
  sco: MEMBERS,
  aukus: MEMBERS,
  quad: MEMBERS,
  sphereUS: SPHERE,
  sphereChina: SPHERE,
  sphereRussia: SPHERE,
  unWestern: UN_VOTES,
  unRussiaChinaBloc: UN_VOTES,
  sanctionsUS: SANCTIONS,
  sanctionsEU: SANCTIONS,

  shipping: ROUTES,
  energy: ROUTES,
  bri: ROUTES,
  commodity: ROUTES,
  pipelines: ROUTES,
  cables: ROUTES,
  chokepoints: unsourced('Traffic figures entered by hand; no source or year recorded.'),
  ports: unsourced('Rankings and capacities entered by hand; no source or year recorded.'),

  bases: SITES,
  naval: SITES,
  nuclear: SITES,

  rivers: SHAPES,
  mountains: SHAPES,
  deserts: SHAPES,

  minerals: unverified('Names USGS and IEA overall, but gives no source per site or figure.'),
  waterStress: unverified('Names WRI Aqueduct 4.0, but holds only tiers, not the index values.'),
  foodImport: unverified('Names FAOSTAT 2021 and USDA, but holds only tiers, not import shares.'),
  climateDisplacement: unverified(
    'Names IPCC AR6, IDMC and ND-GAIN, but the method for combining them is not recorded.',
  ),

  breadbaskets: unverified('Illustrative areas; FAO is named only as a concept.'),
  fertilizerRoutes: unverified('Illustrative routes; IFA is named only in general terms.'),
  riverBasins: unverified('Illustrative paths; no specific atlas is named.'),

  corruptionCpi: unverified(
    'Tiers modeled on the Transparency International index, not its scores.',
  ),
  shadowEconomy: unverified('Tiers based loosely on Schneider et al.; no values or year recorded.'),
  narcoticsRoutes: unverified('Illustrative arcs; UNODC is named, but no specific report.'),

  launchSites: SITES,
  gnssTtc: SITES,
  teleports: SITES,

  healthSecurity: unverified('Tiers modeled on the GHS Index and JEE, not their scores.'),
  vaccineHubs: SITES,
  diseaseBelts: unverified('Coarse areas; WHO summaries are named, but no specific edition.'),
};

export const HISTORICAL_BORDERS_PROVENANCE = unsourced(
  'Borders are simplified shapes drawn by hand, and the text has no source recorded.',
);

export const SIMULATION_PROVENANCE = analysis(
  'Hypothetical scenarios. Country roles and reasons are our judgment, not forecasts.',
);

export const STORY_PROVENANCE = analysis('Story text is our interpretation and cites no sources.');

export const PROFILE_PROVENANCE = {
  overview: unsourced(
    'Overview text, government type and currency have no source recorded. World Bank figures link to theirs.',
  ),
  history: unsourced('Dates and descriptions have no source recorded.'),
  economics: unsourced(
    'Text, sectors, trade partners and challenges have no source recorded. World Bank figures link to theirs.',
  ),
  geopolitics: unsourced(
    'No source recorded, and some memberships are known to be out of date. Rivals and strategic interests are our judgment.',
  ),
  culture: unsourced('Languages, religions and highlights have no source recorded.'),
} satisfies Record<string, Provenance>;

export const RELATIONSHIP_PROVENANCE = {
  treaties: sourced('Each treaty links to a source.'),
  partnerships: MEMBERS,
  organizations: unsourced('Taken from the country profiles; some are known to be out of date.'),
  trade: unsourced('Taken from the trade partners listed in the country profiles.'),
  tensions: analysis('Taken from the rivals we list in the country profiles.'),
  culture: unsourced('Taken from the languages and religions in the country profiles.'),
  interests: analysis('Our summary of each country’s interests.'),
} satisfies Record<string, Provenance>;

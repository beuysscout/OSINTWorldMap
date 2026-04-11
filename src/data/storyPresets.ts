import type { TradeLaneCategory } from './tradeLanes';
import type { NaturalFeatureCategory } from './naturalFeatures';
import type { MilitaryFeatureCategory } from './militaryFeatures';
import type { ResourcesClimateCategory } from './resourcesClimate';
import type { PowerAllianceCategory } from './powerAlliances';
import type { FoodWaterCategory } from './foodWaterSystems';
import type { IllicitEconomyCategory } from './illicitEconomies';
import type { SpacePntCategory } from './spacePnt';
import type { HealthShockCategory } from './healthShock';

export interface LayerPreset {
  id: string;
  title: string;
  tagline: string;
  description: string;
  accentColor: string;
  trade: TradeLaneCategory[];
  natural: NaturalFeatureCategory[];
  military: MilitaryFeatureCategory[];
  resources: ResourcesClimateCategory[];
  alliances: PowerAllianceCategory[];
  foodWater: FoodWaterCategory[];
  illicit: IllicitEconomyCategory[];
  space: SpacePntCategory[];
  health: HealthShockCategory[];
}

export const STORY_PRESETS: LayerPreset[] = [
  {
    id: 'china-reach',
    title: "China's Reach",
    tagline: 'Belt & Road to global influence',
    description:
      "BRI routes, port investments, China's sphere of influence, SCO alliances, and rare earth mineral dominance paint the full picture of Beijing's global strategy.",
    accentColor: '#dc2626',
    trade: ['bri', 'shipping', 'ports'],
    natural: [],
    military: [],
    resources: ['minerals'],
    alliances: ['sco', 'sphereChina'],
    foodWater: [],
    illicit: [],
    space: [],
    health: [],
  },
  {
    id: 'energy-chokepoints',
    title: 'Energy Chokepoints',
    tagline: 'Where oil flows can be cut',
    description:
      'Energy corridors, pipelines, maritime chokepoints, and naval bases reveal the fragile arteries of the global energy system — and who can sever them.',
    accentColor: '#d97706',
    trade: ['energy', 'shipping', 'chokepoints', 'pipelines'],
    natural: [],
    military: ['naval'],
    resources: [],
    alliances: [],
    foodWater: [],
    illicit: [],
    space: [],
    health: [],
  },
  {
    id: 'new-cold-war',
    title: 'New Cold War',
    tagline: 'The world is splitting into blocs',
    description:
      'NATO, CSTO, and SCO alliances alongside US, Chinese, and Russian spheres of influence, nuclear arsenals, and sanction networks map the emerging multipolar divide.',
    accentColor: '#2563eb',
    trade: [],
    natural: [],
    military: ['nuclear', 'bases'],
    resources: [],
    alliances: [
      'nato',
      'csto',
      'sco',
      'sphereUS',
      'sphereChina',
      'sphereRussia',
      'sanctionsUS',
      'sanctionsEU',
    ],
    foodWater: [],
    illicit: [],
    space: [],
    health: [],
  },
  {
    id: 'maritime-dominance',
    title: 'Maritime Dominance',
    tagline: 'Control the seas, control the world',
    description:
      'Shipping lanes, naval bases, major ports, submarine cables, and chokepoints reveal who controls the infrastructure that moves 90% of world trade.',
    accentColor: '#0891b2',
    trade: ['shipping', 'chokepoints', 'ports', 'cables'],
    natural: [],
    military: ['naval'],
    resources: [],
    alliances: [],
    foodWater: [],
    illicit: [],
    space: [],
    health: [],
  },
  {
    id: 'climate-flashpoints',
    title: 'Climate Flashpoints',
    tagline: 'Where the next conflicts will ignite',
    description:
      'Water stress, food import dependency, and climate displacement risk converge on the same unstable regions — showing where environmental pressure will trigger the next crises.',
    accentColor: '#16a34a',
    trade: [],
    natural: ['rivers'],
    military: [],
    resources: ['waterStress', 'foodImport', 'climateDisplacement'],
    alliances: [],
    foodWater: ['riverBasins'],
    illicit: [],
    space: [],
    health: [],
  },
  {
    id: 'resource-wars',
    title: 'Resource Wars',
    tagline: 'The scramble for critical materials',
    description:
      'Critical minerals, energy pipelines, commodity flows, and military bases near resource deposits show where the next great-power competition will be fought over materials.',
    accentColor: '#7c3aed',
    trade: ['energy', 'pipelines', 'commodity'],
    natural: [],
    military: ['bases'],
    resources: ['minerals', 'waterStress'],
    alliances: [],
    foodWater: [],
    illicit: [],
    space: [],
    health: [],
  },
  {
    id: 'hydropolitics',
    title: 'Hydropolitics',
    tagline: 'Shared rivers, shared tensions',
    description:
      'Transboundary river stems, major breadbaskets, and national water-stress paint where climate and sovereignty collide — from the Nile and Mekong to the Indus and Colorado.',
    accentColor: '#0284c7',
    trade: [],
    natural: ['rivers'],
    military: [],
    resources: ['waterStress'],
    alliances: [],
    foodWater: ['riverBasins', 'breadbaskets'],
    illicit: [],
    space: [],
    health: [],
  },
  {
    id: 'food-security-web',
    title: 'Food Security Web',
    tagline: 'Breadbaskets, wheat risk, and fertilizer arteries',
    description:
      'Global grain belts, coarse fertilizer trade corridors, wheat import vulnerability, and water stress show how a crop failure or sanctions shock propagates.',
    accentColor: '#2e7d32',
    trade: ['commodity', 'shipping'],
    natural: ['rivers'],
    military: [],
    resources: ['foodImport', 'waterStress'],
    alliances: [],
    foodWater: ['breadbaskets', 'fertilizerRoutes'],
    illicit: [],
    space: [],
    health: [],
  },
  {
    id: 'shadow-enforcement',
    title: 'Shadow Enforcement',
    tagline: 'Why sanctions and alliances miss',
    description:
      'Corruption perception, informal-economy proxies, and schematic narcotics corridors alongside sanction overlays — governance and enforcement friction, not contraband accounting.',
    accentColor: '#4a148c',
    trade: [],
    natural: [],
    military: [],
    resources: [],
    alliances: ['sanctionsUS', 'sanctionsEU'],
    foodWater: [],
    illicit: ['corruptionCpi', 'shadowEconomy', 'narcoticsRoutes'],
    space: [],
    health: [],
  },
  {
    id: 'spectrum-and-sky',
    title: 'Spectrum & Sky',
    tagline: 'Launch, GNSS, and gateways',
    description:
      'Civil and test launch sites, navigation and deep-space ground segments, and major teleports — the geography of spectrum and reach, remote from trade lanes.',
    accentColor: '#0277bd',
    trade: [],
    natural: [],
    military: [],
    resources: [],
    alliances: [],
    foodWater: [],
    illicit: [],
    space: ['launchSites', 'gnssTtc', 'teleports'],
    health: [],
  },
  {
    id: 'health-shock-resilience',
    title: 'Health & Shock Risk',
    tagline: 'Preparedness, supply, endemic context',
    description:
      'Health-security tiers, vaccine and API manufacturing anchors, and static endemic belts — humanitarian and logistics framing without live outbreak claims.',
    accentColor: '#00695c',
    trade: [],
    natural: [],
    military: [],
    resources: ['climateDisplacement'],
    alliances: [],
    foodWater: [],
    illicit: [],
    space: [],
    health: ['healthSecurity', 'vaccineHubs', 'diseaseBelts'],
  },
];

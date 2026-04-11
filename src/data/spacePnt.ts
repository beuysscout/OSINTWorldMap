// Space & PNT — open / widely cited facility locations. Not operational status or real-time tasking.
// Coordinates: GeoJSON [lng, lat].

export type SpacePntCategory = 'launchSites' | 'gnssTtc' | 'teleports';

export type LaunchKind = 'civil' | 'military_test' | 'mixed';

export interface SpaceFacility {
  id: string;
  name: string;
  country: string;
  coordinates: [number, number]; // [lng, lat]
  category: SpacePntCategory;
  /** Neutral, open-source framing */
  notes: string;
  launchKind?: LaunchKind;
}

export interface SpaceLayerDef {
  id: SpacePntCategory;
  label: string;
  color: string;
  description: string;
}

export const SPACE_LAYER_DEFS: SpaceLayerDef[] = [
  {
    id: 'launchSites',
    label: 'Launch & test sites',
    color: '#1565c0',
    description:
      'Civil spaceports and known military missile / test ranges (public references). Types are indicative labels.',
  },
  {
    id: 'gnssTtc',
    label: 'GNSS · TT&C · deep space',
    color: '#00838f',
    description:
      'Major ground segments for navigation, tracking, and deep-space comms from public registries. Many networks are dual-use — shown without implying current use.',
  },
  {
    id: 'teleports',
    label: 'Teleports & gateways',
    color: '#5e35b1',
    description:
      'Large commercial teleports and gateway clusters (not every dish). Aggregate connectivity footprint.',
  },
];

export const LAUNCH_KIND_LABELS: Record<LaunchKind, string> = {
  civil: 'Civil launch',
  military_test: 'Military test range',
  mixed: 'Mixed / shared infrastructure',
};

export const spaceFacilities: SpaceFacility[] = [
  // Launch & test
  {
    id: 'lc-ksc',
    name: 'Kennedy Space Center',
    country: 'USA',
    coordinates: [-80.6043, 28.5729],
    category: 'launchSites',
    launchKind: 'civil',
    notes: 'NASA civil launch complex; also hosts commercial operators.',
  },
  {
    id: 'lc-vandenberg',
    name: 'Vandenberg SFB',
    country: 'USA',
    coordinates: [-120.5974, 34.742],
    category: 'launchSites',
    launchKind: 'military_test',
    notes: 'Polar / classified test and launch infrastructure (publicly referenced).',
  },
  {
    id: 'lc-canaveral',
    name: 'Cape Canaveral SFS',
    country: 'USA',
    coordinates: [-80.5774, 28.4889],
    category: 'launchSites',
    launchKind: 'mixed',
    notes: 'Civil and national-security launches.',
  },
  {
    id: 'lc-kourou',
    name: 'Guiana Space Centre',
    country: 'France',
    coordinates: [-52.7603, 5.2397],
    category: 'launchSites',
    launchKind: 'civil',
    notes: 'ESA / Arianespace equatorial launch site.',
  },
  {
    id: 'lc-baikonur',
    name: 'Baikonur Cosmodrome',
    country: 'Kazakhstan',
    coordinates: [63.3052, 45.965],
    category: 'launchSites',
    launchKind: 'mixed',
    notes: 'Long-running civil & government launch site (leased).',
  },
  {
    id: 'lc-plesetsk',
    name: 'Plesetsk Cosmodrome',
    country: 'Russia',
    coordinates: [41.0, 62.9253],
    category: 'launchSites',
    launchKind: 'military_test',
    notes: 'High-latitude military launch and test complex (open literature).',
  },
  {
    id: 'lc-jiuquan',
    name: 'Jiuquan Satellite Launch Center',
    country: 'China',
    coordinates: [100.291, 40.9578],
    category: 'launchSites',
    launchKind: 'mixed',
    notes: 'Inland launch site; civil and government programs.',
  },
  {
    id: 'lc-wenchang',
    name: 'Wenchang Space Launch Site',
    country: 'China',
    coordinates: [110.951, 19.6144],
    category: 'launchSites',
    launchKind: 'civil',
    notes: 'Coastal site for heavy-lift civil launches.',
  },
  {
    id: 'lc-tanegashima',
    name: 'Tanegashima Space Center',
    country: 'Japan',
    coordinates: [130.9759, 30.404],
    category: 'launchSites',
    launchKind: 'civil',
    notes: 'JAXA principal launch facility.',
  },
  {
    id: 'lc-sriharikota',
    name: 'Satish Dhawan Space Centre',
    country: 'India',
    coordinates: [80.2303, 13.7199],
    category: 'launchSites',
    launchKind: 'civil',
    notes: 'ISRO main launch range.',
  },
  {
    id: 'lc-alcantara',
    name: 'Alcântara Launch Center',
    country: 'Brazil',
    coordinates: [-44.3678, -2.3173],
    category: 'launchSites',
    launchKind: 'civil',
    notes: 'Equatorial launch site — public civil reference.',
  },
  // GNSS / TT&C / deep space
  {
    id: 'gnss-colorado',
    name: 'Schriever SFB (GPS ground segment)',
    country: 'USA',
    coordinates: [-104.7567, 38.8058],
    category: 'gnssTtc',
    notes: 'GPS operational control segment hub (public architecture).',
  },
  {
    id: 'gnss-europe-darmstadt',
    name: 'ESA ESOC',
    country: 'Germany',
    coordinates: [8.6273, 49.8711],
    category: 'gnssTtc',
    notes: 'European space operations centre — Galileo & missions.',
  },
  {
    id: 'gnss-kourou-ttc',
    name: 'Galileo ground station (Kourou)',
    country: 'French Guiana',
    coordinates: [-52.8067, 5.2511],
    category: 'gnssTtc',
    notes: 'GNSS sensor station in public Galileo network descriptions.',
  },
  {
    id: 'gnss-beijing',
    name: 'BeiDou operations cluster (Beijing area)',
    country: 'China',
    coordinates: [116.4074, 39.9042],
    category: 'gnssTtc',
    notes: 'Representative ground-control cluster for BeiDou (public overviews).',
  },
  {
    id: 'gnss-moscow',
    name: 'GLONASS control segment (Moscow region)',
    country: 'Russia',
    coordinates: [37.6173, 55.7558],
    category: 'gnssTtc',
    notes: 'Illustrative control-network anchor (open references).',
  },
  {
    id: 'ds-canberra',
    name: 'Canberra Deep Space Communication Complex',
    country: 'Australia',
    coordinates: [148.9799, -35.4023],
    category: 'gnssTtc',
    notes: 'NASA / CSIRO deep-space antennas.',
  },
  {
    id: 'ds-madrid',
    name: 'Madrid Deep Space Communications Complex',
    country: 'Spain',
    coordinates: [-4.2506, 40.4319],
    category: 'gnssTtc',
    notes: 'NASA DSN node.',
  },
  {
    id: 'ds-goldstone',
    name: 'Goldstone Deep Space Communications Complex',
    country: 'USA',
    coordinates: [-116.8064, 35.4264],
    category: 'gnssTtc',
    notes: 'Major DSN site (Mojave Desert).',
  },
  // Teleports / gateways
  {
    id: 'tp-telehouse',
    name: 'London / Docklands teleports cluster',
    country: 'UK',
    coordinates: [-0.0167, 51.5074],
    category: 'teleports',
    notes: 'Major European fiber + satellite gateway hub (aggregate).',
  },
  {
    id: 'tp-nj',
    name: 'New Jersey / NYC teleports',
    country: 'USA',
    coordinates: [-74.1724, 40.7357],
    category: 'teleports',
    notes: 'North American gateway concentration.',
  },
  {
    id: 'tp-singapore',
    name: 'Singapore teleport / cable landing cluster',
    country: 'Singapore',
    coordinates: [103.8198, 1.3521],
    category: 'teleports',
    notes: 'Regional hub for subsea + satellite backhaul.',
  },
  {
    id: 'tp-dubai',
    name: 'Dubai Media City / teleport hub',
    country: 'UAE',
    coordinates: [55.1867, 25.095],
    category: 'teleports',
    notes: 'Middle East broadcast and VSAT gateway.',
  },
  {
    id: 'tp-luxembourg',
    name: 'Betzdorf (SES) teleport',
    country: 'Luxembourg',
    coordinates: [6.3186, 49.6818],
    category: 'teleports',
    notes: 'Major commercial GEO operator ground segment.',
  },
  {
    id: 'tp-hongkong',
    name: 'Hong Kong satellite earth stations',
    country: 'Hong Kong',
    coordinates: [114.1694, 22.3193],
    category: 'teleports',
    notes: 'Asia-Pacific gateway cluster (simplified point).',
  },
];

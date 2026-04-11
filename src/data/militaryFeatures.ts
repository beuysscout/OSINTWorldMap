// All coordinates are GeoJSON [lng, lat]
// Sources: publicly available open-source intelligence; no classified data.

export type MilitaryFeatureCategory = 'bases' | 'naval' | 'nuclear';

export type MilitaryNation =
  | 'US'
  | 'RU'
  | 'CN'
  | 'UK'
  | 'FR'
  | 'NATO'
  | 'IN'
  | 'PK'
  | 'IL'
  | 'KP'
  | 'IR'
  | 'AU';

export interface MilitaryInstallation {
  id: string;
  name: string;
  category: MilitaryFeatureCategory;
  nation: MilitaryNation;
  coordinates: [number, number]; // [lng, lat]
  description?: string;
  /** For nuclear sites: type of facility */
  facilityType?: string;
}

export interface MilitaryLayerDef {
  id: MilitaryFeatureCategory;
  label: string;
  color: string;
  description: string;
}

export const MILITARY_LAYER_DEFS: MilitaryLayerDef[] = [
  {
    id: 'bases',
    label: 'Military Bases',
    color: '#ef5350',
    description: 'Major overseas and forward-deployed land military installations',
  },
  {
    id: 'naval',
    label: 'Naval Bases',
    color: '#42a5f5',
    description: 'Major naval stations and fleet home ports',
  },
  {
    id: 'nuclear',
    label: 'Nuclear Sites',
    color: '#ff9800',
    description: 'Publicly known nuclear weapons storage, production, and test sites',
  },
];

// Nation display names for tooltips
export const NATION_LABELS: Record<MilitaryNation, string> = {
  US: 'United States',
  RU: 'Russia',
  CN: 'China',
  UK: 'United Kingdom',
  FR: 'France',
  NATO: 'NATO',
  IN: 'India',
  PK: 'Pakistan',
  IL: 'Israel',
  KP: 'North Korea',
  IR: 'Iran',
  AU: 'Australia',
};

// Colors by nation — used for circle fill in the bases/naval layers
export const NATION_COLORS: Record<MilitaryNation, string> = {
  US: '#2196f3',
  RU: '#f44336',
  CN: '#ff5722',
  UK: '#9c27b0',
  FR: '#4caf50',
  NATO: '#00bcd4',
  IN: '#ff9800',
  PK: '#8bc34a',
  IL: '#3f51b5',
  KP: '#e91e63',
  IR: '#607d8b',
  AU: '#009688',
};

// ── Land Military Bases ───────────────────────────────────────────────────────

export const militaryBases: MilitaryInstallation[] = [
  // United States — Europe
  {
    id: 'base-ramstein',
    name: 'Ramstein Air Base',
    category: 'bases',
    nation: 'US',
    coordinates: [7.6, 49.44],
    description: 'USAF hub in Europe; HQ US Air Forces in Europe. Key airlift and logistics node.',
  },
  {
    id: 'base-grafenwöhr',
    name: 'USAG Grafenwöhr',
    category: 'bases',
    nation: 'US',
    coordinates: [11.97, 49.7],
    description: 'Largest US Army training area in Europe; primary ground forces hub.',
  },
  {
    id: 'base-bondsteel',
    name: 'Camp Bondsteel',
    category: 'bases',
    nation: 'US',
    coordinates: [21.32, 42.36],
    description: 'Largest US base in the Balkans; built post-Kosovo War 1999.',
  },
  {
    id: 'base-kogalniceanu',
    name: 'Mihail Kogălniceanu AB',
    category: 'bases',
    nation: 'US',
    coordinates: [28.49, 44.36],
    description:
      'Romanian air base; NATO eastern flank staging area significantly expanded post-2022.',
  },
  {
    id: 'base-rota',
    name: 'Naval Station Rota',
    category: 'bases',
    nation: 'US',
    coordinates: [-6.35, 36.64],
    description: 'US–Spain joint facility; key Atlantic and Mediterranean access point.',
  },
  {
    id: 'base-incirlik',
    name: 'İncirlik Air Base',
    category: 'bases',
    nation: 'US',
    coordinates: [35.43, 37.0],
    description: 'USAF base in Turkey; hosts NATO nuclear weapons (B61 gravity bombs).',
  },
  {
    id: 'base-lakenheath',
    name: 'RAF Lakenheath',
    category: 'bases',
    nation: 'US',
    coordinates: [0.56, 52.41],
    description: 'Largest USAF base in UK; home of F-35A fighter wing.',
  },
  // United States — Middle East
  {
    id: 'base-aludeid',
    name: 'Al Udeid Air Base',
    category: 'bases',
    nation: 'US',
    coordinates: [51.31, 25.12],
    description: 'Largest US military installation in Middle East; CENTCOM forward HQ, Qatar.',
  },
  {
    id: 'base-aldhafra',
    name: 'Al Dhafra Air Base',
    category: 'bases',
    nation: 'US',
    coordinates: [54.5, 24.24],
    description: 'USAF base in UAE; hosts U-2, F-35, RQ-4 reconnaissance assets.',
  },
  {
    id: 'base-arifjan',
    name: 'Camp Arifjan',
    category: 'bases',
    nation: 'US',
    coordinates: [48.1, 29.1],
    description: 'Major US Army logistics base in Kuwait; pre-positioned equipment for region.',
  },
  {
    id: 'base-lemonnier',
    name: 'Camp Lemonnier',
    category: 'bases',
    nation: 'US',
    coordinates: [43.15, 11.55],
    description: 'Only permanent US base in Africa; AFRICOM operations hub in Djibouti.',
  },
  // United States — Pacific
  {
    id: 'base-humphreys',
    name: 'Camp Humphreys',
    category: 'bases',
    nation: 'US',
    coordinates: [127.02, 37.01],
    description: 'Largest US overseas base by area; USFK HQ south of Seoul, South Korea.',
  },
  {
    id: 'base-kadena',
    name: 'Kadena Air Base',
    category: 'bases',
    nation: 'US',
    coordinates: [127.77, 26.36],
    description: 'Largest USAF base in Asia; key hub for Western Pacific operations, Okinawa.',
  },
  {
    id: 'base-andersen',
    name: 'Andersen AFB',
    category: 'bases',
    nation: 'US',
    coordinates: [144.93, 13.58],
    description: 'USAF strategic bomber and ISR hub in Guam; critical Pacific deterrence node.',
  },
  {
    id: 'base-diegogarcia',
    name: 'Diego Garcia',
    category: 'bases',
    nation: 'US',
    coordinates: [72.41, -7.32],
    description: 'Joint US–UK base in BIOT; B-52 and submarine support in the Indian Ocean.',
  },
  {
    id: 'base-guantanamo',
    name: 'Guantanamo Bay',
    category: 'bases',
    nation: 'US',
    coordinates: [-75.1, 19.9],
    description: 'Oldest US overseas base; detention facility and Naval Station, Cuba.',
  },
  // Russia
  {
    id: 'base-khmeimim',
    name: 'Khmeimim Air Base',
    category: 'bases',
    nation: 'RU',
    coordinates: [35.79, 35.6],
    description:
      'Main Russian air operations base in Syria; established 2015, key Middle East projection.',
  },
  {
    id: 'base-gyumri',
    name: 'Base 102 Gyumri',
    category: 'bases',
    nation: 'RU',
    coordinates: [43.87, 40.79],
    description: 'Russian military base in Armenia; S-300 air defense systems and ground troops.',
  },
  {
    id: 'base-kant',
    name: 'Kant Air Base',
    category: 'bases',
    nation: 'RU',
    coordinates: [74.84, 42.86],
    description: 'Russian CSTO air base in Kyrgyzstan; Su-25 aircraft and helicopter assets.',
  },
  {
    id: 'base-gudauta',
    name: 'Gudauta Base',
    category: 'bases',
    nation: 'RU',
    coordinates: [41.12, 43.1],
    description: 'Russian base in Abkhazia (occupied Georgian territory) since 2008.',
  },
  {
    id: 'base-khankala',
    name: 'Khankala Air Base',
    category: 'bases',
    nation: 'RU',
    coordinates: [45.77, 43.36],
    description: 'Main Russian military air base in Chechnya.',
  },
  // China
  {
    id: 'base-djibouti-cn',
    name: 'PLA Support Base Djibouti',
    category: 'bases',
    nation: 'CN',
    coordinates: [43.28, 11.52],
    description:
      "China's first and only acknowledged overseas military base; logistics and naval support.",
  },
  {
    id: 'base-fiery-cross',
    name: 'Fiery Cross Reef',
    category: 'bases',
    nation: 'CN',
    coordinates: [114.22, 9.55],
    description:
      'Artificial island base in Spratlys (disputed); runway, radar, and missile systems (OSINT).',
  },
  {
    id: 'base-mischief-reef',
    name: 'Mischief Reef',
    category: 'bases',
    nation: 'CN',
    coordinates: [115.53, 9.92],
    description:
      'Artificial island installation in disputed Spratlys; structures and military facilities.',
  },
  {
    id: 'base-subi-reef',
    name: 'Subi Reef',
    category: 'bases',
    nation: 'CN',
    coordinates: [114.08, 10.92],
    description: 'Artificial island in Spratlys; airstrip and military garrison.',
  },
  {
    id: 'base-woody-island',
    name: 'Woody Island (Yongxing)',
    category: 'bases',
    nation: 'CN',
    coordinates: [112.34, 16.84],
    description:
      'Chinese garrison in disputed Paracels; YJ-12B anti-ship and HQ-9B SAM systems (OSINT).',
  },
  // United Kingdom
  {
    id: 'base-akrotiri',
    name: 'RAF Akrotiri',
    category: 'bases',
    nation: 'UK',
    coordinates: [32.98, 34.58],
    description:
      'UK Sovereign Base Area in Cyprus; key Middle East and Eastern Mediterranean staging base.',
  },
  {
    id: 'base-gibraltar',
    name: 'Gibraltar Garrison',
    category: 'bases',
    nation: 'UK',
    coordinates: [-5.35, 36.14],
    description:
      'UK-controlled territory at the Strait of Gibraltar; commands Atlantic–Mediterranean passage.',
  },
  {
    id: 'base-falklands',
    name: 'Mount Pleasant Complex',
    category: 'bases',
    nation: 'UK',
    coordinates: [-58.45, -51.82],
    description:
      'UK military hub in the Falkland Islands; Typhoon fighters, garrison, and naval support.',
  },
  // France
  {
    id: 'base-djibouti-fr',
    name: 'COS Djibouti (Camp Lemonnier)',
    category: 'bases',
    nation: 'FR',
    coordinates: [43.09, 11.57],
    description: 'French base in Djibouti; largest French overseas garrison (~1,500 troops).',
  },
  {
    id: 'base-abidjan',
    name: "Forces Côte d'Ivoire",
    category: 'bases',
    nation: 'FR',
    coordinates: [-4.02, 5.35],
    description:
      'French military presence in Abidjan; regional rapid reaction force for West Africa.',
  },
  {
    id: 'base-ndjamena',
    name: "N'Djamena Air Base",
    category: 'bases',
    nation: 'FR',
    coordinates: [15.04, 12.13],
    description: 'French base in Chad; Operation Barkhane HQ and Sahel counterterrorism hub.',
  },
  {
    id: 'base-uae-fr',
    name: 'Al Minhad Air Base',
    category: 'bases',
    nation: 'FR',
    coordinates: [55.37, 25.03],
    description: 'French air base in UAE; key Gulf deployment hub (Base Aérienne 104).',
  },
];

// ── Naval Bases ───────────────────────────────────────────────────────────────

export const navalBases: MilitaryInstallation[] = [
  // United States
  {
    id: 'naval-norfolk',
    name: 'Naval Station Norfolk',
    category: 'naval',
    nation: 'US',
    coordinates: [-76.3, 36.93],
    description: "World's largest naval base; HQ US Fleet Forces Command and 2nd Fleet.",
  },
  {
    id: 'naval-sandiego',
    name: 'Naval Base San Diego',
    category: 'naval',
    nation: 'US',
    coordinates: [-117.21, 32.67],
    description: 'Primary homeport of the US Pacific Fleet surface forces.',
  },
  {
    id: 'naval-bremerton',
    name: 'Naval Base Kitsap',
    category: 'naval',
    nation: 'US',
    coordinates: [-122.65, 47.56],
    description: 'Homeport of US Pacific Trident SSBN fleet; major submarine and carrier base.',
  },
  {
    id: 'naval-kingsday',
    name: 'Naval Submarine Base Kings Bay',
    category: 'naval',
    nation: 'US',
    coordinates: [-81.91, 30.8],
    description: 'Homeport of US Atlantic Trident SSBN fleet, Georgia.',
  },
  {
    id: 'naval-yokosuka',
    name: 'Fleet Activities Yokosuka',
    category: 'naval',
    nation: 'US',
    coordinates: [139.67, 35.29],
    description: 'Largest US naval base in Western Pacific; homeport USS Ronald Reagan (CVN-76).',
  },
  {
    id: 'naval-sasebo',
    name: 'Fleet Activities Sasebo',
    category: 'naval',
    nation: 'US',
    coordinates: [129.73, 33.16],
    description: 'US naval base in Japan; homeport of amphibious ready groups.',
  },
  {
    id: 'naval-bahrain',
    name: 'NSA Bahrain (5th Fleet HQ)',
    category: 'naval',
    nation: 'US',
    coordinates: [50.59, 26.22],
    description:
      'HQ US Naval Forces Central Command and 5th Fleet; controls Persian Gulf–Indian Ocean.',
  },
  {
    id: 'naval-changi',
    name: 'Changi Naval Base',
    category: 'naval',
    nation: 'US',
    coordinates: [103.99, 1.32],
    description: 'Singapore naval base with US access rights; key Malacca Strait logistics hub.',
  },
  // Russia
  {
    id: 'naval-severomorsk',
    name: 'Severomorsk (Northern Fleet HQ)',
    category: 'naval',
    nation: 'RU',
    coordinates: [33.42, 69.07],
    description: 'HQ Russian Northern Fleet; primary SSBN and nuclear submarine base.',
  },
  {
    id: 'naval-vladivostok',
    name: 'Vladivostok (Pacific Fleet HQ)',
    category: 'naval',
    nation: 'RU',
    coordinates: [131.89, 43.12],
    description: 'HQ Russian Pacific Fleet; significant surface combatant and submarine force.',
  },
  {
    id: 'naval-novorossiysk',
    name: 'Novorossiysk Naval Base',
    category: 'naval',
    nation: 'RU',
    coordinates: [37.77, 44.72],
    description:
      'Primary Russian Black Sea Fleet base since Sevastopol became contested post-2022.',
  },
  {
    id: 'naval-tartus',
    name: 'Tartus Naval Base',
    category: 'naval',
    nation: 'RU',
    coordinates: [35.87, 34.89],
    description: "Russia's only Mediterranean naval base in Syria; expanded under 2017 agreement.",
  },
  {
    id: 'naval-baltiysk',
    name: 'Baltiysk Naval Base',
    category: 'naval',
    nation: 'RU',
    coordinates: [19.92, 54.65],
    description: 'HQ Russian Baltic Fleet in Kaliningrad exclave; NATO eastern flank concern.',
  },
  // China
  {
    id: 'naval-yulin',
    name: 'Yulin Naval Base',
    category: 'naval',
    nation: 'CN',
    coordinates: [109.54, 18.22],
    description:
      'Major PLAN base in Hainan; hosts Type 094 Jin-class SSBNs and nuclear submarines.',
  },
  {
    id: 'naval-zhanjiang',
    name: 'Zhanjiang Naval Base',
    category: 'naval',
    nation: 'CN',
    coordinates: [110.37, 21.22],
    description: 'HQ PLAN Southern Theater Navy; primary South China Sea fleet command.',
  },
  {
    id: 'naval-qingdao',
    name: 'Qingdao Naval Base',
    category: 'naval',
    nation: 'CN',
    coordinates: [120.38, 36.15],
    description: 'HQ PLAN Northern Theater Navy; Shandong carrier strike group homeport.',
  },
  {
    id: 'naval-ningbo',
    name: 'Ningbo Naval Base',
    category: 'naval',
    nation: 'CN',
    coordinates: [122.07, 29.87],
    description: 'HQ PLAN Eastern Theater Navy; key base opposite Taiwan Strait.',
  },
  // United Kingdom
  {
    id: 'naval-portsmouth',
    name: 'HMNB Portsmouth',
    category: 'naval',
    nation: 'UK',
    coordinates: [-1.12, 50.81],
    description: 'Principal UK surface fleet base; homeport HMS Queen Elizabeth carrier.',
  },
  {
    id: 'naval-clyde',
    name: 'HMNB Clyde (Faslane)',
    category: 'naval',
    nation: 'UK',
    coordinates: [-4.82, 56.07],
    description: 'Sole UK SSBN base; homeport of Vanguard-class Trident submarines.',
  },
  // France
  {
    id: 'naval-toulon',
    name: 'Toulon Naval Base',
    category: 'naval',
    nation: 'FR',
    coordinates: [5.93, 43.12],
    description: 'Main French Navy base; homeport Charles de Gaulle (R91) carrier.',
  },
  {
    id: 'naval-brest',
    name: 'Brest Naval Base',
    category: 'naval',
    nation: 'FR',
    coordinates: [-4.49, 48.38],
    description: 'Homeport of French SSBN fleet (Île Longue); Atlantic fleet command.',
  },
  // India
  {
    id: 'naval-visakhapatnam',
    name: 'INS Visakhapatnam',
    category: 'naval',
    nation: 'IN',
    coordinates: [83.31, 17.71],
    description: 'HQ Indian Eastern Naval Command; homeport INS Arihant SSBN.',
  },
  {
    id: 'naval-mumbai',
    name: 'INS Shikra / Mumbai',
    category: 'naval',
    nation: 'IN',
    coordinates: [72.82, 18.92],
    description: 'HQ Indian Western Naval Command; INS Vikrant carrier homeport.',
  },
  // Australia
  {
    id: 'naval-garden-island',
    name: 'HMAS Stirling / Garden Island',
    category: 'naval',
    nation: 'AU',
    coordinates: [115.69, -32.12],
    description: "Australia's primary western naval base; designated future AUKUS SSN homeport.",
  },
];

// ── Nuclear Sites ─────────────────────────────────────────────────────────────

export const nuclearSites: MilitaryInstallation[] = [
  // United States — B61 NATO nuclear sharing
  {
    id: 'nuke-buchel',
    name: 'Büchel Air Base',
    category: 'nuclear',
    nation: 'US',
    coordinates: [7.06, 50.17],
    description: 'NATO nuclear sharing site; estimated 20 B61 gravity bombs, Germany.',
    facilityType: 'NATO Nuclear Storage',
  },
  {
    id: 'nuke-kleine-brogel',
    name: 'Kleine Brogel Air Base',
    category: 'nuclear',
    nation: 'NATO',
    coordinates: [5.47, 51.17],
    description: 'NATO nuclear sharing site; estimated 20 B61 gravity bombs, Belgium.',
    facilityType: 'NATO Nuclear Storage',
  },
  {
    id: 'nuke-volkel',
    name: 'Volkel Air Base',
    category: 'nuclear',
    nation: 'NATO',
    coordinates: [5.71, 51.66],
    description: 'NATO nuclear sharing site; estimated 20 B61 gravity bombs, Netherlands.',
    facilityType: 'NATO Nuclear Storage',
  },
  {
    id: 'nuke-ghedi',
    name: 'Ghedi Air Base',
    category: 'nuclear',
    nation: 'NATO',
    coordinates: [10.27, 45.4],
    description: 'NATO nuclear sharing site; B61 bombs hosted alongside Italian PA-200 Tornados.',
    facilityType: 'NATO Nuclear Storage',
  },
  {
    id: 'nuke-aviano',
    name: 'Aviano Air Base',
    category: 'nuclear',
    nation: 'US',
    coordinates: [12.6, 46.03],
    description: 'NATO nuclear sharing site; estimated 50 B61 bombs, Italy. USAF F-16s certified.',
    facilityType: 'NATO Nuclear Storage',
  },
  {
    id: 'nuke-incirlik-nuclear',
    name: 'İncirlik — Nuclear Vault',
    category: 'nuclear',
    nation: 'NATO',
    coordinates: [35.43, 37.0],
    description:
      'NATO nuclear sharing site in Turkey; ~50 B61 bombs. Access periodically contested.',
    facilityType: 'NATO Nuclear Storage',
  },
  // United States — ICBM fields
  {
    id: 'nuke-minot',
    name: 'Minot AFB',
    category: 'nuclear',
    nation: 'US',
    coordinates: [-101.36, 48.42],
    description: '150 Minuteman III ICBMs; B-52H bombers. "Only the Best Come North."',
    facilityType: 'ICBM Field / Bomber Base',
  },
  {
    id: 'nuke-malmstrom',
    name: 'Malmstrom AFB',
    category: 'nuclear',
    nation: 'US',
    coordinates: [-111.19, 47.51],
    description: '150 Minuteman III ICBMs across Montana missile fields.',
    facilityType: 'ICBM Field',
  },
  {
    id: 'nuke-warrren',
    name: 'FE Warren AFB',
    category: 'nuclear',
    nation: 'US',
    coordinates: [-104.87, 41.14],
    description: '150 Minuteman III ICBMs across Wyoming, Colorado, and Nebraska.',
    facilityType: 'ICBM Field',
  },
  {
    id: 'nuke-whiteman',
    name: 'Whiteman AFB',
    category: 'nuclear',
    nation: 'US',
    coordinates: [-93.55, 38.73],
    description: 'Home of B-2 Spirit nuclear stealth bombers; 20 aircraft.',
    facilityType: 'Nuclear Bomber Base',
  },
  // Russia
  {
    id: 'nuke-engels',
    name: 'Engels-2 Air Base',
    category: 'nuclear',
    nation: 'RU',
    coordinates: [46.17, 51.87],
    description: 'Primary Russian strategic bomber base; Tu-160 Blackjack and Tu-95 Bear aircraft.',
    facilityType: 'Nuclear Bomber Base',
  },
  {
    id: 'nuke-olenya',
    name: 'Olenya Air Base',
    category: 'nuclear',
    nation: 'RU',
    coordinates: [31.98, 68.15],
    description: 'Tu-22M3 Backfire bombers; Arctic nuclear strike capability.',
    facilityType: 'Nuclear Bomber Base',
  },
  {
    id: 'nuke-kozelsk',
    name: 'Kozelsk ICBM Field',
    category: 'nuclear',
    nation: 'RU',
    coordinates: [35.75, 54.0],
    description: 'SS-19 / RS-18 Stiletto ICBM silo field, western Russia.',
    facilityType: 'ICBM Field',
  },
  {
    id: 'nuke-tatishchevo',
    name: 'Tatishchevo ICBM Base',
    category: 'nuclear',
    nation: 'RU',
    coordinates: [45.5, 51.75],
    description: "RS-12M2 Topol-M / RS-24 Yars silos; one of Russia's largest ICBM garrisons.",
    facilityType: 'ICBM Field',
  },
  {
    id: 'nuke-uzhur',
    name: 'Uzhur ICBM Field',
    category: 'nuclear',
    nation: 'RU',
    coordinates: [89.83, 55.3],
    description: 'RS-20 Voevoda / SS-18 Satan heavy ICBM silo field, Siberia.',
    facilityType: 'ICBM Field',
  },
  {
    id: 'nuke-severodvinsk-nuke',
    name: 'Severodvinsk (Sevmash)',
    category: 'nuclear',
    nation: 'RU',
    coordinates: [39.82, 64.56],
    description: 'Sevmash shipyard; constructs Borei-A SSBNs and Yasen-M SSGNs.',
    facilityType: 'SSBN Production',
  },
  // United Kingdom
  {
    id: 'nuke-aldermaston',
    name: 'AWE Aldermaston',
    category: 'nuclear',
    nation: 'UK',
    coordinates: [-1.22, 51.38],
    description:
      'UK nuclear warhead design and production facility. Warheads stored at RNAD Coulport.',
    facilityType: 'Warhead Production',
  },
  {
    id: 'nuke-coulport',
    name: 'RNAD Coulport',
    category: 'nuclear',
    nation: 'UK',
    coordinates: [-4.86, 56.05],
    description: 'UK Trident warhead storage and loading facility adjacent to Faslane SSBN base.',
    facilityType: 'Nuclear Warhead Storage',
  },
  // France
  {
    id: 'nuke-ile-longue',
    name: 'Île Longue SSBN Base',
    category: 'nuclear',
    nation: 'FR',
    coordinates: [-4.52, 48.3],
    description: "France's sole SSBN base; Triomphant-class submarines with M51 SLBMs.",
    facilityType: 'SSBN Base',
  },
  {
    id: 'nuke-istres',
    name: 'Istres Air Base',
    category: 'nuclear',
    nation: 'FR',
    coordinates: [4.92, 43.52],
    description: 'French nuclear air component; Rafale B/C with ASMP-A cruise missiles.',
    facilityType: 'Nuclear Bomber Base',
  },
  // China
  {
    id: 'nuke-yumen-silos',
    name: 'Yumen ICBM Silo Field',
    category: 'nuclear',
    nation: 'CN',
    coordinates: [97.54, 40.48],
    description:
      'Large DF-41 ICBM silo field discovered 2021; ~120 silos (OSINT/satellite imagery).',
    facilityType: 'ICBM Silo Field',
  },
  {
    id: 'nuke-hami-silos',
    name: 'Hami ICBM Silo Field',
    category: 'nuclear',
    nation: 'CN',
    coordinates: [93.45, 43.02],
    description: 'Second major DF-41 silo complex identified 2021; ~110 silos (OSINT).',
    facilityType: 'ICBM Silo Field',
  },
  {
    id: 'nuke-ordos-silos',
    name: 'Ordos ICBM Silo Field',
    category: 'nuclear',
    nation: 'CN',
    coordinates: [110.0, 38.85],
    description:
      'Third PLA Rocket Force DF-41 silo field identified via satellite imagery (OSINT).',
    facilityType: 'ICBM Silo Field',
  },
  // Pakistan
  {
    id: 'nuke-kahuta',
    name: 'Kahuta Research Laboratories',
    category: 'nuclear',
    nation: 'PK',
    coordinates: [73.39, 33.71],
    description:
      "Pakistan's primary uranium enrichment facility; birthplace of Pakistani nuclear program.",
    facilityType: 'Enrichment Facility',
  },
  {
    id: 'nuke-khushab',
    name: 'Khushab Reactor Complex',
    category: 'nuclear',
    nation: 'PK',
    coordinates: [72.19, 32.07],
    description: 'Plutonium production reactors; four heavy-water reactors operational.',
    facilityType: 'Plutonium Production',
  },
  // India
  {
    id: 'nuke-barc',
    name: 'BARC Trombay',
    category: 'nuclear',
    nation: 'IN',
    coordinates: [72.93, 19.02],
    description:
      "Bhabha Atomic Research Centre; India's primary nuclear R&D and plutonium reprocessing.",
    facilityType: 'Research / Reprocessing',
  },
  {
    id: 'nuke-arihant-base',
    name: 'INS Arihant SSBN Base',
    category: 'nuclear',
    nation: 'IN',
    coordinates: [83.3, 17.72],
    description:
      'Indian SSBN facility near Visakhapatnam; homeport of INS Arihant and INS Arighaat.',
    facilityType: 'SSBN Base',
  },
  // Israel
  {
    id: 'nuke-dimona',
    name: 'Negev Nuclear Research Center (Dimona)',
    category: 'nuclear',
    nation: 'IL',
    coordinates: [35.08, 31.0],
    description:
      "Israel's presumed plutonium production reactor. Israel maintains nuclear ambiguity policy.",
    facilityType: 'Presumed Production Reactor',
  },
  // North Korea
  {
    id: 'nuke-yongbyon',
    name: 'Yongbyon Nuclear Scientific Research Center',
    category: 'nuclear',
    nation: 'KP',
    coordinates: [125.75, 39.79],
    description:
      "North Korea's primary nuclear complex; 5MW reactor, enrichment, and reprocessing.",
    facilityType: 'Nuclear Complex',
  },
  {
    id: 'nuke-punggye-ri',
    name: 'Punggye-ri Test Site',
    category: 'nuclear',
    nation: 'KP',
    coordinates: [129.08, 41.27],
    description:
      'Site of all six North Korean nuclear tests (2006–2017). Tunnels partially collapsed.',
    facilityType: 'Nuclear Test Site',
  },
  {
    id: 'nuke-sohae',
    name: 'Sohae Satellite Launching Station',
    category: 'nuclear',
    nation: 'KP',
    coordinates: [124.71, 39.66],
    description: 'ICBM and satellite launch facility; Hwasong-series ICBM engine testing observed.',
    facilityType: 'Missile Launch Facility',
  },
  // Iran
  {
    id: 'nuke-natanz',
    name: 'Natanz Enrichment Facility',
    category: 'nuclear',
    nation: 'IR',
    coordinates: [51.73, 33.73],
    description:
      "Iran's main uranium enrichment site; underground cascade halls. Subject to IAEA monitoring.",
    facilityType: 'Enrichment Facility',
  },
  {
    id: 'nuke-fordow',
    name: 'Fordow Fuel Enrichment Plant',
    category: 'nuclear',
    nation: 'IR',
    coordinates: [51.25, 34.88],
    description: 'Deeply buried enrichment facility near Qom; resistant to conventional strikes.',
    facilityType: 'Enrichment Facility (Hardened)',
  },
  {
    id: 'nuke-bushehr',
    name: 'Bushehr Nuclear Power Plant',
    category: 'nuclear',
    nation: 'IR',
    coordinates: [50.89, 28.83],
    description: "Russian-built 1000 MW reactor; Iran's only operational nuclear power plant.",
    facilityType: 'Nuclear Power Plant',
  },
  {
    id: 'nuke-isfahan',
    name: 'Isfahan Nuclear Technology Center',
    category: 'nuclear',
    nation: 'IR',
    coordinates: [51.72, 32.64],
    description:
      'Uranium conversion facility (UF6 production); research reactors and fuel fabrication.',
    facilityType: 'Conversion Facility',
  },
];

// Food & water systems — illustrative regional geometries for OSINT storytelling.
// Coordinates: GeoJSON [lng, lat]. Polygons are simplified breadbasket regions, not farm boundaries.
// Sources: FAO major production belts (conceptual), transboundary river atlases, IFA trade-flow summaries.

import type { FeatureCollection, Feature, Polygon, LineString } from 'geojson';

export type FoodWaterCategory = 'breadbaskets' | 'fertilizerRoutes' | 'riverBasins';

export interface FoodWaterLayerDef {
  id: FoodWaterCategory;
  label: string;
  color: string;
  description: string;
}

export const FW_LAYER_DEFS: FoodWaterLayerDef[] = [
  {
    id: 'breadbaskets',
    label: 'Major Breadbaskets',
    color: '#558b2f',
    description:
      'Simplified belts where most global calories and export grain are grown — US Plains, Black Sea, Pampas, Australia, EU north, Indo-Gangetic Plain, and North China Plain.',
  },
  {
    id: 'fertilizerRoutes',
    label: 'Fertilizer Trade Corridors',
    color: '#6a1b9a',
    description:
      'Coarse indicative routes for phosphate (Morocco), nitrogen (Persian Gulf), potash (Canada, Russia/Belarus), and major re-export hubs — not vessel tracks.',
  },
  {
    id: 'riverBasins',
    label: 'Transboundary River Stress',
    color: '#0277bd',
    description:
      'Stylized main stems of basins where upstream dams, drought, and politics collide: Nile, Tigris–Euphrates, Indus, Mekong, and Colorado.',
  },
];

const BREADBASKETS: Feature<Polygon>[] = [
  {
    type: 'Feature',
    id: 'bb-us-plains',
    properties: {
      fwCategory: 'breadbasket' as const,
      name: 'US Great Plains',
      description:
        'Corn, soy, and wheat belt; swing producer for global grain markets and biofuel demand.',
      fillColor: '#7cb342',
    },
    geometry: {
      type: 'Polygon',
      coordinates: [
        [
          [-105, 48],
          [-95, 48],
          [-95, 35],
          [-102, 35],
          [-105, 40],
          [-105, 48],
        ],
      ],
    },
  },
  {
    type: 'Feature',
    id: 'bb-black-sea',
    properties: {
      fwCategory: 'breadbasket' as const,
      name: 'Black Sea Breadbasket',
      description:
        'Ukraine, southern Russia, and Kazakhstan spring wheat and sunflower — highly exposed to conflict and export interruptions.',
      fillColor: '#c0ca33',
    },
    geometry: {
      type: 'Polygon',
      coordinates: [
        [
          [22, 52],
          [48, 52],
          [48, 44],
          [35, 45],
          [22, 48],
          [22, 52],
        ],
      ],
    },
  },
  {
    type: 'Feature',
    id: 'bb-pampas',
    properties: {
      fwCategory: 'breadbasket' as const,
      name: 'Argentine Pampas',
      description:
        'Soy and beef powerhouse; key swing supplier when US or Black Sea crops tighten.',
      fillColor: '#9ccc65',
    },
    geometry: {
      type: 'Polygon',
      coordinates: [
        [
          [-65, -28],
          [-58, -28],
          [-58, -38],
          [-65, -38],
          [-65, -28],
        ],
      ],
    },
  },
  {
    type: 'Feature',
    id: 'bb-australia',
    properties: {
      fwCategory: 'breadbasket' as const,
      name: 'Australian Wheat Belt',
      description:
        'Mediterranean-climate winter wheat; yields swing violently with ENSO drought cycles.',
      fillColor: '#aed581',
    },
    geometry: {
      type: 'Polygon',
      coordinates: [
        [
          [115, -28],
          [150, -28],
          [150, -35],
          [115, -35],
          [115, -28],
        ],
      ],
    },
  },
  {
    type: 'Feature',
    id: 'bb-eu-north',
    properties: {
      fwCategory: 'breadbasket' as const,
      name: 'North European Plain',
      description:
        'France, Benelux, Germany, Poland — dense production and EU export surplus for wheat and barley.',
      fillColor: '#dce775',
    },
    geometry: {
      type: 'Polygon',
      coordinates: [
        [
          [-5, 52],
          [20, 52],
          [20, 45],
          [-5, 45],
          [-5, 52],
        ],
      ],
    },
  },
  {
    type: 'Feature',
    id: 'bb-india-gangetic',
    properties: {
      fwCategory: 'breadbasket' as const,
      name: 'Indo-Gangetic Plain',
      description:
        'Rice and wheat heartland fed by Himalayan runoff; groundwater stress competes with staple self-sufficiency goals.',
      fillColor: '#8bc34a',
    },
    geometry: {
      type: 'Polygon',
      coordinates: [
        [
          [72, 32],
          [88, 32],
          [88, 22],
          [74, 22],
          [72, 28],
          [72, 32],
        ],
      ],
    },
  },
  {
    type: 'Feature',
    id: 'bb-china-north',
    properties: {
      fwCategory: 'breadbasket' as const,
      name: 'North China Plain',
      description:
        'Dense wheat and maize production; aquifer decline and industrial pollution are long-run risks to output.',
      fillColor: '#689f38',
    },
    geometry: {
      type: 'Polygon',
      coordinates: [
        [
          [108, 42],
          [122, 42],
          [122, 32],
          [108, 32],
          [108, 42],
        ],
      ],
    },
  },
];

const FERTILIZER_ROUTES: Feature<LineString>[] = [
  {
    type: 'Feature',
    id: 'fert-morocco-phosphate',
    properties: {
      fwCategory: 'fertilizer' as const,
      name: 'Morocco phosphate exports',
      description:
        'Atlas phosphate giants (OCP) feed global DAP/MAP demand; pricing ripples through farmer margins worldwide.',
      lineDash: true,
    },
    geometry: {
      type: 'LineString',
      coordinates: [
        [-7.2, 32.9],
        [-8.2, 33.4],
        [-9.5, 33.8],
        [-12, 34],
      ],
    },
  },
  {
    type: 'Feature',
    id: 'fert-gulf-nitrogen',
    properties: {
      fwCategory: 'fertilizer' as const,
      name: 'Gulf nitrogen & urea',
      description:
        'Persian Gulf ammonia/urea complexes supply nitrogen to South Asia, East Africa, and Latin America.',
      lineDash: true,
    },
    geometry: {
      type: 'LineString',
      coordinates: [
        [50.5, 29.3],
        [56.5, 25.5],
        [64, 21],
        [72, 18],
        [78, 14],
      ],
    },
  },
  {
    type: 'Feature',
    id: 'fert-russia-belarus-potash',
    properties: {
      fwCategory: 'fertilizer' as const,
      name: 'Russia & Belarus potash',
      description:
        'Potash from Soligorsk and Urals routes to Baltic and Black Sea ports — sanctions episodes have swung global potash prices.',
      lineDash: true,
    },
    geometry: {
      type: 'LineString',
      coordinates: [
        [28, 53.5],
        [24, 55],
        [20.5, 59.5],
      ],
    },
  },
  {
    type: 'Feature',
    id: 'fert-canada-potash',
    properties: {
      fwCategory: 'fertilizer' as const,
      name: 'Canadian potash to Pacific',
      description:
        'Saskatchewan mines → Vancouver/Surrey export — marginal ton for Brazil, China, and SE Asia.',
      lineDash: true,
    },
    geometry: {
      type: 'LineString',
      coordinates: [
        [-105, 52],
        [-112, 51],
        [-119, 50],
        [-123, 49],
      ],
    },
  },
  {
    type: 'Feature',
    id: 'fert-china-hub',
    properties: {
      fwCategory: 'fertilizer' as const,
      name: 'China fertilizer coastal hubs',
      description:
        'Major compound-fertilizer and re-export nodes on the Pacific rim feeding domestic demand and regional trade.',
      lineDash: true,
    },
    geometry: {
      type: 'LineString',
      coordinates: [
        [121, 31],
        [125, 28],
        [128, 26],
      ],
    },
  },
  {
    type: 'Feature',
    id: 'fert-us-gulf-cornbelt',
    properties: {
      fwCategory: 'fertilizer' as const,
      name: 'US Gulf nitrogen → Corn Belt',
      description:
        'Nitrogen from Gulf ammonia complexes moves up the Mississippi corridor to maize and soy systems.',
      lineDash: true,
    },
    geometry: {
      type: 'LineString',
      coordinates: [
        [-91, 29.5],
        [-93, 35],
        [-96, 40],
      ],
    },
  },
];

const RIVER_BASINS: Feature<LineString>[] = [
  {
    type: 'Feature',
    id: 'basin-indus',
    properties: {
      fwCategory: 'basin' as const,
      name: 'Indus Basin',
      description:
        'India–Pakistan treaty water; Himalayan melt, irrigation demand, and dams upstream shape perennial tension.',
      lineDash: false,
    },
    geometry: {
      type: 'LineString',
      coordinates: [
        [81, 32.5],
        [76.5, 32],
        [73, 31],
        [70.5, 29],
        [68.5, 26.5],
      ],
    },
  },
  {
    type: 'Feature',
    id: 'basin-nile',
    properties: {
      fwCategory: 'basin' as const,
      name: 'Nile Basin',
      description:
        'Ethiopian Highlands GERD dynamics vs. Egypt and Sudan; downstream food and power security.',
      lineDash: false,
    },
    geometry: {
      type: 'LineString',
      coordinates: [
        [33.5, 0],
        [32.5, 8],
        [32, 14],
        [31.8, 20],
        [31.2, 24],
        [31.2, 30],
      ],
    },
  },
  {
    type: 'Feature',
    id: 'basin-mekong',
    properties: {
      fwCategory: 'basin' as const,
      name: 'Mekong Basin',
      description:
        'Lancang cascades in China alter sediment and flood pulses for Vietnam delta rice and Tonlé Sap fisheries.',
      lineDash: false,
    },
    geometry: {
      type: 'LineString',
      coordinates: [
        [100.5, 33.5],
        [102, 30],
        [104, 24],
        [105.2, 18],
        [105.8, 10.5],
      ],
    },
  },
  {
    type: 'Feature',
    id: 'basin-tigris-euphrates',
    properties: {
      fwCategory: 'basin' as const,
      name: 'Tigris–Euphrates',
      description:
        'Turkish headwater dams, Syrian and Iraqi irrigation, and salinization stress Mesopotamian agriculture.',
      lineDash: false,
    },
    geometry: {
      type: 'LineString',
      coordinates: [
        [40, 39],
        [42, 36.5],
        [43.8, 34.5],
        [44.4, 33.3],
        [46.5, 31.5],
        [48.5, 30.5],
      ],
    },
  },
  {
    type: 'Feature',
    id: 'basin-colorado',
    properties: {
      fwCategory: 'basin' as const,
      name: 'Colorado River',
      description:
        'Over-allocated US–Mexico compact; reservoirs and urban growth vs. Imperial Valley produce.',
      lineDash: false,
    },
    geometry: {
      type: 'LineString',
      coordinates: [
        [-109.5, 40],
        [-112, 38],
        [-113.5, 36],
        [-114.2, 34.3],
        [-114.8, 32.2],
      ],
    },
  },
];

export const FOOD_WATER_GEOJSON: FeatureCollection = {
  type: 'FeatureCollection',
  features: [...BREADBASKETS, ...FERTILIZER_ROUTES, ...RIVER_BASINS],
};

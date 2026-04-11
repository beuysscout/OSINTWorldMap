import { Layer } from 'react-map-gl/mapbox';
import type { ExpressionSpecification } from 'mapbox-gl';
import type { ColorScheme } from '../../hooks/useTheme';

/** Shared alpha ramp: parchment view unchanged below ~z5.5; street cartography by ~z11+. */
const STREET_DETAIL_ALPHA: ExpressionSpecification = [
  'interpolate',
  ['linear'],
  ['zoom'],
  5.5,
  0,
  7,
  0.38,
  10,
  0.88,
  14,
  1,
];

const THEME: Record<
  ColorScheme,
  {
    water: string;
    landuse: string;
    landOverlayPark: string;
    building: string;
    roadMajor: string;
    roadMid: string;
    roadMinor: string;
    roadOutline: string;
    waterway: string;
  }
> = {
  light: {
    water: '#b9cfe2',
    landuse: '#e2dfd6',
    landOverlayPark: '#c9d9c4',
    building: '#d4d0c8',
    roadMajor: '#8a8478',
    roadMid: '#9c968c',
    roadMinor: '#a8a296',
    roadOutline: '#f5f2eb',
    waterway: '#9eb8d0',
  },
  dark: {
    water: '#1e2a38',
    landuse: '#252a32',
    landOverlayPark: '#2a3830',
    building: '#353b45',
    roadMajor: '#9ca3af',
    roadMid: '#8b9099',
    roadMinor: '#6b7280',
    roadOutline: '#1a1e24',
    waterway: '#3d4f62',
  },
};

const ROAD_MAJOR = ['motorway', 'motorway_link', 'trunk', 'trunk_link'] as const;

const ROAD_MID = ['primary', 'primary_link', 'secondary', 'secondary_link'] as const;

/** LineString roads only (excludes junction points, crossings, etc.). */
const ROAD_LINE_FILTER: ExpressionSpecification = [
  'all',
  ['any', ['==', ['geometry-type'], 'LineString'], ['==', ['geometry-type'], 'MultiLineString']],
  [
    '!',
    [
      'in',
      ['get', 'class'],
      [
        'literal',
        [
          'crossing',
          'ferry',
          'ferry_auto',
          'gate',
          'level_crossing',
          'turning_circle',
          'turning_loop',
        ],
      ],
    ],
  ],
];

export default function StreetDetailLayers({
  source,
  colorScheme,
}: {
  /** Injected by parent `<Source>`; fallback for tests. */
  source?: string;
  colorScheme: ColorScheme;
}) {
  const src = source ?? 'mapbox-streets';
  const t = THEME[colorScheme];

  const majorClassFilter: ExpressionSpecification = [
    'all',
    ROAD_LINE_FILTER,
    ['in', ['get', 'class'], ['literal', [...ROAD_MAJOR]]],
  ];

  const midClassFilter: ExpressionSpecification = [
    'all',
    ROAD_LINE_FILTER,
    ['in', ['get', 'class'], ['literal', [...ROAD_MID]]],
  ];

  const minorClassFilter: ExpressionSpecification = [
    'all',
    ROAD_LINE_FILTER,
    ['!', ['in', ['get', 'class'], ['literal', [...ROAD_MAJOR, ...ROAD_MID]]]],
  ];

  return (
    <>
      <Layer
        id="street-water"
        type="fill"
        source={src}
        source-layer="water"
        paint={{
          'fill-color': t.water,
          'fill-opacity': STREET_DETAIL_ALPHA,
        }}
      />

      <Layer
        id="street-landuse"
        type="fill"
        source={src}
        source-layer="landuse"
        paint={{
          'fill-color': t.landuse,
          'fill-opacity': ['*', 0.55, STREET_DETAIL_ALPHA],
        }}
      />

      <Layer
        id="street-landuse-overlay"
        type="fill"
        source={src}
        source-layer="landuse_overlay"
        paint={{
          'fill-color': t.landOverlayPark,
          'fill-opacity': ['*', 0.65, STREET_DETAIL_ALPHA],
        }}
      />

      <Layer
        id="street-building"
        type="fill"
        source={src}
        source-layer="building"
        paint={{
          'fill-color': t.building,
          'fill-opacity': ['*', 0.72, STREET_DETAIL_ALPHA],
          'fill-outline-color': t.roadOutline,
        }}
      />

      <Layer
        id="street-waterway"
        type="line"
        source={src}
        source-layer="waterway"
        paint={{
          'line-color': t.waterway,
          'line-width': ['interpolate', ['linear'], ['zoom'], 8, 0, 10, 0.6, 14, 1.2],
          'line-opacity': ['*', 0.85, STREET_DETAIL_ALPHA],
        }}
      />

      {/* Minor roads first (below), major on top */}
      <Layer
        id="street-road-minor"
        type="line"
        source={src}
        source-layer="road"
        filter={minorClassFilter}
        layout={{ 'line-cap': 'round', 'line-join': 'round' }}
        paint={{
          'line-color': t.roadMinor,
          'line-width': [
            'interpolate',
            ['linear'],
            ['zoom'],
            10,
            0.2,
            12,
            0.45,
            14,
            0.85,
            16,
            1.35,
          ],
          'line-opacity': STREET_DETAIL_ALPHA,
        }}
      />
      <Layer
        id="street-road-mid"
        type="line"
        source={src}
        source-layer="road"
        filter={midClassFilter}
        layout={{ 'line-cap': 'round', 'line-join': 'round' }}
        paint={{
          'line-color': t.roadMid,
          'line-width': [
            'interpolate',
            ['linear'],
            ['zoom'],
            8,
            0.25,
            10,
            0.55,
            12,
            1.0,
            14,
            1.65,
            16,
            2.4,
          ],
          'line-opacity': STREET_DETAIL_ALPHA,
        }}
      />
      <Layer
        id="street-road-major"
        type="line"
        source={src}
        source-layer="road"
        filter={majorClassFilter}
        layout={{ 'line-cap': 'round', 'line-join': 'round' }}
        paint={{
          'line-color': t.roadMajor,
          'line-width': [
            'interpolate',
            ['linear'],
            ['zoom'],
            6,
            0.35,
            8,
            0.65,
            10,
            1.1,
            12,
            1.85,
            14,
            2.8,
            16,
            3.8,
          ],
          'line-opacity': STREET_DETAIL_ALPHA,
        }}
      />
    </>
  );
}

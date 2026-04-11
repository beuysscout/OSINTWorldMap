import { useMemo } from 'react';
import { Source, Layer } from 'react-map-gl/mapbox';
import type { FeatureCollection, LineString } from 'geojson';
import {
  CORRUPTION_DATA,
  CORRUPTION_COLORS,
  SHADOW_ECONOMY_DATA,
  SHADOW_COLORS,
  NARCOTICS_ROUTES,
} from '../../data/illicitEconomies';
import type {
  IllicitEconomyCategory,
  CorruptionTier,
  ShadowTier,
} from '../../data/illicitEconomies';

const WORLDVIEW_FILTER = [
  'any',
  ['==', ['get', 'worldview'], 'all'],
  ['==', ['get', 'worldview'], 'US'],
];

function vis(active: boolean): { visibility: 'visible' | 'none' } {
  return { visibility: active ? 'visible' : 'none' };
}

function buildMatchById<L extends string>(
  data: Record<string, L>,
  colorMap: Record<L, string>,
  fallback = 'transparent',
): any {
  const pairs = Object.entries(data).flatMap(([code, level]) => [code, colorMap[level]]);
  return ['match', ['id'], ...pairs, fallback];
}

const toGeoCoord = (coord: [number, number]): [number, number] => [coord[1], coord[0]];

export const ILLICIT_INTERACTIVE_LAYER_IDS: string[] = ['illicit-narcotics-lines'];

interface IllicitEconomiesLayerProps {
  activeLayers: Set<IllicitEconomyCategory>;
}

export default function IllicitEconomiesLayer({ activeLayers }: IllicitEconomiesLayerProps) {
  const linesGeoJSON = useMemo<FeatureCollection<LineString>>(
    () => ({
      type: 'FeatureCollection',
      features: NARCOTICS_ROUTES.map((r) => ({
        type: 'Feature' as const,
        id: r.id,
        geometry: {
          type: 'LineString' as const,
          coordinates: r.coordinates.map(toGeoCoord),
        },
        properties: {
          name: r.name,
          description: r.description,
        },
      })),
    }),
    [],
  );

  const corruptionColor = useMemo(
    () => buildMatchById<CorruptionTier>(CORRUPTION_DATA, CORRUPTION_COLORS),
    [],
  );
  const shadowColor = useMemo(
    () => buildMatchById<ShadowTier>(SHADOW_ECONOMY_DATA, SHADOW_COLORS),
    [],
  );

  const cpiOn = activeLayers.has('corruptionCpi');
  const shadowOn = activeLayers.has('shadowEconomy');
  const narcOn = activeLayers.has('narcoticsRoutes');

  return (
    <>
      {/* Shadow first so CPI can paint on top when both toggles are on */}
      <Layer
        id="illicit-shadow-fill"
        type="fill"
        source="countries"
        source-layer="country_boundaries"
        beforeId="countries-line"
        filter={WORLDVIEW_FILTER}
        layout={vis(shadowOn)}
        paint={{
          'fill-color': shadowColor,
          'fill-opacity': 0.58,
        }}
      />
      <Layer
        id="illicit-corruption-fill"
        type="fill"
        source="countries"
        source-layer="country_boundaries"
        beforeId="countries-line"
        filter={WORLDVIEW_FILTER}
        layout={vis(cpiOn)}
        paint={{
          'fill-color': corruptionColor,
          'fill-opacity': 0.62,
        }}
      />

      <Source id="illicit-narcotics-source" type="geojson" data={linesGeoJSON}>
        <Layer
          id="illicit-narcotics-lines"
          type="line"
          layout={vis(narcOn)}
          paint={{
            'line-color': '#b71c1c',
            'line-width': 2.4,
            'line-opacity': 0.85,
            'line-dasharray': [1.2, 1.2],
          }}
        />
      </Source>
    </>
  );
}

import { useMemo } from 'react';
import { Source, Layer } from 'react-map-gl/mapbox';
import type { FeatureCollection, Point } from 'geojson';
import {
  HEALTH_SECURITY_DATA,
  HEALTH_SECURITY_COLORS,
  DISEASE_BELTS_GEOJSON,
  vaccineHubs,
} from '../../data/healthShock';
import type { HealthShockCategory, HealthSecurityTier } from '../../data/healthShock';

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

export const HEALTH_INTERACTIVE_LAYER_IDS: string[] = ['hs-vaccine', 'hs-disease-fill'];

interface HealthShockLayerProps {
  activeLayers: Set<HealthShockCategory>;
}

export default function HealthShockLayer({ activeLayers }: HealthShockLayerProps) {
  const healthColor = useMemo(
    () => buildMatchById<HealthSecurityTier>(HEALTH_SECURITY_DATA, HEALTH_SECURITY_COLORS),
    [],
  );

  const vaccineGeoJSON = useMemo<FeatureCollection<Point>>(
    () => ({
      type: 'FeatureCollection',
      features: vaccineHubs.map((h) => ({
        type: 'Feature' as const,
        id: h.id,
        geometry: { type: 'Point' as const, coordinates: h.coordinates },
        properties: {
          name: h.name,
          country: h.country,
          notes: h.notes,
        },
      })),
    }),
    [],
  );

  const secOn = activeLayers.has('healthSecurity');
  const vacOn = activeLayers.has('vaccineHubs');
  const beltOn = activeLayers.has('diseaseBelts');

  return (
    <>
      <Layer
        id="hs-health-fill"
        type="fill"
        source="countries"
        source-layer="country_boundaries"
        beforeId="countries-line"
        filter={WORLDVIEW_FILTER}
        layout={vis(secOn)}
        paint={{
          'fill-color': healthColor,
          'fill-opacity': 0.58,
        }}
      />

      <Source id="hs-disease-source" type="geojson" data={DISEASE_BELTS_GEOJSON}>
        <Layer
          id="hs-disease-fill"
          type="fill"
          layout={vis(beltOn)}
          paint={{
            'fill-color': ['coalesce', ['get', 'fillColor'], '#558b2f'],
            'fill-opacity': 0.28,
          }}
        />
        <Layer
          id="hs-disease-outline"
          type="line"
          layout={vis(beltOn)}
          paint={{
            'line-color': ['coalesce', ['get', 'fillColor'], '#558b2f'],
            'line-width': 1,
            'line-opacity': 0.55,
          }}
        />
      </Source>

      <Source id="hs-vaccine-source" type="geojson" data={vaccineGeoJSON}>
        <Layer
          id="hs-vaccine-halo"
          type="circle"
          layout={vis(vacOn)}
          paint={{
            'circle-color': '#ffffff',
            'circle-radius': 9,
            'circle-opacity': 0.4,
          }}
        />
        <Layer
          id="hs-vaccine"
          type="circle"
          layout={vis(vacOn)}
          paint={{
            'circle-color': '#0277bd',
            'circle-radius': 5.5,
            'circle-opacity': 0.95,
            'circle-stroke-color': '#ffffff',
            'circle-stroke-width': 1.5,
          }}
        />
      </Source>
    </>
  );
}

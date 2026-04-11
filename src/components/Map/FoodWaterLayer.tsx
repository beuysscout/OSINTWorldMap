import { useMemo } from 'react';
import { Source, Layer } from 'react-map-gl/mapbox';
import { FOOD_WATER_GEOJSON, FW_LAYER_DEFS } from '../../data/foodWaterSystems';
import type { FoodWaterCategory } from '../../data/foodWaterSystems';

const _COLORS = Object.fromEntries(FW_LAYER_DEFS.map((d) => [d.id, d.color])) as Record<
  FoodWaterCategory,
  string
>;

function vis(active: boolean): { visibility: 'visible' | 'none' } {
  return { visibility: active ? 'visible' : 'none' };
}

export const FOOD_WATER_INTERACTIVE_LAYER_IDS = [
  'fw-breadbasket-fill',
  'fw-fertilizer-line',
  'fw-basin-line',
] as const;

interface FoodWaterLayerProps {
  activeLayers: Set<FoodWaterCategory>;
}

export default function FoodWaterLayer({ activeLayers }: FoodWaterLayerProps) {
  const data = useMemo(() => FOOD_WATER_GEOJSON, []);

  const breadActive = activeLayers.has('breadbaskets');
  const fertActive = activeLayers.has('fertilizerRoutes');
  const basinActive = activeLayers.has('riverBasins');

  return (
    <Source id="food-water-source" type="geojson" data={data}>
      <Layer
        id="fw-breadbasket-fill"
        type="fill"
        filter={['==', ['get', 'fwCategory'], 'breadbasket']}
        layout={vis(breadActive)}
        paint={{
          'fill-color': ['coalesce', ['get', 'fillColor'], _COLORS.breadbaskets],
          'fill-opacity': 0.38,
        }}
      />
      <Layer
        id="fw-breadbasket-outline"
        type="line"
        filter={['==', ['get', 'fwCategory'], 'breadbasket']}
        layout={vis(breadActive)}
        paint={{
          'line-color': ['coalesce', ['get', 'fillColor'], _COLORS.breadbaskets],
          'line-width': 1.2,
          'line-opacity': 0.85,
        }}
      />
      <Layer
        id="fw-fertilizer-line"
        type="line"
        filter={['==', ['get', 'fwCategory'], 'fertilizer']}
        layout={vis(fertActive)}
        paint={{
          'line-color': _COLORS.fertilizerRoutes,
          'line-width': 2.2,
          'line-opacity': 0.9,
          'line-dasharray': [2, 2],
        }}
      />
      <Layer
        id="fw-basin-line"
        type="line"
        filter={['==', ['get', 'fwCategory'], 'basin']}
        layout={vis(basinActive)}
        paint={{
          'line-color': _COLORS.riverBasins,
          'line-width': 3,
          'line-opacity': 0.92,
        }}
      />
    </Source>
  );
}

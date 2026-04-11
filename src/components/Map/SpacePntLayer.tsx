import { useMemo } from 'react';
import { Source, Layer } from 'react-map-gl/mapbox';
import type { FeatureCollection, Point } from 'geojson';
import { spaceFacilities, SPACE_LAYER_DEFS } from '../../data/spacePnt';
import type { SpacePntCategory } from '../../data/spacePnt';

const _COLORS = Object.fromEntries(SPACE_LAYER_DEFS.map((d) => [d.id, d.color])) as Record<
  SpacePntCategory,
  string
>;

function vis(active: boolean): { visibility: 'visible' | 'none' } {
  return { visibility: active ? 'visible' : 'none' };
}

export const SPACE_PNT_INTERACTIVE_LAYER_IDS = [
  'space-launch',
  'space-gnss',
  'space-teleport',
] as const;

interface SpacePntLayerProps {
  activeLayers: Set<SpacePntCategory>;
}

export default function SpacePntLayer({ activeLayers }: SpacePntLayerProps) {
  const geojson = useMemo<FeatureCollection<Point>>(
    () => ({
      type: 'FeatureCollection',
      features: spaceFacilities.map((f) => ({
        type: 'Feature' as const,
        id: f.id,
        geometry: { type: 'Point' as const, coordinates: f.coordinates },
        properties: {
          name: f.name,
          country: f.country,
          notes: f.notes,
          pntCategory: f.category,
          launchKind: f.launchKind ?? null,
        },
      })),
    }),
    [],
  );

  const launchOn = activeLayers.has('launchSites');
  const gnssOn = activeLayers.has('gnssTtc');
  const teleOn = activeLayers.has('teleports');

  return (
    <Source id="space-pnt-source" type="geojson" data={geojson}>
      <Layer
        id="space-launch-halo"
        type="circle"
        filter={['==', ['get', 'pntCategory'], 'launchSites']}
        layout={vis(launchOn)}
        paint={{
          'circle-color': '#ffffff',
          'circle-radius': 10,
          'circle-opacity': 0.45,
        }}
      />
      <Layer
        id="space-launch"
        type="circle"
        filter={['==', ['get', 'pntCategory'], 'launchSites']}
        layout={vis(launchOn)}
        paint={{
          'circle-color': _COLORS.launchSites,
          'circle-radius': 6,
          'circle-opacity': 0.95,
          'circle-stroke-color': '#ffffff',
          'circle-stroke-width': 1.5,
        }}
      />
      <Layer
        id="space-gnss-halo"
        type="circle"
        filter={['==', ['get', 'pntCategory'], 'gnssTtc']}
        layout={vis(gnssOn)}
        paint={{
          'circle-color': '#ffffff',
          'circle-radius': 10,
          'circle-opacity': 0.45,
        }}
      />
      <Layer
        id="space-gnss"
        type="circle"
        filter={['==', ['get', 'pntCategory'], 'gnssTtc']}
        layout={vis(gnssOn)}
        paint={{
          'circle-color': _COLORS.gnssTtc,
          'circle-radius': 6,
          'circle-opacity': 0.95,
          'circle-stroke-color': '#ffffff',
          'circle-stroke-width': 1.5,
        }}
      />
      <Layer
        id="space-teleport-halo"
        type="circle"
        filter={['==', ['get', 'pntCategory'], 'teleports']}
        layout={vis(teleOn)}
        paint={{
          'circle-color': '#ffffff',
          'circle-radius': 10,
          'circle-opacity': 0.45,
        }}
      />
      <Layer
        id="space-teleport"
        type="circle"
        filter={['==', ['get', 'pntCategory'], 'teleports']}
        layout={vis(teleOn)}
        paint={{
          'circle-color': _COLORS.teleports,
          'circle-radius': 6,
          'circle-opacity': 0.95,
          'circle-stroke-color': '#ffffff',
          'circle-stroke-width': 1.5,
        }}
      />
    </Source>
  );
}

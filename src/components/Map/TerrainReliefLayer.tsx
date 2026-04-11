import { Source, Layer } from 'react-map-gl/mapbox';
import type { ColorScheme } from '../../hooks/useTheme';

/** Stable id for `raster-dem` — must match `map.setTerrain({ source })` */
export const TERRAIN_DEM_SOURCE_ID = 'mapbox-terrain-dem';

const HILLSHADE_PAINT: Record<
  ColorScheme,
  {
    'hillshade-shadow-color': string;
    'hillshade-highlight-color': string;
    'hillshade-accent-color': string;
    'hillshade-exaggeration': number;
    'hillshade-illumination-direction': number;
  }
> = {
  light: {
    'hillshade-shadow-color': '#5c5348',
    'hillshade-highlight-color': '#f5f2eb',
    'hillshade-accent-color': '#a89880',
    'hillshade-exaggeration': 0.38,
    'hillshade-illumination-direction': 335,
  },
  dark: {
    'hillshade-shadow-color': '#080a0e',
    'hillshade-highlight-color': '#3d4a5c',
    'hillshade-accent-color': '#252b38',
    'hillshade-exaggeration': 0.48,
    'hillshade-illumination-direction': 335,
  },
};

interface TerrainReliefLayerProps {
  colorScheme: ColorScheme;
  /** Shaded relief (2D hillshade) */
  showHillshade: boolean;
  /** Mount global DEM tiles — required for 3D terrain even when hillshade is off */
  demNeeded: boolean;
}

/**
 * Mapbox global terrain DEM + optional hillshade. Worldview filters do not apply.
 */
export default function TerrainReliefLayer({
  colorScheme,
  showHillshade,
  demNeeded,
}: TerrainReliefLayerProps) {
  if (!demNeeded) return null;

  return (
    <Source
      id={TERRAIN_DEM_SOURCE_ID}
      type="raster-dem"
      url="mapbox://mapbox.mapbox-terrain-dem-v1"
      tileSize={512}
      maxzoom={14}
    >
      {showHillshade && (
        <Layer id="terrain-hillshade" type="hillshade" paint={HILLSHADE_PAINT[colorScheme]} />
      )}
    </Source>
  );
}

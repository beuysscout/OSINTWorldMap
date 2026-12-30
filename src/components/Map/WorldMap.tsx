import Map, {
  Source,
  Layer,
  NavigationControl,
  type MapRef,
  type MapMouseEvent,
} from 'react-map-gl/mapbox';
import { useMemo, useCallback, useState, useRef, useEffect, type ReactNode } from 'react';
import TradeLanesLayer, { ALL_TRADE_LAYER_IDS } from './TradeLanesLayer';
import NaturalFeaturesLayer, { NATURAL_INTERACTIVE_LAYER_IDS } from './NaturalFeaturesLayer';
import MilitaryLayer, { MILITARY_INTERACTIVE_LAYER_IDS } from './MilitaryLayer';
import ResourcesClimateLayer, { RESOURCE_INTERACTIVE_LAYER_IDS } from './ResourcesClimateLayer';
import FoodWaterLayer, { FOOD_WATER_INTERACTIVE_LAYER_IDS } from './FoodWaterLayer';
import IllicitEconomiesLayer, { ILLICIT_INTERACTIVE_LAYER_IDS } from './IllicitEconomiesLayer';
import SpacePntLayer, { SPACE_PNT_INTERACTIVE_LAYER_IDS } from './SpacePntLayer';
import HealthShockLayer, { HEALTH_INTERACTIVE_LAYER_IDS } from './HealthShockLayer';
import GeoLabels from './GeoLabels';
import GraticuleLayer from './GraticuleLayer';
import StreetDetailLayers from './StreetDetailLayers';
import SourceFlag, { LayerFlags } from '../UI/SourceFlag';
import { HISTORICAL_BORDERS_PROVENANCE, SIMULATION_PROVENANCE } from '../../data/provenance';
import LayerControl from '../UI/LayerControl';
import TerrainReliefLayer, { TERRAIN_DEM_SOURCE_ID } from './TerrainReliefLayer';
import HistoricalBordersLayer, { HISTORICAL_FILL_ID } from './HistoricalBordersLayer';
import TimeSlider from '../UI/TimeSlider';
import { HISTORICAL_SNAPSHOTS } from '../../data/historicalBorders';
import type { TradeLaneCategory } from '../../data/tradeLanes';
import type { NaturalFeatureCategory } from '../../data/naturalFeatures';
import type { MilitaryFeatureCategory } from '../../data/militaryFeatures';
import { NATION_LABELS } from '../../data/militaryFeatures';
import type { ActiveRole } from '../../data/allianceDrag';
import type { ResourcesClimateCategory } from '../../data/resourcesClimate';
import {
  MINERAL_LABELS,
  MINERAL_COLORS,
  WATER_STRESS_DATA,
  WATER_STRESS_COLORS,
  WATER_STRESS_LABELS,
  FOOD_DEPENDENCY_DATA,
  FOOD_DEPENDENCY_COLORS,
  FOOD_DEPENDENCY_LABELS,
  CLIMATE_RISK_DATA,
  CLIMATE_RISK_COLORS,
  CLIMATE_RISK_LABELS,
} from '../../data/resourcesClimate';
import PowerAlliancesLayer from './PowerAlliancesLayer';
import type { PowerAllianceCategory } from '../../data/powerAlliances';
import type { FoodWaterCategory } from '../../data/foodWaterSystems';
import type { LayerPreset } from '../../data/storyPresets';
import type { IllicitEconomyCategory } from '../../data/illicitEconomies';
import {
  CORRUPTION_DATA,
  CORRUPTION_COLORS,
  CORRUPTION_LABELS,
  SHADOW_ECONOMY_DATA,
  SHADOW_COLORS,
  SHADOW_LABELS,
} from '../../data/illicitEconomies';
import type { SpacePntCategory } from '../../data/spacePnt';
import { LAUNCH_KIND_LABELS } from '../../data/spacePnt';
import type { HealthShockCategory } from '../../data/healthShock';
import {
  HEALTH_SECURITY_DATA,
  HEALTH_SECURITY_COLORS,
  HEALTH_SECURITY_LABELS,
} from '../../data/healthShock';
import type { ColorScheme } from '../../hooks/useTheme';

/** Visual tokens for the parchment (light) vs night (dark) basemap */
const MAP_THEME: Record<
  ColorScheme,
  {
    bg: string;
    fog: {
      color: string;
      'high-color': string;
      'space-color': string;
      'horizon-blend': number;
      'star-intensity': number;
      range: [number, number];
    };
    countryFill: string;
    countryLineDefault: string;
    countryLineSelected: string;
    countryLineCompared: string;
    labelText: string;
    labelHalo: string;
    graticule: string;
  }
> = {
  light: {
    bg: '#f0ece3',
    fog: {
      color: '#f0ece3',
      'high-color': '#d8d1c4',
      'space-color': '#f0ece3',
      'horizon-blend': 0.08,
      'star-intensity': 0,
      range: [0.6, 10],
    },
    countryFill: '#6b6b3a',
    countryLineDefault: '#9c9080',
    countryLineSelected: '#6b6b3a',
    countryLineCompared: '#8b5e2a',
    labelText: '#6b6050',
    labelHalo: '#f0ece3',
    graticule: '#a09880',
  },
  dark: {
    bg: '#12151c',
    fog: {
      color: '#12151c',
      'high-color': '#1c2430',
      'space-color': '#080a0e',
      'horizon-blend': 0.12,
      'star-intensity': 0,
      range: [0.6, 10],
    },
    countryFill: '#8f8f52',
    countryLineDefault: '#5a5e68',
    countryLineSelected: '#b8b870',
    countryLineCompared: '#c9a060',
    labelText: '#b8b4a8',
    labelHalo: '#12151c',
    graticule: '#4a5568',
  },
};

const ROLE_COLORS: Record<string, string> = {
  aggressor: '#dc2626',
  target: '#d97706',
  defending: '#1d4ed8',
  'defending-allied': '#60a5fa',
  'aggressor-aligned': '#f97316',
  contested: '#7c3aed',
  neutral: '#94a3b8',
};

const ROLE_LABELS: Record<string, string> = {
  aggressor: 'Aggressor',
  target: 'Target',
  defending: 'Defending',
  'defending-allied': 'Allied Support',
  'aggressor-aligned': 'Aligned w/ Aggressor',
  contested: 'Contested',
  neutral: 'Neutral',
};

/** Horizon / space view — high pitch + optional circular viewport (globe) */
const HORIZON_PITCH = 76;
const HORIZON_ZOOM_MIN = 2;
const HORIZON_STAR_INTENSITY = 0.4;

interface WorldMapProps {
  selectedCountry: string | null; // alpha-3 ISO code
  onCountrySelect: (alpha3: string | null) => void;
  compareCountry?: string | null;
  onCompareSelect?: (alpha3: string | null) => void;
  simulationRoles?: Record<string, ActiveRole> | null;
  historicalYear?: number | null;
  onHistoricalYearChange?: (year: number | null) => void;
  onSimulate?: () => void;
  /** When set, map fog, basemap, and borders follow light/dark UI theme */
  colorScheme?: ColorScheme;
}

// ── Tooltip builder ───────────────────────────────────────────────────────

function buildTradeTooltip(props: Record<string, unknown>, layerId: string): ReactNode {
  if (layerId === 'trade-points-ports') {
    return (
      <>
        <strong>
          #{props.rank as number} {props.name as string}
        </strong>
        <div className="tooltip-stat" style={{ color: props.color as string }}>
          {props.teuCapacity as number}M TEU / year · {props.country as string}
        </div>
        {props.description && <div className="tooltip-desc">{props.description as string}</div>}
        <LayerFlags ids={[props.category as string]} />
      </>
    );
  }
  if (layerId === 'trade-points-chokepoints') {
    return (
      <>
        <strong>{props.name as string}</strong>
        <div className="tooltip-desc">{props.description as string}</div>
        <div className="tooltip-stat" style={{ color: '#ef5350' }}>
          {props.throughput as string}
        </div>
        <LayerFlags ids={[props.category as string]} />
      </>
    );
  }
  return (
    <>
      <strong>{props.name as string}</strong>
      {props.description && <div className="tooltip-desc">{props.description as string}</div>}
      <LayerFlags ids={[props.category as string]} />
    </>
  );
}

// ── Worldview filter ──────────────────────────────────────────────────────
// Include every worldview variant emitted by the tileset so no countries are
// dropped from rendering/interactivity due to an incomplete worldview list.
const WORLDVIEW_FILTER = ['has', 'worldview'];
const BORDER_WORLDVIEW_FILTER = ['has', 'worldview'];

const COUNTRY_INTERACTIVE_LAYER_IDS = [
  'countries-fill',
  'countries-sim-fill',
  'countries-line',
] as const;

const FW_LAYER_IDS = FOOD_WATER_INTERACTIVE_LAYER_IDS as readonly string[];
const SPACE_LAYER_IDS = SPACE_PNT_INTERACTIVE_LAYER_IDS as readonly string[];
const ILLICIT_LINE_IDS = ILLICIT_INTERACTIVE_LAYER_IDS as readonly string[];

function resolveCountryFeature(
  features: MapMouseEvent['features'],
): NonNullable<MapMouseEvent['features']>[number] | undefined {
  if (!features?.length) return undefined;
  // Prefer polygon fills for accurate country interior hit-testing.
  const fill = features.find((f) => f.layer?.id === 'countries-fill');
  if (fill) return fill;
  const simFill = features.find((f) => f.layer?.id === 'countries-sim-fill');
  if (simFill) return simFill;
  return features.find((f) => f.layer?.id === 'countries-line');
}

// ── Component ─────────────────────────────────────────────────────────────

export default function WorldMap({
  selectedCountry,
  onCountrySelect,
  compareCountry,
  onCompareSelect,
  simulationRoles,
  historicalYear = null,
  onHistoricalYearChange,
  onSimulate,
  colorScheme = 'light',
}: WorldMapProps) {
  const mt = MAP_THEME[colorScheme];
  const historicalSnapshot = useMemo(
    () =>
      historicalYear !== null
        ? (HISTORICAL_SNAPSHOTS.find((s) => s.year === historicalYear) ?? null)
        : null,
    [historicalYear],
  );
  const mapRef = useRef<MapRef>(null);
  const horizonViewActiveRef = useRef(false);
  const terrain3dBeforeHorizonRef = useRef(false);
  const hoveredIdRef = useRef<string | null>(null);
  const prevSelectedRef = useRef<string | null>(null);
  const prevComparedRef = useRef<string | null>(null);
  const simActiveCodesRef = useRef<Set<string>>(new Set());
  // Tracks current viewport so it can be restored when the Map remounts on projection switch
  const viewStateRef = useRef({ latitude: 20, longitude: 0, zoom: 2.5, bearing: 0, pitch: 0 });
  // Refs so mouse callbacks always see current values without re-creating
  const selectedCountryRef = useRef(selectedCountry);
  const onCompareSelectRef = useRef(onCompareSelect);
  const simulationRolesRef = useRef(simulationRoles);
  selectedCountryRef.current = selectedCountry;
  onCompareSelectRef.current = onCompareSelect;
  simulationRolesRef.current = simulationRoles;

  const [horizonViewActive, setHorizonViewActive] = useState(false);
  horizonViewActiveRef.current = horizonViewActive;

  useEffect(() => {
    const map = mapRef.current?.getMap();
    if (!map) return;
    const base = MAP_THEME[colorScheme].fog;
    const fog = horizonViewActive ? { ...base, 'star-intensity': HORIZON_STAR_INTENSITY } : base;
    const apply = () => {
      map.setFog(fog);
    };
    if (map.isStyleLoaded()) apply();
    else map.once('load', apply);
  }, [colorScheme, horizonViewActive]);

  const [isGlobe, setIsGlobe] = useState(true);
  const [timelineOpen, setTimelineOpen] = useState(false);
  const [layerPanelOpen, setLayerPanelOpen] = useState(false);
  const [activeLayers, setActiveLayers] = useState<Set<TradeLaneCategory>>(new Set());
  const [activeNaturalLayers, setActiveNaturalLayers] = useState<Set<NaturalFeatureCategory>>(
    new Set(),
  );
  const [activeMilitaryLayers, setActiveMilitaryLayers] = useState<Set<MilitaryFeatureCategory>>(
    new Set(),
  );
  const [activeResourcesLayers, setActiveResourcesLayers] = useState<Set<ResourcesClimateCategory>>(
    new Set(),
  );
  const [activePowerAllianceLayers, setActivePowerAllianceLayers] = useState<
    Set<PowerAllianceCategory>
  >(new Set());
  const [activeFoodWaterLayers, setActiveFoodWaterLayers] = useState<Set<FoodWaterCategory>>(
    new Set(),
  );
  const [activeIllicitLayers, setActiveIllicitLayers] = useState<Set<IllicitEconomyCategory>>(
    new Set(),
  );
  const [activeSpaceLayers, setActiveSpaceLayers] = useState<Set<SpacePntCategory>>(new Set());
  const [activeHealthLayers, setActiveHealthLayers] = useState<Set<HealthShockCategory>>(new Set());
  const activeResourcesLayersRef = useRef(activeResourcesLayers);
  activeResourcesLayersRef.current = activeResourcesLayers;
  const activeIllicitLayersRef = useRef(activeIllicitLayers);
  activeIllicitLayersRef.current = activeIllicitLayers;
  const activeHealthLayersRef = useRef(activeHealthLayers);
  activeHealthLayersRef.current = activeHealthLayers;
  const [activePresetId, setActivePresetId] = useState<string | null>(null);
  const [terrainReliefEnabled, setTerrainReliefEnabled] = useState(false);
  const [terrain3dEnabled, setTerrain3dEnabled] = useState(false);
  const [tooltip, setTooltip] = useState<{ x: number; y: number; content: ReactNode } | null>(null);

  const demNeeded = terrainReliefEnabled || terrain3dEnabled;

  const handleTerrainReliefToggle = useCallback(() => {
    setActivePresetId(null);
    setTerrainReliefEnabled((v) => !v);
  }, []);

  const handleTerrain3dToggle = useCallback(() => {
    setActivePresetId(null);
    if (!terrain3dEnabled) {
      setHorizonViewActive(false);
    }
    if (terrain3dEnabled) {
      viewStateRef.current = { ...viewStateRef.current, pitch: 0 };
    } else if (viewStateRef.current.pitch > 60) {
      viewStateRef.current = { ...viewStateRef.current, pitch: 60 };
    }
    setTerrain3dEnabled((prev) => !prev);
  }, [terrain3dEnabled]);

  const globeProjectionActive = isGlobe && !terrain3dEnabled;
  const flatProjectionActive = !isGlobe || terrain3dEnabled;

  const handleSelectGlobeProjection = useCallback(() => {
    if (globeProjectionActive) return;
    setActivePresetId(null);
    if (terrain3dEnabled) {
      viewStateRef.current = { ...viewStateRef.current, pitch: 0 };
      setTerrain3dEnabled(false);
    }
    setIsGlobe(true);
  }, [globeProjectionActive, terrain3dEnabled]);

  const handleSelectFlatProjection = useCallback(() => {
    if (flatProjectionActive) return;
    setHorizonViewActive(false);
    if (isGlobe && viewStateRef.current.zoom < 2) {
      viewStateRef.current = { ...viewStateRef.current, zoom: 2 };
    }
    setIsGlobe(false);
  }, [flatProjectionActive, isGlobe]);

  const applyHorizonCamera = useCallback(() => {
    const map = mapRef.current?.getMap();
    if (!map || !horizonViewActiveRef.current) return;
    const vs = viewStateRef.current;
    map.easeTo({
      pitch: HORIZON_PITCH,
      bearing: 0,
      zoom: Math.max(HORIZON_ZOOM_MIN, vs.zoom),
      duration: 900,
      essential: true,
    });
  }, []);

  const handleToggleHorizonView = useCallback(() => {
    if (horizonViewActive) {
      setHorizonViewActive(false);
      const map = mapRef.current?.getMap();
      const restoreTerrain = terrain3dBeforeHorizonRef.current;
      terrain3dBeforeHorizonRef.current = false;
      if (map) {
        const finish = () => {
          if (restoreTerrain) setTerrain3dEnabled(true);
        };
        if (map.getPitch() < 1) {
          finish();
        } else {
          map.once('pitchend', finish);
          map.easeTo({ pitch: 0, duration: 600, essential: true });
        }
      } else if (restoreTerrain) {
        setTerrain3dEnabled(true);
      }
    } else {
      setActivePresetId(null);
      if (terrain3dEnabled) {
        terrain3dBeforeHorizonRef.current = true;
        setTerrain3dEnabled(false);
      } else {
        terrain3dBeforeHorizonRef.current = false;
      }
      if (!isGlobe) {
        if (viewStateRef.current.zoom < 2) {
          viewStateRef.current = { ...viewStateRef.current, zoom: 2 };
        }
        setIsGlobe(true);
      }
      setHorizonViewActive(true);
    }
  }, [horizonViewActive, terrain3dEnabled, isGlobe]);

  useEffect(() => {
    if (!horizonViewActive) return;
    const map = mapRef.current?.getMap();
    if (!map) return;
    const run = () => applyHorizonCamera();
    if (map.isStyleLoaded()) run();
    else map.once('load', run);
  }, [horizonViewActive, applyHorizonCamera]);

  useEffect(() => {
    const map = mapRef.current?.getMap();
    const resize = () => {
      map?.resize();
    };
    resize();
    const id = requestAnimationFrame(resize);
    window.addEventListener('resize', resize);
    return () => {
      window.removeEventListener('resize', resize);
      cancelAnimationFrame(id);
    };
  }, [horizonViewActive]);

  useEffect(
    () => () => {
      mapRef.current?.getMap()?.setTerrain(null);
    },
    [],
  );

  const handleLayerToggle = useCallback((id: TradeLaneCategory) => {
    setActivePresetId(null);
    setActiveLayers((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }, []);

  const handleNaturalLayerToggle = useCallback((id: NaturalFeatureCategory) => {
    setActivePresetId(null);
    setActiveNaturalLayers((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }, []);

  const handleMilitaryLayerToggle = useCallback((id: MilitaryFeatureCategory) => {
    setActivePresetId(null);
    setActiveMilitaryLayers((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }, []);

  const handleResourcesLayerToggle = useCallback((id: ResourcesClimateCategory) => {
    setActivePresetId(null);
    setActiveResourcesLayers((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }, []);

  const handlePowerAllianceToggle = useCallback((id: PowerAllianceCategory) => {
    setActivePresetId(null);
    setActivePowerAllianceLayers((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }, []);

  const handleFoodWaterToggle = useCallback((id: FoodWaterCategory) => {
    setActivePresetId(null);
    setActiveFoodWaterLayers((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }, []);

  const handleIllicitToggle = useCallback((id: IllicitEconomyCategory) => {
    setActivePresetId(null);
    setActiveIllicitLayers((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }, []);

  const handleSpaceToggle = useCallback((id: SpacePntCategory) => {
    setActivePresetId(null);
    setActiveSpaceLayers((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }, []);

  const handleHealthToggle = useCallback((id: HealthShockCategory) => {
    setActivePresetId(null);
    setActiveHealthLayers((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }, []);

  const handleApplyPreset = useCallback(
    (preset: LayerPreset) => {
      if (activePresetId === preset.id) {
        // Toggle off: clear all layers
        setActivePresetId(null);
        setActiveLayers(new Set());
        setActiveNaturalLayers(new Set());
        setActiveMilitaryLayers(new Set());
        setActiveResourcesLayers(new Set());
        setActivePowerAllianceLayers(new Set());
        setActiveFoodWaterLayers(new Set());
        setActiveIllicitLayers(new Set());
        setActiveSpaceLayers(new Set());
        setActiveHealthLayers(new Set());
      } else {
        setActivePresetId(preset.id);
        setActiveLayers(new Set(preset.trade));
        setActiveNaturalLayers(new Set(preset.natural));
        setActiveMilitaryLayers(new Set(preset.military));
        setActiveResourcesLayers(new Set(preset.resources));
        setActivePowerAllianceLayers(new Set(preset.alliances));
        setActiveFoodWaterLayers(new Set(preset.foodWater));
        setActiveIllicitLayers(new Set(preset.illicit));
        setActiveSpaceLayers(new Set(preset.space));
        setActiveHealthLayers(new Set(preset.health));
      }
    },
    [activePresetId],
  );

  // Sync Mapbox feature state when selectedCountry prop changes
  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;

    if (prevSelectedRef.current !== null) {
      map.setFeatureState(
        { source: 'countries', sourceLayer: 'country_boundaries', id: prevSelectedRef.current },
        { selected: false },
      );
    }

    if (selectedCountry !== null) {
      map.setFeatureState(
        { source: 'countries', sourceLayer: 'country_boundaries', id: selectedCountry },
        { selected: true },
      );
    }
    prevSelectedRef.current = selectedCountry;
  }, [selectedCountry]);

  // Sync compareCountry feature state
  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;

    if (prevComparedRef.current !== null) {
      map.setFeatureState(
        { source: 'countries', sourceLayer: 'country_boundaries', id: prevComparedRef.current },
        { compared: false },
      );
    }

    if (compareCountry !== null && compareCountry !== undefined) {
      map.setFeatureState(
        { source: 'countries', sourceLayer: 'country_boundaries', id: compareCountry },
        { compared: true },
      );
    }
    prevComparedRef.current = compareCountry ?? null;
  }, [compareCountry]);

  // Sync simulation feature states (conflictRole) when simulationRoles changes
  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;

    // Clear previous simulation roles
    simActiveCodesRef.current.forEach((code) => {
      map.setFeatureState(
        { source: 'countries', sourceLayer: 'country_boundaries', id: code },
        { conflictRole: null },
      );
    });
    simActiveCodesRef.current = new Set();

    if (simulationRoles) {
      Object.entries(simulationRoles).forEach(([code, entry]) => {
        map.setFeatureState(
          { source: 'countries', sourceLayer: 'country_boundaries', id: code },
          { conflictRole: entry.role },
        );
        simActiveCodesRef.current.add(code);
      });
    }
  }, [simulationRoles]);

  const onMouseMove = useCallback((e: MapMouseEvent) => {
    const map = mapRef.current;
    if (!map) return;

    const features = e.features ?? [];
    const countryFeat = resolveCountryFeature(features);
    const tradeFeat = features.find((f) => f.layer?.id && ALL_TRADE_LAYER_IDS.includes(f.layer.id));
    const naturalFeat = features.find(
      (f) => f.layer?.id && NATURAL_INTERACTIVE_LAYER_IDS.includes(f.layer.id),
    );
    const militaryFeat = features.find(
      (f) => f.layer?.id && MILITARY_INTERACTIVE_LAYER_IDS.includes(f.layer.id),
    );
    const mineralFeat = features.find(
      (f) => f.layer?.id && RESOURCE_INTERACTIVE_LAYER_IDS.includes(f.layer.id),
    );
    const foodWaterFeat = features.find((f) => f.layer?.id && FW_LAYER_IDS.includes(f.layer.id));
    const illicitLineFeat = features.find(
      (f) => f.layer?.id && ILLICIT_LINE_IDS.includes(f.layer.id),
    );
    const spaceFeat = features.find((f) => f.layer?.id && SPACE_LAYER_IDS.includes(f.layer.id));
    const vaccineFeat = features.find((f) => f.layer?.id === 'hs-vaccine');
    const diseaseBeltFeat = features.find((f) => f.layer?.id === 'hs-disease-fill');
    const empireFeat = features.find((f) => f.layer?.id === HISTORICAL_FILL_ID);

    // Resolve the alpha-3 code — promoteId should set it, but fall back to
    // the raw property if the promoted ID is null/undefined.
    const resolveAlpha3 = (feat: (typeof features)[0]) => {
      const promoted = feat.id;
      if (promoted != null && String(promoted) !== 'null' && String(promoted) !== 'undefined') {
        return String(promoted);
      }
      return (
        ((feat.properties as Record<string, unknown>)?.iso_3166_1_alpha_3 as string | null) ?? null
      );
    };

    // Update country hover feature state
    const newHoverId = countryFeat ? resolveAlpha3(countryFeat) : null;
    if (hoveredIdRef.current !== newHoverId) {
      if (hoveredIdRef.current !== null) {
        map.setFeatureState(
          { source: 'countries', sourceLayer: 'country_boundaries', id: hoveredIdRef.current },
          { hovered: false },
        );
      }
      if (newHoverId !== null) {
        map.setFeatureState(
          { source: 'countries', sourceLayer: 'country_boundaries', id: newHoverId },
          { hovered: true },
        );
      }
      hoveredIdRef.current = newHoverId;
    }

    // Cursor
    const canvas = map.getCanvas();
    const simRoles = simulationRolesRef.current;
    const simRole = newHoverId && simRoles ? simRoles[newHoverId] : null;

    if (simRoles) {
      // Simulation mode: pointer only on countries with a role
      canvas.style.cursor = simRole ? 'pointer' : '';
    } else if (countryFeat && newHoverId) {
      canvas.style.cursor = 'pointer';
    } else if (empireFeat) {
      canvas.style.cursor = 'default';
    } else if (
      tradeFeat ||
      naturalFeat ||
      militaryFeat ||
      mineralFeat ||
      foodWaterFeat ||
      illicitLineFeat ||
      spaceFeat ||
      vaccineFeat ||
      diseaseBeltFeat
    ) {
      canvas.style.cursor = 'default';
    } else {
      canvas.style.cursor = '';
    }

    // Tooltip — empire takes priority in historical mode
    if (empireFeat) {
      const props = empireFeat.properties as { name?: string; color?: string };
      setTooltip({
        x: e.point.x,
        y: e.point.y,
        content: (
          <>
            <strong style={{ color: props.color }}>{props.name}</strong>
            <div className="tooltip-flags">
              <SourceFlag provenance={HISTORICAL_BORDERS_PROVENANCE} />
            </div>
          </>
        ),
      });
    } else if (mineralFeat) {
      const props = mineralFeat.properties as {
        name?: string;
        mineralType?: string;
        country?: string;
        description?: string;
        scale?: string;
      };
      const mineralLabel = props.mineralType
        ? (MINERAL_LABELS[props.mineralType as keyof typeof MINERAL_LABELS] ?? props.mineralType)
        : '';
      const mineralColor = props.mineralType
        ? (MINERAL_COLORS[props.mineralType as keyof typeof MINERAL_COLORS] ?? '#aaa')
        : '#aaa';
      setTooltip({
        x: e.point.x,
        y: e.point.y,
        content: (
          <>
            <strong>{props.name}</strong>
            {mineralLabel && (
              <div className="tooltip-stat" style={{ color: mineralColor }}>
                {mineralLabel}
              </div>
            )}
            {props.country && <div className="tooltip-stat">{props.country}</div>}
            {props.description && <div className="tooltip-desc">{props.description}</div>}
            <LayerFlags ids={['minerals']} />
          </>
        ),
      });
    } else if (foodWaterFeat) {
      const props = foodWaterFeat.properties as {
        name?: string;
        description?: string;
        fwCategory?: string;
      };
      const cat = props.fwCategory;
      const catLabel =
        cat === 'breadbasket'
          ? 'Major breadbasket'
          : cat === 'fertilizer'
            ? 'Fertilizer corridor'
            : cat === 'basin'
              ? 'Transboundary river'
              : '';
      setTooltip({
        x: e.point.x,
        y: e.point.y,
        content: (
          <>
            <strong>{props.name}</strong>
            {catLabel && (
              <div className="tooltip-stat" style={{ color: '#5d4037' }}>
                {catLabel}
              </div>
            )}
            {props.description && <div className="tooltip-desc">{props.description}</div>}
            <LayerFlags
              ids={[
                cat === 'breadbasket'
                  ? 'breadbaskets'
                  : cat === 'fertilizer'
                    ? 'fertilizerRoutes'
                    : 'riverBasins',
              ]}
            />
          </>
        ),
      });
    } else if (diseaseBeltFeat && activeHealthLayersRef.current.has('diseaseBelts')) {
      const props = diseaseBeltFeat.properties as {
        name?: string;
        disease?: string;
        vintageNote?: string;
      };
      setTooltip({
        x: e.point.x,
        y: e.point.y,
        content: (
          <>
            <strong>{props.name}</strong>
            <div className="tooltip-stat" style={{ color: '#558b2f' }}>
              Endemic belt (indicative) · {props.disease ?? 'vector risk'}
            </div>
            {props.vintageNote && <div className="tooltip-desc">{props.vintageNote}</div>}
            <LayerFlags ids={['diseaseBelts']} />
          </>
        ),
      });
    } else if (illicitLineFeat && activeIllicitLayersRef.current.has('narcoticsRoutes')) {
      const props = illicitLineFeat.properties as { name?: string; description?: string };
      setTooltip({
        x: e.point.x,
        y: e.point.y,
        content: (
          <>
            <strong>{props.name}</strong>
            <div className="tooltip-stat" style={{ color: '#b71c1c' }}>
              Macro corridor (illustrative)
            </div>
            {props.description && <div className="tooltip-desc">{props.description}</div>}
            <LayerFlags ids={['narcoticsRoutes']} />
          </>
        ),
      });
    } else if (vaccineFeat && activeHealthLayersRef.current.has('vaccineHubs')) {
      const props = vaccineFeat.properties as { name?: string; country?: string; notes?: string };
      setTooltip({
        x: e.point.x,
        y: e.point.y,
        content: (
          <>
            <strong>{props.name}</strong>
            <div className="tooltip-stat" style={{ color: '#0277bd' }}>
              Manufacturing hub (public refs)
            </div>
            {props.country && <div className="tooltip-stat">{props.country}</div>}
            {props.notes && <div className="tooltip-desc">{props.notes}</div>}
            <LayerFlags ids={['vaccineHubs']} />
          </>
        ),
      });
    } else if (spaceFeat) {
      const props = spaceFeat.properties as {
        name?: string;
        country?: string;
        notes?: string;
        pntCategory?: string;
        launchKind?: string | null;
      };
      const kind = props.launchKind as keyof typeof LAUNCH_KIND_LABELS | null;
      const kindLabel = kind && LAUNCH_KIND_LABELS[kind] ? LAUNCH_KIND_LABELS[kind] : null;
      setTooltip({
        x: e.point.x,
        y: e.point.y,
        content: (
          <>
            <strong>{props.name}</strong>
            {kindLabel && (
              <div className="tooltip-stat" style={{ color: '#1565c0' }}>
                {kindLabel}
              </div>
            )}
            {!kindLabel && props.pntCategory === 'gnssTtc' && (
              <div className="tooltip-stat" style={{ color: '#00838f' }}>
                GNSS / TT&C / deep space (public)
              </div>
            )}
            {!kindLabel && props.pntCategory === 'teleports' && (
              <div className="tooltip-stat" style={{ color: '#5e35b1' }}>
                Teleport / gateway cluster
              </div>
            )}
            {props.country && <div className="tooltip-stat">{props.country}</div>}
            {props.notes && <div className="tooltip-desc">{props.notes}</div>}
            <LayerFlags ids={[props.pntCategory]} />
          </>
        ),
      });
    } else if (countryFeat && simRoles) {
      // Simulation mode tooltip
      const alpha3 = newHoverId ?? resolveAlpha3(countryFeat) ?? '';
      const name = (countryFeat.properties as { name_en?: string })?.name_en ?? alpha3;
      const entry = simRoles[alpha3];
      if (entry) {
        const color = ROLE_COLORS[entry.role] ?? '#888';
        const label = ROLE_LABELS[entry.role] ?? entry.role;
        setTooltip({
          x: e.point.x,
          y: e.point.y,
          content: (
            <>
              <strong>{name}</strong>
              <div className="tooltip-stat" style={{ color }}>
                {label}
              </div>
              <div className="tooltip-desc">{entry.rationale}</div>
              <div className="tooltip-flags">
                <SourceFlag provenance={SIMULATION_PROVENANCE} />
              </div>
            </>
          ),
        });
      } else {
        setTooltip(null);
      }
    } else if (countryFeat) {
      const alpha3 = newHoverId ?? resolveAlpha3(countryFeat) ?? '';
      const name = (countryFeat.properties as { name_en?: string })?.name_en ?? alpha3;
      const currentSelected = selectedCountryRef.current;
      const showCompareHint = currentSelected && alpha3 !== currentSelected;
      const rcLayers = activeResourcesLayersRef.current;
      const illLayers = activeIllicitLayersRef.current;
      const hsLayers = activeHealthLayersRef.current;
      const waterLevel = rcLayers.has('waterStress') ? (WATER_STRESS_DATA[alpha3] ?? null) : null;
      const foodLevel = rcLayers.has('foodImport') ? (FOOD_DEPENDENCY_DATA[alpha3] ?? null) : null;
      const climateLevel = rcLayers.has('climateDisplacement')
        ? (CLIMATE_RISK_DATA[alpha3] ?? null)
        : null;
      const corruptionLevel = illLayers.has('corruptionCpi')
        ? (CORRUPTION_DATA[alpha3] ?? null)
        : null;
      const shadowLevel = illLayers.has('shadowEconomy')
        ? (SHADOW_ECONOMY_DATA[alpha3] ?? null)
        : null;
      const healthSecLevel = hsLayers.has('healthSecurity')
        ? (HEALTH_SECURITY_DATA[alpha3] ?? null)
        : null;
      const hasResourceData =
        waterLevel || foodLevel || climateLevel || corruptionLevel || shadowLevel || healthSecLevel;
      setTooltip({
        x: e.point.x,
        y: e.point.y,
        content: (
          <>
            <strong>{name}</strong>
            {hasResourceData && (
              <>
                <hr className="tooltip-divider" />
                {waterLevel && (
                  <div className="tooltip-row">
                    <span className="tooltip-row-label">Water</span>
                    <span
                      className="tooltip-row-value"
                      style={{ color: WATER_STRESS_COLORS[waterLevel] }}
                    >
                      {WATER_STRESS_LABELS[waterLevel]}
                    </span>
                  </div>
                )}
                {foodLevel && (
                  <div className="tooltip-row">
                    <span className="tooltip-row-label">Wheat</span>
                    <span
                      className="tooltip-row-value"
                      style={{ color: FOOD_DEPENDENCY_COLORS[foodLevel] }}
                    >
                      {FOOD_DEPENDENCY_LABELS[foodLevel]}
                    </span>
                  </div>
                )}
                {climateLevel && (
                  <div className="tooltip-row">
                    <span className="tooltip-row-label">Climate</span>
                    <span
                      className="tooltip-row-value"
                      style={{ color: CLIMATE_RISK_COLORS[climateLevel] }}
                    >
                      {CLIMATE_RISK_LABELS[climateLevel]}
                    </span>
                  </div>
                )}
                {corruptionLevel && (
                  <div className="tooltip-row">
                    <span className="tooltip-row-label">Corruption</span>
                    <span
                      className="tooltip-row-value"
                      style={{ color: CORRUPTION_COLORS[corruptionLevel] }}
                    >
                      {CORRUPTION_LABELS[corruptionLevel]}
                    </span>
                  </div>
                )}
                {shadowLevel && (
                  <div className="tooltip-row">
                    <span className="tooltip-row-label">Shadow econ.</span>
                    <span
                      className="tooltip-row-value"
                      style={{ color: SHADOW_COLORS[shadowLevel] }}
                    >
                      {SHADOW_LABELS[shadowLevel]}
                    </span>
                  </div>
                )}
                {healthSecLevel && (
                  <div className="tooltip-row">
                    <span className="tooltip-row-label">Health sec.</span>
                    <span
                      className="tooltip-row-value"
                      style={{ color: HEALTH_SECURITY_COLORS[healthSecLevel] }}
                    >
                      {HEALTH_SECURITY_LABELS[healthSecLevel]}
                    </span>
                  </div>
                )}
                <LayerFlags
                  ids={[
                    waterLevel && 'waterStress',
                    foodLevel && 'foodImport',
                    climateLevel && 'climateDisplacement',
                    corruptionLevel && 'corruptionCpi',
                    shadowLevel && 'shadowEconomy',
                    healthSecLevel && 'healthSecurity',
                  ]}
                />
              </>
            )}
            {showCompareHint && (
              <div
                className="tooltip-sub"
                style={{ color: 'rgba(204,85,0,0.9)', marginTop: hasResourceData ? 5 : 3 }}
              >
                ↔ Click to compare
              </div>
            )}
          </>
        ),
      });
    } else if (tradeFeat) {
      setTooltip({
        x: e.point.x,
        y: e.point.y,
        content: buildTradeTooltip(
          tradeFeat.properties as Record<string, unknown>,
          tradeFeat.layer?.id ?? '',
        ),
      });
    } else if (naturalFeat) {
      const props = naturalFeat.properties as {
        category?: string;
        name?: string;
        description?: string;
      };
      setTooltip({
        x: e.point.x,
        y: e.point.y,
        content: (
          <>
            <strong>{props.name}</strong>
            {props.description && <div className="tooltip-desc">{props.description}</div>}
            <LayerFlags ids={[props.category]} />
          </>
        ),
      });
    } else if (militaryFeat) {
      const props = militaryFeat.properties as {
        category?: string;
        name?: string;
        nation?: string;
        description?: string;
        facilityType?: string;
      };
      const nationLabel = props.nation
        ? (NATION_LABELS[props.nation as keyof typeof NATION_LABELS] ?? props.nation)
        : '';
      setTooltip({
        x: e.point.x,
        y: e.point.y,
        content: (
          <>
            <strong>{props.name}</strong>
            {props.facilityType && (
              <div className="tooltip-stat" style={{ color: '#ff9800' }}>
                {props.facilityType}
              </div>
            )}
            {nationLabel && <div className="tooltip-stat">{nationLabel}</div>}
            {props.description && <div className="tooltip-desc">{props.description}</div>}
            <LayerFlags ids={[props.category]} />
          </>
        ),
      });
    } else {
      setTooltip(null);
    }
  }, []);

  const onMove = useCallback(
    (e: {
      viewState: {
        latitude: number;
        longitude: number;
        zoom: number;
        bearing: number;
        pitch: number;
      };
    }) => {
      viewStateRef.current = e.viewState;
    },
    [],
  );

  const onMouseLeave = useCallback(() => {
    const map = mapRef.current;
    if (hoveredIdRef.current !== null && map) {
      map.setFeatureState(
        { source: 'countries', sourceLayer: 'country_boundaries', id: hoveredIdRef.current },
        { hovered: false },
      );
      hoveredIdRef.current = null;
    }
    setTooltip(null);
    if (map) map.getCanvas().style.cursor = '';
  }, []);

  const onClick = useCallback(
    (e: MapMouseEvent) => {
      // Simulation or historical mode: no country panel interaction
      if (simulationRolesRef.current) return;
      if (historicalYear !== null) return;

      const features = e.features ?? [];
      const countryFeat = resolveCountryFeature(features);
      if (countryFeat) {
        const promoted = countryFeat.id;
        const alpha3 =
          promoted != null && String(promoted) !== 'null' && String(promoted) !== 'undefined'
            ? String(promoted)
            : (((countryFeat.properties as Record<string, unknown>)
                ?.iso_3166_1_alpha_3 as string) ?? '');
        if (alpha3) {
          const current = selectedCountryRef.current;
          if (!current) {
            onCountrySelect(alpha3);
            // Center map on the selected country
            const geom = countryFeat.geometry;
            if (geom && mapRef.current) {
              const coords: number[][] =
                geom.type === 'Polygon'
                  ? geom.coordinates.flat()
                  : geom.type === 'MultiPolygon'
                    ? geom.coordinates.flat(2)
                    : [];
              if (coords.length) {
                const lngs = coords.map((c) => c[0]);
                const lats = coords.map((c) => c[1]);
                mapRef.current.fitBounds(
                  [
                    [Math.min(...lngs), Math.min(...lats)],
                    [Math.max(...lngs), Math.max(...lats)],
                  ],
                  { padding: 80, maxZoom: 10, duration: 800 },
                );
              }
            }
          } else if (alpha3 === current) {
            // Click primary again → deselect all
            onCountrySelect(null);
            onCompareSelectRef.current?.(null);
          } else {
            // Different country while one is selected → compare
            onCompareSelectRef.current?.(alpha3);
          }
        }
      }
    },
    [onCountrySelect, historicalYear],
  );

  const interactiveLayerIds = useMemo(
    () => [
      ...COUNTRY_INTERACTIVE_LAYER_IDS,
      HISTORICAL_FILL_ID,
      ...ALL_TRADE_LAYER_IDS,
      ...NATURAL_INTERACTIVE_LAYER_IDS,
      ...MILITARY_INTERACTIVE_LAYER_IDS,
      ...RESOURCE_INTERACTIVE_LAYER_IDS,
      ...FOOD_WATER_INTERACTIVE_LAYER_IDS,
      ...ILLICIT_INTERACTIVE_LAYER_IDS,
      ...SPACE_PNT_INTERACTIVE_LAYER_IDS,
      ...HEALTH_INTERACTIVE_LAYER_IDS,
    ],
    [],
  );

  return (
    <div className={`map-wrapper${horizonViewActive ? ' map-wrapper--horizon' : ''}`}>
      <div className={`map-viewport${horizonViewActive ? ' map-viewport--circular' : ''}`}>
        <Map
          key={`${isGlobe ? 'globe' : 'flat'}-${terrain3dEnabled ? '3d' : '2d'}`}
          ref={mapRef}
          initialViewState={viewStateRef.current}
          minZoom={isGlobe ? 0.5 : 2}
          maxZoom={16}
          maxPitch={terrain3dEnabled ? 60 : 85}
          mapStyle="mapbox://styles/mapbox/empty-v9"
          mapboxAccessToken={import.meta.env.VITE_MAPBOX_TOKEN}
          style={{ width: '100%', height: '100%' }}
          interactiveLayerIds={interactiveLayerIds}
          onLoad={() => {
            const map = mapRef.current?.getMap();
            if (!map) return;
            map.setProjection({
              name: terrain3dEnabled ? 'mercator' : isGlobe ? 'globe' : 'mercator',
            });
            const baseFog = MAP_THEME[colorScheme].fog;
            map.setFog(
              horizonViewActiveRef.current
                ? { ...baseFog, 'star-intensity': HORIZON_STAR_INTENSITY }
                : baseFog,
            );

            if (terrain3dEnabled) {
              const trySetTerrain = () => {
                if (map.getSource(TERRAIN_DEM_SOURCE_ID)) {
                  map.setTerrain({ source: TERRAIN_DEM_SOURCE_ID, exaggeration: 1.25 });
                  if (map.getPitch() < 38) {
                    map.easeTo({ pitch: 50, duration: 900, essential: true });
                  }
                } else {
                  map.once('sourcedata', trySetTerrain);
                }
              };
              trySetTerrain();
            } else if (horizonViewActiveRef.current) {
              applyHorizonCamera();
            }
            requestAnimationFrame(() => map.resize());
          }}
          onMove={onMove}
          onMouseMove={onMouseMove}
          onMouseOut={onMouseLeave}
          onClick={onClick}
        >
          {/* Basemap background — ocean / empty style fill */}
          <Layer id="background" type="background" paint={{ 'background-color': mt.bg }} />

          <TerrainReliefLayer
            colorScheme={colorScheme}
            showHillshade={terrainReliefEnabled}
            demNeeded={demNeeded}
          />

          {/* Zoom-dependent street cartography (Mapbox Streets), under graticule + countries */}
          <Source id="mapbox-streets" type="vector" url="mapbox://mapbox.mapbox-streets-v8">
            <StreetDetailLayers colorScheme={colorScheme} />
          </Source>

          {/* Graticule grid — lat/lng lines at 30° intervals */}
          <GraticuleLayer lineColor={mt.graticule} />

          {/* Historical empire layer — rendered below country outlines */}
          {historicalSnapshot && <HistoricalBordersLayer snapshot={historicalSnapshot} />}

          {/* Country polygons from Mapbox vector tileset — exact border alignment */}
          <Source
            id="countries"
            type="vector"
            url="mapbox://mapbox.country-boundaries-v1"
            promoteId={{ country_boundaries: 'iso_3166_1_alpha_3' }}
          >
            <Layer
              id="countries-fill"
              type="fill"
              source-layer="country_boundaries"
              filter={WORLDVIEW_FILTER}
              paint={{
                'fill-color': mt.countryFill,
                'fill-opacity':
                  historicalYear !== null
                    ? 0
                    : [
                        'case',
                        ['boolean', ['feature-state', 'selected'], false],
                        0.001,
                        ['boolean', ['feature-state', 'compared'], false],
                        0.001,
                        ['boolean', ['feature-state', 'hovered'], false],
                        0.1,
                        0.001,
                      ],
              }}
            />
            {/* Simulation fill — colored by conflictRole feature state; transparent when not in simulation */}
            <Layer
              id="countries-sim-fill"
              type="fill"
              source-layer="country_boundaries"
              filter={WORLDVIEW_FILTER}
              paint={{
                'fill-color': [
                  'case',
                  ['==', ['feature-state', 'conflictRole'], 'aggressor'],
                  '#dc2626',
                  ['==', ['feature-state', 'conflictRole'], 'target'],
                  '#d97706',
                  ['==', ['feature-state', 'conflictRole'], 'defending'],
                  '#1d4ed8',
                  ['==', ['feature-state', 'conflictRole'], 'defending-allied'],
                  '#60a5fa',
                  ['==', ['feature-state', 'conflictRole'], 'aggressor-aligned'],
                  '#f97316',
                  ['==', ['feature-state', 'conflictRole'], 'contested'],
                  '#7c3aed',
                  ['==', ['feature-state', 'conflictRole'], 'neutral'],
                  '#94a3b8',
                  'rgba(0,0,0,0)',
                ],
                'fill-opacity': 0.55,
              }}
            />
            <Layer
              id="countries-line"
              type="line"
              source-layer="country_boundaries"
              filter={BORDER_WORLDVIEW_FILTER}
              paint={{
                'line-color': [
                  'case',
                  ['boolean', ['feature-state', 'selected'], false],
                  mt.countryLineSelected,
                  ['boolean', ['feature-state', 'compared'], false],
                  mt.countryLineCompared,
                  ['boolean', ['feature-state', 'hovered'], false],
                  mt.countryLineSelected,
                  mt.countryLineDefault,
                ],
                'line-width': [
                  'case',
                  ['boolean', ['feature-state', 'selected'], false],
                  1.8,
                  ['boolean', ['feature-state', 'compared'], false],
                  1.8,
                  ['boolean', ['feature-state', 'hovered'], false],
                  1.0,
                  0.5,
                ],
              }}
            />
          </Source>

          {/* Country labels from Mapbox Streets (same source id as StreetDetailLayers) */}
          <Layer
            id="country-labels"
            type="symbol"
            source="mapbox-streets"
            source-layer="place_label"
            filter={['==', ['get', 'type'], 'country']}
            layout={{
              'text-field': ['coalesce', ['get', 'name_en'], ['get', 'name']],
              'text-font': ['DIN Offc Pro Medium', 'Arial Unicode MS Regular'],
              'text-size': ['interpolate', ['linear'], ['zoom'], 1, 8, 4, 11, 7, 13],
              'text-transform': 'uppercase',
              'text-letter-spacing': 0.08,
              'text-max-width': 6,
              'text-anchor': 'center',
            }}
            paint={{
              'text-color': mt.labelText,
              'text-opacity': 0.65,
              'text-halo-color': mt.labelHalo,
              'text-halo-width': 1.2,
            }}
          />

          <PowerAlliancesLayer activeLayers={activePowerAllianceLayers} />
          <TradeLanesLayer activeLayers={activeLayers} />
          <NaturalFeaturesLayer activeLayers={activeNaturalLayers} />
          <MilitaryLayer activeLayers={activeMilitaryLayers} />
          <ResourcesClimateLayer activeLayers={activeResourcesLayers} />
          <FoodWaterLayer activeLayers={activeFoodWaterLayers} />
          <IllicitEconomiesLayer activeLayers={activeIllicitLayers} />
          <HealthShockLayer activeLayers={activeHealthLayers} />
          <SpacePntLayer activeLayers={activeSpaceLayers} />
          <GeoLabels />

          <NavigationControl position="bottom-right" />
        </Map>
      </div>

      {/* Overlay — sits above Mapbox canvas; pointer-events: none so map stays interactive */}
      <div className="map-overlay">
        {/* Map mode: Horizon (globe + tilt + porthole) | Globe | Flat Mercator */}
        <div className="projection-mode-group" role="group" aria-label="Map mode">
          <button
            type="button"
            className={`projection-mode-btn${horizonViewActive ? ' active' : ''}`}
            onClick={handleToggleHorizonView}
            title="Horizon view: tilt toward the horizon with a circular window (globe); for ground-to-sky context"
            aria-pressed={horizonViewActive}
          >
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              aria-hidden
            >
              <circle cx="12" cy="12" r="9" />
              <path d="M3 12h3M18 12h3M12 3v3M12 18v3" />
              <ellipse cx="12" cy="12" rx="9" ry="4" />
            </svg>
            <span>Horizon</span>
          </button>
          <button
            type="button"
            className={`projection-mode-btn${globeProjectionActive ? ' active' : ''}`}
            onClick={handleSelectGlobeProjection}
            title="Globe projection"
            aria-pressed={globeProjectionActive}
          >
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              aria-hidden
            >
              <circle cx="12" cy="12" r="10" />
              <line x1="2" y1="12" x2="22" y2="12" />
              <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
            </svg>
            <span>Globe</span>
          </button>
          <button
            type="button"
            className={`projection-mode-btn${flatProjectionActive ? ' active' : ''}`}
            onClick={handleSelectFlatProjection}
            title="Flat map (Mercator)"
            aria-pressed={flatProjectionActive}
          >
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              aria-hidden
            >
              <rect x="2" y="3" width="20" height="18" rx="2" />
              <line x1="2" y1="12" x2="22" y2="12" />
              <line x1="12" y1="3" x2="12" y2="21" />
            </svg>
            <span>Map</span>
          </button>
        </div>

        {/* Floating tooltip */}
        {tooltip && (
          <div className="map-tooltip" style={{ left: tooltip.x + 14, top: tooltip.y - 14 }}>
            {tooltip.content}
          </div>
        )}

        {/* Layer panel — floats above the chips bar */}
        {layerPanelOpen && (
          <LayerControl
            activeLayers={activeLayers}
            onToggle={handleLayerToggle}
            activeNaturalLayers={activeNaturalLayers}
            onNaturalToggle={handleNaturalLayerToggle}
            activeMilitaryLayers={activeMilitaryLayers}
            onMilitaryToggle={handleMilitaryLayerToggle}
            activeResourcesLayers={activeResourcesLayers}
            onResourcesToggle={handleResourcesLayerToggle}
            activePowerAllianceLayers={activePowerAllianceLayers}
            onPowerAllianceToggle={handlePowerAllianceToggle}
            activeFoodWaterLayers={activeFoodWaterLayers}
            onFoodWaterToggle={handleFoodWaterToggle}
            activeIllicitLayers={activeIllicitLayers}
            onIllicitToggle={handleIllicitToggle}
            activeSpaceLayers={activeSpaceLayers}
            onSpaceToggle={handleSpaceToggle}
            activeHealthLayers={activeHealthLayers}
            onHealthToggle={handleHealthToggle}
            terrainReliefEnabled={terrainReliefEnabled}
            onTerrainReliefToggle={handleTerrainReliefToggle}
            terrain3dEnabled={terrain3dEnabled}
            onTerrain3dToggle={handleTerrain3dToggle}
            activePresetId={activePresetId}
            onApplyPreset={handleApplyPreset}
          />
        )}

        {/* Timeline panel */}
        {timelineOpen && (
          <TimeSlider
            selectedYear={historicalYear}
            onChange={onHistoricalYearChange ?? (() => {})}
            onClose={() => setTimelineOpen(false)}
          />
        )}

        {/* Unified chips bar — bottom-left */}
        {!timelineOpen && (
          <div className="map-chips-bar">
            <button
              className={`map-chip${layerPanelOpen ? ' active' : ''}`}
              onClick={() => setLayerPanelOpen((v) => !v)}
            >
              <svg
                width="13"
                height="13"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <polygon points="12 2 2 7 12 12 22 7 12 2" />
                <polyline points="2 17 12 22 22 17" />
                <polyline points="2 12 12 17 22 12" />
              </svg>
              Visualise
            </button>

            {!simulationRoles && (
              <button className="map-chip" onClick={onSimulate}>
                <svg
                  width="13"
                  height="13"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                >
                  <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
                </svg>
                Simulate
              </button>
            )}

            <button
              className={`map-chip${historicalYear !== null ? ' active' : ''}`}
              onClick={() => setTimelineOpen(true)}
            >
              <svg
                width="13"
                height="13"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
              >
                <circle cx="12" cy="12" r="10" />
                <polyline points="12 6 12 12 16 14" />
              </svg>
              Timeline
              {historicalYear !== null &&
                (() => {
                  const snap = HISTORICAL_SNAPSHOTS.find((s) => s.year === historicalYear);
                  return snap ? <span className="map-chip-badge">{snap.label}</span> : null;
                })()}
            </button>
          </div>
        )}
      </div>
      {/* end .map-overlay */}
    </div>
  );
}

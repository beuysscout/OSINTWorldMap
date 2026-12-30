import { useState } from 'react';
import { LAYER_DEFS } from '../../data/tradeLanes';
import type { TradeLaneCategory } from '../../data/tradeLanes';
import { NATURAL_LAYER_DEFS } from '../../data/naturalFeatures';
import type { NaturalFeatureCategory } from '../../data/naturalFeatures';
import { MILITARY_LAYER_DEFS } from '../../data/militaryFeatures';
import type { MilitaryFeatureCategory } from '../../data/militaryFeatures';
import { RC_LAYER_DEFS } from '../../data/resourcesClimate';
import type { ResourcesClimateCategory } from '../../data/resourcesClimate';
import { POWER_ALLIANCE_LAYER_DEFS } from '../../data/powerAlliances';
import type { PowerAllianceCategory } from '../../data/powerAlliances';
import { FW_LAYER_DEFS } from '../../data/foodWaterSystems';
import type { FoodWaterCategory } from '../../data/foodWaterSystems';
import { ILLICIT_LAYER_DEFS } from '../../data/illicitEconomies';
import type { IllicitEconomyCategory } from '../../data/illicitEconomies';
import { SPACE_LAYER_DEFS } from '../../data/spacePnt';
import type { SpacePntCategory } from '../../data/spacePnt';
import { HEALTH_LAYER_DEFS } from '../../data/healthShock';
import type { HealthShockCategory } from '../../data/healthShock';
import {
  LAYER_PROVENANCE,
  PROVENANCE_META,
  STORY_PROVENANCE,
  type Provenance,
  type ProvenanceStatus,
} from '../../data/provenance';
import SourceFlag from './SourceFlag';
import { STORY_PRESETS } from '../../data/storyPresets';
import type { LayerPreset } from '../../data/storyPresets';

interface LayerControlProps {
  activeLayers: Set<TradeLaneCategory>;
  onToggle: (id: TradeLaneCategory) => void;
  activeNaturalLayers: Set<NaturalFeatureCategory>;
  onNaturalToggle: (id: NaturalFeatureCategory) => void;
  activeMilitaryLayers: Set<MilitaryFeatureCategory>;
  onMilitaryToggle: (id: MilitaryFeatureCategory) => void;
  activeResourcesLayers: Set<ResourcesClimateCategory>;
  onResourcesToggle: (id: ResourcesClimateCategory) => void;
  activePowerAllianceLayers: Set<PowerAllianceCategory>;
  onPowerAllianceToggle: (id: PowerAllianceCategory) => void;
  activeFoodWaterLayers: Set<FoodWaterCategory>;
  onFoodWaterToggle: (id: FoodWaterCategory) => void;
  activeIllicitLayers: Set<IllicitEconomyCategory>;
  onIllicitToggle: (id: IllicitEconomyCategory) => void;
  activeSpaceLayers: Set<SpacePntCategory>;
  onSpaceToggle: (id: SpacePntCategory) => void;
  activeHealthLayers: Set<HealthShockCategory>;
  onHealthToggle: (id: HealthShockCategory) => void;
  terrainReliefEnabled: boolean;
  onTerrainReliefToggle: () => void;
  terrain3dEnabled: boolean;
  onTerrain3dToggle: () => void;
  activePresetId: string | null;
  onApplyPreset: (preset: LayerPreset) => void;
}

// Fast id → def lookups
const LAYER_DEF_MAP = Object.fromEntries(LAYER_DEFS.map((d) => [d.id, d]));
const NATURAL_LAYER_DEF_MAP = Object.fromEntries(NATURAL_LAYER_DEFS.map((d) => [d.id, d]));
const MILITARY_LAYER_DEF_MAP = Object.fromEntries(MILITARY_LAYER_DEFS.map((d) => [d.id, d]));
const RC_LAYER_DEF_MAP = Object.fromEntries(RC_LAYER_DEFS.map((d) => [d.id, d]));
const POWER_ALLIANCE_DEF_MAP = Object.fromEntries(POWER_ALLIANCE_LAYER_DEFS.map((d) => [d.id, d]));
const FW_LAYER_DEF_MAP = Object.fromEntries(FW_LAYER_DEFS.map((d) => [d.id, d]));
const ILLICIT_DEF_MAP = Object.fromEntries(ILLICIT_LAYER_DEFS.map((d) => [d.id, d]));
const SPACE_DEF_MAP = Object.fromEntries(SPACE_LAYER_DEFS.map((d) => [d.id, d]));
const HEALTH_DEF_MAP = Object.fromEntries(HEALTH_LAYER_DEFS.map((d) => [d.id, d]));

const DIPLOMATIC_GROUPS: { label: string; ids: PowerAllianceCategory[] }[] = [
  { label: 'Formal Alliances', ids: ['nato', 'csto', 'sco', 'aukus', 'quad'] },
  { label: 'Spheres of Influence', ids: ['sphereUS', 'sphereChina', 'sphereRussia'] },
  { label: 'UN Voting Blocs', ids: ['unWestern', 'unRussiaChinaBloc'] },
  { label: 'Sanctions', ids: ['sanctionsUS', 'sanctionsEU'] },
];

const LAYER_GROUPS: { label: string; ids: TradeLaneCategory[] }[] = [
  { label: 'Maritime', ids: ['shipping', 'energy', 'chokepoints', 'ports'] },
  { label: 'Land', ids: ['bri', 'commodity', 'pipelines', 'cables'] },
];

const NATURAL_GROUPS: { label: string; ids: NaturalFeatureCategory[] }[] = [
  { label: 'Natural', ids: ['mountains', 'rivers', 'deserts'] },
];

function getPresetLayerChips(preset: LayerPreset): { label: string; color: string }[] {
  const chips: { label: string; color: string }[] = [];
  preset.alliances.forEach((id) => {
    const def = POWER_ALLIANCE_DEF_MAP[id];
    if (def) chips.push({ label: def.label, color: def.color });
  });
  preset.trade.forEach((id) => {
    const def = LAYER_DEF_MAP[id];
    if (def) chips.push({ label: def.label, color: def.color });
  });
  preset.military.forEach((id) => {
    const def = MILITARY_LAYER_DEF_MAP[id];
    if (def) chips.push({ label: def.label, color: def.color });
  });
  preset.resources.forEach((id) => {
    const def = RC_LAYER_DEF_MAP[id];
    if (def) chips.push({ label: def.label, color: def.color });
  });
  preset.natural.forEach((id) => {
    const def = NATURAL_LAYER_DEF_MAP[id];
    if (def) chips.push({ label: def.label, color: def.color });
  });
  preset.foodWater.forEach((id) => {
    const def = FW_LAYER_DEF_MAP[id];
    if (def) chips.push({ label: def.label, color: def.color });
  });
  preset.illicit.forEach((id) => {
    const def = ILLICIT_DEF_MAP[id];
    if (def) chips.push({ label: def.label, color: def.color });
  });
  preset.space.forEach((id) => {
    const def = SPACE_DEF_MAP[id];
    if (def) chips.push({ label: def.label, color: def.color });
  });
  preset.health.forEach((id) => {
    const def = HEALTH_DEF_MAP[id];
    if (def) chips.push({ label: def.label, color: def.color });
  });
  return chips;
}

const STATUSES = Object.keys(PROVENANCE_META) as ProvenanceStatus[];

/** e.g. "3 unsourced · 1 analysis" across the layers a story turns on */
function summarizePresetSources(preset: LayerPreset): string {
  const ids = [
    ...preset.alliances,
    ...preset.trade,
    ...preset.military,
    ...preset.resources,
    ...preset.natural,
    ...preset.foodWater,
    ...preset.illicit,
    ...preset.space,
    ...preset.health,
  ];
  return STATUSES.map((status) => ({
    label: PROVENANCE_META[status].label.toLowerCase(),
    count: ids.filter((id) => LAYER_PROVENANCE[id].status === status).length,
  }))
    .filter(({ count }) => count > 0)
    .map(({ label, count }) => `${count} ${label}`)
    .join(' · ');
}

function Chevron({ open }: { open: boolean }) {
  return (
    <svg
      className={`layer-chevron${open ? ' open' : ''}`}
      width="10"
      height="10"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <polyline points="6 9 12 15 18 9" />
    </svg>
  );
}

function LayerBtn({
  active,
  color,
  label,
  description,
  provenance,
  onToggle,
}: {
  active: boolean;
  color: string;
  label: string;
  description: string;
  provenance: Provenance;
  onToggle: () => void;
}) {
  return (
    <button
      className={`layer-toggle ${active ? 'active' : ''}`}
      onClick={onToggle}
      title={description}
    >
      <span
        className="layer-swatch"
        style={{ background: active ? color : 'transparent', borderColor: color }}
      />
      <span className="layer-label">
        {label}
        <SourceFlag provenance={provenance} showNote={active} />
      </span>
      <span
        className={`badge badge-xs font-bold ${active ? '' : 'opacity-40'}`}
        style={
          active
            ? { backgroundColor: color, borderColor: color, color: '#fff' }
            : { borderColor: 'currentColor' }
        }
      >
        {active ? 'ON' : 'OFF'}
      </span>
    </button>
  );
}

function SectionHeader({
  label,
  activeCount,
  open,
  onToggle,
}: {
  label: string;
  activeCount: number;
  open: boolean;
  onToggle: () => void;
}) {
  return (
    <button className={`layer-section-header${open ? ' open' : ''}`} onClick={onToggle}>
      <span className="layer-section-label">{label}</span>
      {activeCount > 0 && !open && <span className="layer-section-badge">{activeCount} on</span>}
      <Chevron open={open} />
    </button>
  );
}

export default function LayerControl({
  activeLayers,
  onToggle,
  activeNaturalLayers,
  onNaturalToggle,
  activeMilitaryLayers,
  onMilitaryToggle,
  activeResourcesLayers,
  onResourcesToggle,
  activePowerAllianceLayers,
  onPowerAllianceToggle,
  activeFoodWaterLayers,
  onFoodWaterToggle,
  activeIllicitLayers,
  onIllicitToggle,
  activeSpaceLayers,
  onSpaceToggle,
  activeHealthLayers,
  onHealthToggle,
  terrainReliefEnabled,
  onTerrainReliefToggle,
  terrain3dEnabled,
  onTerrain3dToggle,
  activePresetId,
  onApplyPreset,
}: LayerControlProps) {
  const [activeTab, setActiveTab] = useState<'stories' | 'layers'>('stories');
  const [expandedPresetId, setExpandedPresetId] = useState<string | null>(null);
  const [expandedSections, setExpandedSections] = useState<Set<string>>(() => new Set(['terrain']));

  function toggleSection(id: string) {
    setExpandedSections((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }

  return (
    <div className="layer-control">
      {/* Tab bar */}
      <div className="layer-control-tabs">
        <button
          className={`layer-tab${activeTab === 'stories' ? ' active' : ''}`}
          onClick={() => setActiveTab('stories')}
        >
          Stories
        </button>
        <button
          className={`layer-tab${activeTab === 'layers' ? ' active' : ''}`}
          onClick={() => setActiveTab('layers')}
        >
          Layers
        </button>
      </div>

      {/* Stories tab */}
      {activeTab === 'stories' && (
        <ul className="preset-list">
          {STORY_PRESETS.map((preset) => {
            const isActive = activePresetId === preset.id;
            const isExpanded = isActive || expandedPresetId === preset.id;
            const chips = getPresetLayerChips(preset);
            return (
              <li key={preset.id}>
                <div
                  className={`preset-card${isActive ? ' active' : ''}`}
                  style={{ '--preset-accent': preset.accentColor } as React.CSSProperties}
                >
                  <button
                    className="preset-card-header"
                    onClick={() => setExpandedPresetId(isExpanded ? null : preset.id)}
                    aria-expanded={isExpanded}
                  >
                    <div className="preset-card-titles">
                      <span className="preset-card-title">{preset.title}</span>
                      <span className="preset-card-tagline">{preset.tagline}</span>
                    </div>
                    <Chevron open={isExpanded} />
                  </button>
                  <div className={`preset-card-body${isExpanded ? ' open' : ''}`}>
                    <p className="preset-card-desc">{preset.description}</p>
                    <div className="preset-card-chips">
                      {chips.map((chip) => (
                        <span
                          key={chip.label}
                          className="preset-chip"
                          style={{ borderColor: chip.color, color: chip.color }}
                        >
                          <span className="preset-chip-dot" style={{ background: chip.color }} />
                          {chip.label}
                        </span>
                      ))}
                    </div>
                    <div className="preset-sources">
                      <SourceFlag provenance={STORY_PROVENANCE} showNote />
                      <span>Layers: {summarizePresetSources(preset)}</span>
                    </div>
                    <button
                      className={`preset-activate-btn${isActive ? ' active' : ''}`}
                      style={
                        isActive
                          ? { backgroundColor: preset.accentColor, borderColor: preset.accentColor }
                          : { borderColor: preset.accentColor, color: preset.accentColor }
                      }
                      onClick={(e) => {
                        e.stopPropagation();
                        onApplyPreset(preset);
                      }}
                    >
                      {isActive ? (
                        <>
                          <svg
                            width="10"
                            height="10"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="3"
                          >
                            <polyline points="20 6 9 17 4 12" />
                          </svg>
                          Active
                        </>
                      ) : (
                        'Activate'
                      )}
                    </button>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      )}

      {/* Layers tab */}
      {activeTab === 'layers' && (
        <ul className="layer-control-list">
          <li>
            <details className="source-key">
              <summary>What the source labels mean</summary>
              {STATUSES.map((status) => (
                <SourceFlag
                  key={status}
                  provenance={{ status, note: PROVENANCE_META[status].meaning }}
                  showNote
                />
              ))}
            </details>
          </li>
          {/* ── Terrain (Mapbox DEM) ─────────────────────────────────────────── */}
          <li className="layer-section">
            <SectionHeader
              label="Terrain"
              activeCount={(terrainReliefEnabled ? 1 : 0) + (terrain3dEnabled ? 1 : 0)}
              open={expandedSections.has('terrain')}
              onToggle={() => toggleSection('terrain')}
            />
            {expandedSections.has('terrain') && (
              <ul className="layer-section-body">
                <li>
                  <LayerBtn
                    active={terrainReliefEnabled}
                    color="#6b7c3a"
                    label="Shaded relief"
                    description="Global hillshade from terrain elevation (2D)"
                    provenance={LAYER_PROVENANCE.terrain}
                    onToggle={onTerrainReliefToggle}
                  />
                </li>
                <li>
                  <LayerBtn
                    active={terrain3dEnabled}
                    color="#5a6d8a"
                    label="3D terrain"
                    description="Extruded surface with pitch; max pitch capped for stability"
                    provenance={LAYER_PROVENANCE.terrain}
                    onToggle={onTerrain3dToggle}
                  />
                </li>
              </ul>
            )}
          </li>

          {/* ── Diplomatic ───────────────────────────────────────────────────── */}
          <li className="layer-section">
            <SectionHeader
              label="Diplomatic"
              activeCount={activePowerAllianceLayers.size}
              open={expandedSections.has('diplomatic')}
              onToggle={() => toggleSection('diplomatic')}
            />
            {expandedSections.has('diplomatic') && (
              <ul className="layer-section-body">
                {DIPLOMATIC_GROUPS.map((group) => (
                  <li key={group.label} className="layer-group">
                    <span className="layer-group-label">{group.label}</span>
                    <ul className="layer-group-items">
                      {group.ids.map((id) => {
                        const def = POWER_ALLIANCE_DEF_MAP[id];
                        return (
                          <li key={id}>
                            <LayerBtn
                              active={activePowerAllianceLayers.has(id)}
                              color={def.color}
                              label={def.label}
                              description={def.description}
                              provenance={LAYER_PROVENANCE[def.id]}
                              onToggle={() => onPowerAllianceToggle(id)}
                            />
                          </li>
                        );
                      })}
                    </ul>
                  </li>
                ))}
              </ul>
            )}
          </li>

          {/* ── Trade & Routes ────────────────────────────────────────────────── */}
          <li className="layer-section">
            <SectionHeader
              label="Trade & Routes"
              activeCount={activeLayers.size}
              open={expandedSections.has('trade')}
              onToggle={() => toggleSection('trade')}
            />
            {expandedSections.has('trade') && (
              <ul className="layer-section-body">
                {LAYER_GROUPS.map((group) => (
                  <li key={group.label} className="layer-group">
                    <span className="layer-group-label">{group.label}</span>
                    <ul className="layer-group-items">
                      {group.ids.map((id) => {
                        const layer = LAYER_DEF_MAP[id];
                        return (
                          <li key={id}>
                            <LayerBtn
                              active={activeLayers.has(id)}
                              color={layer.color}
                              label={layer.label}
                              description={layer.description}
                              provenance={LAYER_PROVENANCE[layer.id]}
                              onToggle={() => onToggle(id)}
                            />
                          </li>
                        );
                      })}
                    </ul>
                  </li>
                ))}
              </ul>
            )}
          </li>

          {/* ── Military ─────────────────────────────────────────────────────── */}
          <li className="layer-section">
            <SectionHeader
              label="Military"
              activeCount={activeMilitaryLayers.size}
              open={expandedSections.has('military')}
              onToggle={() => toggleSection('military')}
            />
            {expandedSections.has('military') && (
              <ul className="layer-section-body">
                {MILITARY_LAYER_DEFS.map((def) => (
                  <li key={def.id}>
                    <LayerBtn
                      active={activeMilitaryLayers.has(def.id)}
                      color={def.color}
                      label={def.label}
                      description={def.description}
                      provenance={LAYER_PROVENANCE[def.id]}
                      onToggle={() => onMilitaryToggle(def.id)}
                    />
                  </li>
                ))}
              </ul>
            )}
          </li>

          {/* ── Natural Borders ───────────────────────────────────────────────── */}
          <li className="layer-section">
            <SectionHeader
              label="Natural Borders"
              activeCount={activeNaturalLayers.size}
              open={expandedSections.has('natural')}
              onToggle={() => toggleSection('natural')}
            />
            {expandedSections.has('natural') && (
              <ul className="layer-section-body">
                {NATURAL_GROUPS.flatMap((g) =>
                  g.ids.map((id) => {
                    const def = NATURAL_LAYER_DEF_MAP[id];
                    return (
                      <li key={id}>
                        <LayerBtn
                          active={activeNaturalLayers.has(id)}
                          color={def.color}
                          label={def.label}
                          description={def.description}
                          provenance={LAYER_PROVENANCE[def.id]}
                          onToggle={() => onNaturalToggle(id)}
                        />
                      </li>
                    );
                  }),
                )}
              </ul>
            )}
          </li>

          {/* ── Resources & Climate ───────────────────────────────────────────── */}
          <li className="layer-section">
            <SectionHeader
              label="Resources & Climate"
              activeCount={activeResourcesLayers.size}
              open={expandedSections.has('resources')}
              onToggle={() => toggleSection('resources')}
            />
            {expandedSections.has('resources') && (
              <ul className="layer-section-body">
                {RC_LAYER_DEFS.map((def) => (
                  <li key={def.id}>
                    <LayerBtn
                      active={activeResourcesLayers.has(def.id)}
                      color={def.color}
                      label={def.label}
                      description={def.description}
                      provenance={LAYER_PROVENANCE[def.id]}
                      onToggle={() => onResourcesToggle(def.id)}
                    />
                  </li>
                ))}
              </ul>
            )}
          </li>

          {/* ── Food & Water Systems ──────────────────────────────────────────── */}
          <li className="layer-section">
            <SectionHeader
              label="Food & Water"
              activeCount={activeFoodWaterLayers.size}
              open={expandedSections.has('foodWater')}
              onToggle={() => toggleSection('foodWater')}
            />
            {expandedSections.has('foodWater') && (
              <ul className="layer-section-body">
                {FW_LAYER_DEFS.map((def) => (
                  <li key={def.id}>
                    <LayerBtn
                      active={activeFoodWaterLayers.has(def.id)}
                      color={def.color}
                      label={def.label}
                      description={def.description}
                      provenance={LAYER_PROVENANCE[def.id]}
                      onToggle={() => onFoodWaterToggle(def.id)}
                    />
                  </li>
                ))}
              </ul>
            )}
          </li>

          {/* ── Illicit economies ─────────────────────────────────────────────── */}
          <li className="layer-section">
            <SectionHeader
              label="Illicit economies"
              activeCount={activeIllicitLayers.size}
              open={expandedSections.has('illicit')}
              onToggle={() => toggleSection('illicit')}
            />
            {expandedSections.has('illicit') && (
              <ul className="layer-section-body">
                {ILLICIT_LAYER_DEFS.map((def) => (
                  <li key={def.id}>
                    <LayerBtn
                      active={activeIllicitLayers.has(def.id)}
                      color={def.color}
                      label={def.label}
                      description={def.description}
                      provenance={LAYER_PROVENANCE[def.id]}
                      onToggle={() => onIllicitToggle(def.id)}
                    />
                  </li>
                ))}
              </ul>
            )}
          </li>

          {/* ── Space & PNT ───────────────────────────────────────────────────── */}
          <li className="layer-section">
            <SectionHeader
              label="Space & PNT"
              activeCount={activeSpaceLayers.size}
              open={expandedSections.has('spacePnt')}
              onToggle={() => toggleSection('spacePnt')}
            />
            {expandedSections.has('spacePnt') && (
              <ul className="layer-section-body">
                {SPACE_LAYER_DEFS.map((def) => (
                  <li key={def.id}>
                    <LayerBtn
                      active={activeSpaceLayers.has(def.id)}
                      color={def.color}
                      label={def.label}
                      description={def.description}
                      provenance={LAYER_PROVENANCE[def.id]}
                      onToggle={() => onSpaceToggle(def.id)}
                    />
                  </li>
                ))}
              </ul>
            )}
          </li>

          {/* ── Health & shock ───────────────────────────────────────────────── */}
          <li className="layer-section">
            <SectionHeader
              label="Health & shock"
              activeCount={activeHealthLayers.size}
              open={expandedSections.has('healthShock')}
              onToggle={() => toggleSection('healthShock')}
            />
            {expandedSections.has('healthShock') && (
              <ul className="layer-section-body">
                {HEALTH_LAYER_DEFS.map((def) => (
                  <li key={def.id}>
                    <LayerBtn
                      active={activeHealthLayers.has(def.id)}
                      color={def.color}
                      label={def.label}
                      description={def.description}
                      provenance={LAYER_PROVENANCE[def.id]}
                      onToggle={() => onHealthToggle(def.id)}
                    />
                  </li>
                ))}
              </ul>
            )}
          </li>
        </ul>
      )}
    </div>
  );
}

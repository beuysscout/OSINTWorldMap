import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import { LayerFlags } from '../components/UI/SourceFlag';
import { militaryBases, navalBases, nuclearSites } from './militaryFeatures';
import { deserts, mountains, rivers } from './naturalFeatures';
import { LAYER_PROVENANCE } from './provenance';
import { DEFENSE_TREATIES } from './securityTies';
import { spaceFacilities } from './spacePnt';

const flags = (...ids: (string | null)[]) =>
  renderToStaticMarkup(createElement(LayerFlags, { ids }));

describe('source flags', () => {
  // Map tooltips look flags up by the category carried on each feature
  it('resolves a flag for every feature category', () => {
    const features = [
      ...militaryBases,
      ...navalBases,
      ...nuclearSites,
      ...rivers,
      ...mountains,
      ...deserts,
      ...spaceFacilities,
    ];
    for (const category of new Set(features.map((f) => f.category))) {
      expect(LAYER_PROVENANCE[category], category).toBeDefined();
    }
  });

  it('shows one flag per status and ignores layers that are off', () => {
    expect(flags('waterStress', 'foodImport', null).match(/Source not verified/g)).toHaveLength(1);
    expect(flags('waterStress', 'sphereUS')).toContain('Analysis');
  });

  it('calls treaties sourced only while each one links to a source', () => {
    for (const { name, sourceUrl } of DEFENSE_TREATIES) {
      expect(sourceUrl, name).toMatch(/^https:\/\//);
    }
  });
});

import { describe, expect, it } from 'vitest';
import { countriesData } from './countries';
import { computeRelationship } from './relationships';
import { DEFENSE_TREATIES, SECURITY_PARTNERSHIPS } from './securityTies';

const relate = (a: string, b: string) => computeRelationship(countriesData[a], countriesData[b]);
const codes = Object.keys(countriesData);
const pairs = codes.flatMap((a, i) => codes.slice(i + 1).map((b) => [a, b] as const));

describe('computeRelationship', () => {
  it.each([
    ['IND', 'TUR', 'Shared Memberships'], // G20 only
    ['CHN', 'BRA', 'Trade Partners'], // BRICS plus trade
    ['USA', 'JPN', 'Allied'], // treaty listed on one side only in countries.ts
    ['USA', 'KOR', 'Allied'],
    ['USA', 'AUS', 'Allied'], // ANZUS
    ['USA', 'CAN', 'Allied'], // NATO
    ['SAU', 'TUR', 'Allied'], // Makkah agreement
    ['GBR', 'AUS', 'Security Partners'], // AUKUS and Five Eyes, no treaty
    ['CHN', 'IND', 'Complex'],
    ['USA', 'CHN', 'Rivals'],
  ])('%s and %s: %s', (a, b, label) => {
    expect(relate(a, b).levelLabel).toBe(label);
  });

  it('labels a pair Allied only when they share a defense treaty', () => {
    for (const [a, b] of pairs) {
      const rel = relate(a, b);
      if (rel.level === 'ally') expect(rel.defenseTreaties, `${a}-${b}`).not.toHaveLength(0);
    }
  });

  it('gives the same label in both directions', () => {
    for (const [a, b] of pairs) {
      expect(relate(a, b).levelLabel, `${a}-${b}`).toBe(relate(b, a).levelLabel);
    }
  });

  it('has no duplicate members or names in the security data', () => {
    const ties = [...DEFENSE_TREATIES, ...SECURITY_PARTNERSHIPS];
    expect(new Set(ties.map((t) => t.name)).size).toBe(ties.length);
    for (const { name, members } of ties) {
      expect(new Set(members).size, name).toBe(members.length);
    }
  });
});

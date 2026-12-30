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

describe('cultural links', () => {
  it.each([
    ['SAU', 'TUR', [], ['Islam']],
    ['SAU', 'EGY', ['Arabic'], ['Islam']],
    ['GBR', 'ZAF', ['English'], ['Christianity', 'Islam', 'Hinduism']],
    ['RUS', 'ITA', [], ['Christianity']],
    ['USA', 'DEU', [], ['Christianity', 'Islam']], // "Unaffiliated" is not a shared religion
    ['JPN', 'SAU', [], []],
  ])('%s and %s', (a, b, languages, religions) => {
    const rel = relate(a, b);
    expect(rel.sharedLanguages).toEqual(languages);
    expect(rel.sharedReligions).toEqual(religions);
  });

  // Display entries that deliberately have no key: not a religion, or not a single named one
  const UNKEYED = [
    'Unaffiliated',
    'No affiliation',
    'No religion',
    'No religion (growing)',
    'Atheism/Agnosticism',
    'Secularism (Laïcité)',
    'Folk religions',
    'Traditional African religions',
    'Afro-Brazilian religions',
    'Evangelicalism', // covered by the Christianity key
    'Alevism', // Turkey already has the Islam key
    'Indigenous languages',
    '68 Indigenous languages',
    '700+ regional languages',
    '21 other official languages',
  ];

  it.each(codes)('%s keys and display text agree', (code) => {
    const { languages, languageKeys, religions, religionKeys } = countriesData[code].culture;
    for (const [labels, keys] of [
      [languages, languageKeys],
      [religions, religionKeys],
    ]) {
      for (const key of keys) {
        expect(
          labels.some((l) => l.includes(key)),
          `key without text: ${key}`,
        ).toBe(true);
      }
      for (const label of labels.filter((l) => !UNKEYED.includes(l))) {
        expect(
          keys.some((k) => label.includes(k)),
          `text without key: ${label}`,
        ).toBe(true);
      }
    }
  });
});

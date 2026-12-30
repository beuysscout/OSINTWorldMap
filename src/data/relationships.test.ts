import { describe, expect, it } from 'vitest';
import { BLOCS } from './blocs';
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
    ['RUS', 'CAN', 'Rivals'], // Russia lists NATO
    ['RUS', 'TUR', 'Complex'], // NATO member, but each lists the other for trade
    ['MEX', 'ITA', 'Trade Partners'], // Mexico lists the EU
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

describe('rival and trade listings', () => {
  it('says when a tie comes through a bloc', () => {
    expect(relate('MEX', 'ITA').tradeLink).toEqual({
      aListsB: { via: 'the European Union' },
      bListsA: null,
    });
    expect(relate('MEX', 'ITA').levelDetail).toBe('Trade through a bloc');
    expect(relate('RUS', 'CAN').levelDetail).toBe('Rivals through a bloc');
  });

  it('prefers a direct listing over a bloc', () => {
    expect(relate('RUS', 'USA').tension.aListsB).toEqual({ via: null });
    expect(relate('FRA', 'DEU').tradeLink.aListsB).toEqual({ via: null });
  });

  // Names of listed places with no profile in countries.ts
  const OTHER_NAMES: Record<string, string> = {
    ARE: 'UAE',
    BLR: 'Belarus',
    ETH: 'Ethiopia',
    GRC: 'Greece',
    IRN: 'Iran',
    PAK: 'Pakistan',
    PRK: 'North Korea',
    SYR: 'Syria',
    TWN: 'Taiwan',
    UKR: 'Ukraine',
    VNM: 'Vietnam',
  };
  const UNKEYED = ['Kurdish groups', 'Muslim Brotherhood']; // not countries or blocs
  const nameOf = (key: string) =>
    BLOCS[key]?.name.replace('the ', '') ?? countriesData[key]?.name ?? OTHER_NAMES[key];

  it.each(codes)('%s keys and display text agree', (code) => {
    const { economics, geopolitics } = countriesData[code];
    for (const [labels, keys] of [
      [economics.tradePartners, economics.tradePartnerKeys],
      [geopolitics.rivals, geopolitics.rivalKeys],
    ]) {
      for (const key of keys) {
        expect(nameOf(key), `unknown key: ${key}`).toBeDefined();
        expect(
          labels.some((l) => l.includes(nameOf(key))),
          `key without text: ${key}`,
        ).toBe(true);
      }
      for (const label of labels.filter((l) => !UNKEYED.includes(l))) {
        expect(
          keys.some((k) => label.includes(nameOf(k))),
          `text without key: ${label}`,
        ).toBe(true);
      }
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

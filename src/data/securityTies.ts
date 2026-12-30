import { AUKUS_MEMBERS, NATO_MEMBERS, QUAD_MEMBERS, SCO_MEMBERS } from './powerAlliances';

// Membership is by alpha-3 code, not by matching the free-text `alliances` lists
// in countries.ts: those name the same treaty differently, or list it on one side only.

export interface DefenseTreaty {
  name: string;
  year: number;
  members: string[];
  sourceUrl: string;
}

export interface SecurityPartnership {
  name: string;
  members: string[];
}

const US_DEFENSE_ARRANGEMENTS =
  'https://www.defenseone.com/ideas/2017/02/mapped-americas-collective-defense-agreements/135114/';

/**
 * Treaties in force that commit members to respond to an attack on one another.
 * The test is the legal commitment, not how likely it is to be honored.
 * Members are limited to those relevant to countries in countries.ts, except
 * where a full list is shared with powerAlliances.ts.
 */
export const DEFENSE_TREATIES: DefenseTreaty[] = [
  { name: 'NATO', year: 1949, members: NATO_MEMBERS, sourceUrl: US_DEFENSE_ARRANGEMENTS },
  {
    name: 'ANZUS',
    year: 1951,
    members: ['AUS', 'USA'], // US obligations to New Zealand suspended since 1986
    sourceUrl: US_DEFENSE_ARRANGEMENTS,
  },
  {
    name: 'US-Japan Security Treaty',
    year: 1960,
    members: ['JPN', 'USA'],
    sourceUrl: US_DEFENSE_ARRANGEMENTS,
  },
  {
    name: 'US-ROK Mutual Defense Treaty',
    year: 1953,
    members: ['KOR', 'USA'],
    sourceUrl: US_DEFENSE_ARRANGEMENTS,
  },
  {
    name: 'Rio Treaty',
    year: 1947,
    members: ['ARG', 'BRA', 'USA'], // Mexico denounced it in 2002, effective 2004
    sourceUrl: 'https://www.oas.org/juridico/english/sigs/b-29.html',
  },
  {
    name: 'Arab League Joint Defense Treaty',
    year: 1950,
    members: ['EGY', 'SAU'],
    sourceUrl: 'https://avalon.law.yale.edu/20th_century/arabjoin.asp',
  },
  {
    name: 'Makkah Joint Defense Agreement',
    year: 2026,
    members: ['PAK', 'SAU', 'TUR'],
    sourceUrl:
      'https://www.arabnews.com/middle-east/erdogan-completes-ratification-process-for-the-makkah-agreement-on-joint-defense-3014220',
  },
];

/** Defense or intelligence cooperation with no commitment to defend one another. */
export const SECURITY_PARTNERSHIPS: SecurityPartnership[] = [
  { name: 'Five Eyes', members: ['AUS', 'CAN', 'GBR', 'NZL', 'USA'] },
  { name: 'AUKUS', members: AUKUS_MEMBERS },
  { name: 'Quad', members: QUAD_MEMBERS },
  { name: 'Shanghai Cooperation Organisation', members: SCO_MEMBERS },
];

export function sharedTies<T extends { members: string[] }>(ties: T[], a: string, b: string): T[] {
  return ties.filter(({ members }) => members.includes(a) && members.includes(b));
}

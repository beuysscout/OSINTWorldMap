import type { CountryStaticData, LanguageKey, ReligionKey } from '../types';
import { BLOCS } from './blocs';
import {
  DEFENSE_TREATIES,
  SECURITY_PARTNERSHIPS,
  sharedTies,
  type DefenseTreaty,
} from './securityTies';

export type RelationshipLevel = 'ally' | 'security' | 'partner' | 'neutral' | 'rival';

/** One country naming another, directly or through a bloc the other belongs to */
export interface Listing {
  via: string | null;
}

interface MutualListing {
  aListsB: Listing | null;
  bListsA: Listing | null;
}

export interface CountryRelationship {
  level: RelationshipLevel;
  levelLabel: string;
  levelDetail: string;
  defenseTreaties: DefenseTreaty[];
  securityPartnerships: string[];
  /** Other shared memberships: forums, trade blocs and political unions */
  sharedOrganizations: string[];
  tradeLink: MutualListing;
  tension: MutualListing;
  sharedLanguages: LanguageKey[];
  sharedReligions: ReligionKey[];
}

function isDirect({ aListsB, bListsA }: MutualListing): boolean {
  return aListsB?.via === null || bListsA?.via === null;
}

function findListing(keys: string[], code: string): Listing | null {
  if (keys.includes(code)) return { via: null };
  const bloc = keys.find((key) => BLOCS[key]?.members.includes(code));
  return bloc ? { via: BLOCS[bloc].name } : null;
}

export function computeRelationship(
  a: CountryStaticData,
  b: CountryStaticData,
): CountryRelationship {
  const defenseTreaties = sharedTies(DEFENSE_TREATIES, a.code, b.code);
  const securityPartnerships = sharedTies(SECURITY_PARTNERSHIPS, a.code, b.code).map((p) => p.name);
  const securityNames = [...defenseTreaties.map((t) => t.name), ...securityPartnerships];

  const sharedOrganizations = a.geopolitics.alliances.filter(
    (al) =>
      !securityNames.includes(al) &&
      b.geopolitics.alliances.some((bl) => al.toLowerCase() === bl.toLowerCase()),
  );

  const tension = {
    aListsB: findListing(a.geopolitics.rivalKeys, b.code),
    bListsA: findListing(b.geopolitics.rivalKeys, a.code),
  };
  const tradeLink = {
    aListsB: findListing(a.economics.tradePartnerKeys, b.code),
    bListsA: findListing(b.economics.tradePartnerKeys, a.code),
  };

  const sharedLanguages = a.culture.languageKeys.filter((key) =>
    b.culture.languageKeys.includes(key),
  );

  const sharedReligions = a.culture.religionKeys.filter((key) =>
    b.culture.religionKeys.includes(key),
  );

  const hasTension = !!(tension.aListsB || tension.bListsA);
  const hasDirectTension = isDirect(tension);
  const hasTradeLink = !!(tradeLink.aListsB || tradeLink.bListsA);
  const hasDirectTradeLink = isDirect(tradeLink);
  const hasMembership = securityNames.length > 0 || sharedOrganizations.length > 0;

  let level: RelationshipLevel;
  let levelLabel: string;
  let levelDetail: string;

  if (hasTension && hasMembership) {
    level = 'neutral';
    levelLabel = 'Complex';
    levelDetail = 'Rivals with shared memberships';
  } else if (hasTension && !hasDirectTension && hasDirectTradeLink) {
    level = 'neutral';
    levelLabel = 'Complex';
    levelDetail = 'Bloc-level rivals that trade directly';
  } else if (hasTension) {
    level = 'rival';
    levelLabel = 'Rivals';
    levelDetail = hasDirectTension ? 'Designated rivals' : 'Rivals through a bloc';
  } else if (defenseTreaties.length > 0) {
    level = 'ally';
    levelLabel = 'Allied';
    levelDetail = 'Mutual defense treaty';
  } else if (securityPartnerships.length > 0) {
    level = 'security';
    levelLabel = 'Security Partners';
    levelDetail = 'No mutual defense treaty';
  } else if (hasTradeLink) {
    level = 'partner';
    levelLabel = 'Trade Partners';
    levelDetail = hasDirectTradeLink ? 'Bilateral trade relationship' : 'Trade through a bloc';
  } else if (hasMembership) {
    level = 'neutral';
    levelLabel = 'Shared Memberships';
    levelDetail = 'No mutual defense treaty';
  } else {
    level = 'neutral';
    levelLabel = 'No Significant Ties';
    levelDetail = 'Limited documented ties';
  }

  return {
    level,
    levelLabel,
    levelDetail,
    defenseTreaties,
    securityPartnerships,
    sharedOrganizations,
    tradeLink,
    tension,
    sharedLanguages,
    sharedReligions,
  };
}

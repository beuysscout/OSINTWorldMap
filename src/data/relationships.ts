import type { CountryStaticData } from '../types';
import {
  DEFENSE_TREATIES,
  SECURITY_PARTNERSHIPS,
  sharedTies,
  type DefenseTreaty,
} from './securityTies';

export type RelationshipLevel = 'ally' | 'security' | 'partner' | 'neutral' | 'rival';

export interface CountryRelationship {
  level: RelationshipLevel;
  levelLabel: string;
  levelDetail: string;
  defenseTreaties: DefenseTreaty[];
  securityPartnerships: string[];
  /** Other shared memberships: forums, trade blocs and political unions */
  sharedOrganizations: string[];
  tradeLink: { aListsB: boolean; bListsA: boolean };
  tension: { aListsB: boolean; bListsA: boolean };
  sharedLanguages: string[];
  sharedReligions: string[];
}

function nameMatch(entry: string, target: string): boolean {
  const e = entry.toLowerCase().trim();
  const t = target.toLowerCase().trim();
  return e.includes(t) || t.includes(e);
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

  const aListsBAsRival = a.geopolitics.rivals.some((r) => nameMatch(r, b.name));
  const bListsAAsRival = b.geopolitics.rivals.some((r) => nameMatch(r, a.name));

  const aListsBAsTradePartner = a.economics.tradePartners.some((p) => nameMatch(p, b.name));
  const bListsAAsTradePartner = b.economics.tradePartners.some((p) => nameMatch(p, a.name));

  const sharedLanguages = a.culture.languages.filter((l) =>
    b.culture.languages.some((bl) => l.toLowerCase() === bl.toLowerCase()),
  );

  const sharedReligions = a.culture.religions.filter((r) =>
    b.culture.religions.some((br) => r.toLowerCase() === br.toLowerCase()),
  );

  const hasTension = aListsBAsRival || bListsAAsRival;
  const hasTradeLink = aListsBAsTradePartner || bListsAAsTradePartner;
  const hasMembership = securityNames.length > 0 || sharedOrganizations.length > 0;

  let level: RelationshipLevel;
  let levelLabel: string;
  let levelDetail: string;

  if (hasTension && hasMembership) {
    level = 'neutral';
    levelLabel = 'Complex';
    levelDetail = 'Rivals with shared memberships';
  } else if (hasTension) {
    level = 'rival';
    levelLabel = 'Rivals';
    levelDetail = 'Designated rivals';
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
    levelDetail = 'Bilateral trade relationship';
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
    tradeLink: { aListsB: aListsBAsTradePartner, bListsA: bListsAAsTradePartner },
    tension: { aListsB: aListsBAsRival, bListsA: bListsAAsRival },
    sharedLanguages,
    sharedReligions,
  };
}

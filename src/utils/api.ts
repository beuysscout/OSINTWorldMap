import type { IndicatorKey, WorldBankIndicator } from '../types';

const WORLD_BANK_BASE = 'https://api.worldbank.org/v2';
const REQUEST_TIMEOUT_MS = 45_000; // the API can take 20s+ to respond
const YEARS_BACK = 5; // publication lag varies by indicator

const INDICATOR_IDS: Record<string, IndicatorKey> = {
  'SP.POP.TOTL': 'population',
  'AG.SRF.TOTL.K2': 'area',
  'NY.GDP.MKTP.CD': 'gdp',
  'NY.GDP.PCAP.CD': 'gdpPerCapita',
  'SP.POP.GROW': 'populationGrowth',
};

interface WorldBankRow {
  indicator: { id: string };
  country: { id: string }; // alpha-2
  date: string;
  value: number | null;
}

/**
 * Fetches the latest non-null value of every indicator in a single request.
 * An indicator with no data is left undefined; a failed request throws, so
 * callers can tell "no data" from "unavailable".
 */
export async function fetchWorldBankIndicators(code: string): Promise<WorldBankIndicator> {
  const ids = Object.keys(INDICATOR_IDS);
  const year = new Date().getFullYear();
  const params = new URLSearchParams({
    source: '2', // World Development Indicators; required for multi-indicator queries
    date: `${year - YEARS_BACK}:${year}`,
    format: 'json',
    per_page: String(ids.length * (YEARS_BACK + 1)),
  });
  const res = await fetch(
    `${WORLD_BANK_BASE}/country/${code}/indicator/${ids.join(';')}?${params}`,
    { signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS) },
  );
  if (!res.ok) throw new Error(`World Bank API returned ${res.status}`);

  // Errors come back as HTTP 200 with a one-element [{ message }] body
  const body: unknown = await res.json();
  if (!Array.isArray(body) || body.length < 2) {
    throw new Error('World Bank API returned an error response');
  }
  const rows = (body[1] ?? []) as WorldBankRow[];

  const result: WorldBankIndicator = {};
  const newestFirst = [...rows].sort((a, b) => Number(b.date) - Number(a.date));
  for (const { indicator, country, date, value } of newestFirst) {
    const key = INDICATOR_IDS[indicator.id];
    if (!key || value === null) continue;
    result[key] ??= {
      value,
      year: date,
      sourceUrl: `https://data.worldbank.org/indicator/${indicator.id}?locations=${country.id}`,
    };
  }
  return result;
}

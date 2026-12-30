export interface HistoryEntry {
  period: string;
  title: string;
  description: string;
}

export interface EconomicsData {
  summary: string;
  keySectors: string[];
  tradePartners: string[];
  /** Alpha-3 codes, or bloc keys from data/blocs.ts */
  tradePartnerKeys: string[];
  challenges: string[];
}

export interface GeopoliticsData {
  governmentType: string;
  alliances: string[];
  rivals: string[];
  /** Alpha-3 codes, or bloc keys from data/blocs.ts */
  rivalKeys: string[];
  strategicInterests: string[];
  summary: string;
}

export type LanguageKey =
  | 'Afrikaans'
  | 'Arabic'
  | 'Cantonese'
  | 'English'
  | 'French'
  | 'German'
  | 'Hindi'
  | 'Indonesian'
  | 'Italian'
  | 'Japanese'
  | 'Korean'
  | 'Kurdish'
  | 'Mandarin'
  | 'Min'
  | 'Portuguese'
  | 'Russian'
  | 'Scottish Gaelic'
  | 'Spanish'
  | 'Turkish'
  | 'Welsh'
  | 'Wu'
  | 'Xhosa'
  | 'Zulu';

export type ReligionKey =
  | 'Buddhism'
  | 'Christianity'
  | 'Hinduism'
  | 'Islam'
  | 'Judaism'
  | 'Shinto'
  | 'Sikhism'
  | 'Taoism';

export interface CultureData {
  /** Display text; compare countries with the keys below instead */
  languages: string[];
  religions: string[];
  languageKeys: LanguageKey[];
  religionKeys: ReligionKey[];
  highlights: string[];
  summary: string;
}

export interface CountryStaticData {
  code: string;
  numericCode: string;
  name: string;
  capital: string;
  region: string;
  currency: { name: string; symbol: string };
  overview: string;
  history: HistoryEntry[];
  economics: EconomicsData;
  geopolitics: GeopoliticsData;
  culture: CultureData;
}

/** A sourced value: the year it describes and where it can be checked. */
export interface IndicatorValue {
  value: number;
  year: string;
  sourceUrl: string;
}

export type IndicatorKey = 'population' | 'area' | 'gdp' | 'gdpPerCapita' | 'populationGrowth';

export type WorldBankIndicator = Partial<Record<IndicatorKey, IndicatorValue>>;

export interface CountryData {
  static: CountryStaticData;
  indicators?: WorldBankIndicator;
}

export type TabId = 'overview' | 'history' | 'economics' | 'geopolitics' | 'culture';

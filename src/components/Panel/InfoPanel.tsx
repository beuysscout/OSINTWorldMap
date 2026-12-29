import { useState } from 'react';
import type { CountryStaticData, WorldBankIndicator, TabId } from '../../types';
import { flagUrl } from '../../utils/flags';

interface InfoPanelProps {
  country: CountryStaticData;
  indicators: WorldBankIndicator | null;
  loading: boolean;
  error: boolean;
  onClose: () => void;
}

const TABS: { id: TabId; label: string }[] = [
  { id: 'overview', label: 'Overview' },
  { id: 'history', label: 'History' },
  { id: 'economics', label: 'Economics' },
  { id: 'geopolitics', label: 'Geopolitics' },
  { id: 'culture', label: 'Culture' },
];

function formatNumber(n: number | undefined): string {
  if (n === undefined) return 'N/A';
  if (n >= 1e12) return `$${(n / 1e12).toFixed(2)}T`;
  if (n >= 1e9) return `$${(n / 1e9).toFixed(2)}B`;
  if (n >= 1e6) return `$${(n / 1e6).toFixed(1)}M`;
  return n.toLocaleString();
}

function formatPopulation(n: number | undefined): string {
  if (n === undefined) return 'N/A';
  if (n >= 1e9) return `${(n / 1e9).toFixed(2)} billion`;
  if (n >= 1e6) return `${(n / 1e6).toFixed(1)} million`;
  return n.toLocaleString();
}

export default function InfoPanel({
  country,
  indicators,
  loading,
  error,
  onClose,
}: InfoPanelProps) {
  const [activeTab, setActiveTab] = useState<TabId>('overview');

  return (
    <div className="info-panel">
      <div className="panel-header">
        <div className="panel-title-row">
          <img src={flagUrl(country.code)} alt={`${country.name} flag`} className="country-flag" />
          <div>
            <h2>{country.name}</h2>
            <span className="capital">
              {country.capital} &middot; {country.region}
            </span>
          </div>
        </div>
        <button
          className="btn btn-ghost btn-sm btn-circle text-base-content/50"
          onClick={onClose}
          aria-label="Close panel"
        >
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
          >
            <line x1="18" y1="6" x2="6" y2="18" />
            <line x1="6" y1="6" x2="18" y2="18" />
          </svg>
        </button>
      </div>

      <div
        role="tablist"
        className="tabs tabs-border w-full overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {TABS.map((tab) => (
          <button
            key={tab.id}
            role="tab"
            className={`tab text-xs font-medium whitespace-nowrap${activeTab === tab.id ? ' tab-active' : ''}`}
            onClick={() => setActiveTab(tab.id)}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className="panel-body">
        {activeTab === 'overview' && (
          <OverviewTab country={country} indicators={indicators} loading={loading} error={error} />
        )}
        {activeTab === 'history' && <HistoryTab country={country} />}
        {activeTab === 'economics' && (
          <EconomicsTab country={country} indicators={indicators} loading={loading} error={error} />
        )}
        {activeTab === 'geopolitics' && <GeopoliticsTab country={country} />}
        {activeTab === 'culture' && <CultureTab country={country} />}
      </div>
    </div>
  );
}

function LiveDataError() {
  return (
    <p role="status" className="live-data-error">
      Live data unavailable: the World Bank API could not be reached.
    </p>
  );
}

function OverviewTab({
  country,
  indicators,
  loading,
  error,
}: {
  country: CountryStaticData;
  indicators: WorldBankIndicator | null;
  loading: boolean;
  error: boolean;
}) {
  return (
    <div className="tab-overview">
      <p className="overview-text">{country.overview}</p>

      {loading && (
        <div className="flex items-center gap-2 py-1 text-sm" style={{ color: 'var(--accent)' }}>
          <span className="loading loading-spinner loading-xs" />
          Loading live data…
        </div>
      )}

      {error && <LiveDataError />}

      <div className="stats-grid">
        <div className="stat-card">
          <span className="stat-label">Population</span>
          <span className="stat-value">{formatPopulation(indicators?.population)}</span>
        </div>
        <div className="stat-card">
          <span className="stat-label">Area</span>
          <span className="stat-value">
            {indicators?.area ? `${indicators.area.toLocaleString()} km²` : 'N/A'}
          </span>
        </div>
        <div className="stat-card">
          <span className="stat-label">GDP</span>
          <span className="stat-value">{formatNumber(indicators?.gdp)}</span>
        </div>
        <div className="stat-card">
          <span className="stat-label">GDP per Capita</span>
          <span className="stat-value">{formatNumber(indicators?.gdpPerCapita)}</span>
        </div>
        <div className="stat-card">
          <span className="stat-label">Government</span>
          <span className="stat-value">{country.geopolitics.governmentType}</span>
        </div>
        <div className="stat-card">
          <span className="stat-label">Pop. Growth</span>
          <span className="stat-value">
            {indicators?.populationGrowth !== undefined
              ? `${indicators.populationGrowth.toFixed(2)}%`
              : 'N/A'}
          </span>
        </div>
      </div>

      <div className="currency-info">
        <strong>Currency: </strong>
        {country.currency.name} ({country.currency.symbol})
      </div>
    </div>
  );
}

function HistoryTab({ country }: { country: CountryStaticData }) {
  return (
    <div className="tab-history">
      <div className="hist-timeline">
        {country.history.map((entry, i) => (
          <div key={i} className="hist-entry">
            <div className="hist-marker" />
            <div className="hist-content">
              <span className="hist-period">{entry.period}</span>
              <h4>{entry.title}</h4>
              <p>{entry.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function EconomicsTab({
  country,
  indicators,
  loading,
  error,
}: {
  country: CountryStaticData;
  indicators: WorldBankIndicator | null;
  loading: boolean;
  error: boolean;
}) {
  return (
    <div className="tab-economics">
      <p>{country.economics.summary}</p>

      {loading && (
        <div className="flex items-center gap-2 py-1 text-sm" style={{ color: 'var(--accent)' }}>
          <span className="loading loading-spinner loading-xs" />
          Loading indicators…
        </div>
      )}

      {error && <LiveDataError />}

      {indicators && (
        <div className="stats-grid" style={{ marginBottom: '1rem' }}>
          <div className="stat-card">
            <span className="stat-label">GDP</span>
            <span className="stat-value">{formatNumber(indicators.gdp)}</span>
          </div>
          <div className="stat-card">
            <span className="stat-label">GDP/Capita</span>
            <span className="stat-value">{formatNumber(indicators.gdpPerCapita)}</span>
          </div>
        </div>
      )}

      <div className="info-section">
        <h4>Key Sectors</h4>
        <div className="tag-list">
          {country.economics.keySectors.map((s) => (
            <span key={s} className="badge badge-outline badge-primary badge-sm">
              {s}
            </span>
          ))}
        </div>
      </div>

      <div className="info-section">
        <h4>Major Trade Partners</h4>
        <div className="tag-list">
          {country.economics.tradePartners.map((p) => (
            <span key={p} className="badge badge-outline badge-success badge-sm">
              {p}
            </span>
          ))}
        </div>
      </div>

      <div className="info-section">
        <h4>Challenges</h4>
        <ul>
          {country.economics.challenges.map((c) => (
            <li key={c}>{c}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}

function GeopoliticsTab({ country }: { country: CountryStaticData }) {
  return (
    <div className="tab-geopolitics">
      <p>{country.geopolitics.summary}</p>

      <div className="info-section">
        <h4>Government Type</h4>
        <p className="highlight-text">{country.geopolitics.governmentType}</p>
      </div>

      <div className="info-section">
        <h4>Alliances &amp; Organizations</h4>
        <div className="tag-list">
          {country.geopolitics.alliances.map((a) => (
            <span key={a} className="badge badge-outline badge-info badge-sm">
              {a}
            </span>
          ))}
        </div>
      </div>

      {country.geopolitics.rivals.length > 0 && (
        <div className="info-section">
          <h4>Tensions &amp; Rivals</h4>
          <div className="tag-list">
            {country.geopolitics.rivals.map((r) => (
              <span key={r} className="badge badge-outline badge-error badge-sm">
                {r}
              </span>
            ))}
          </div>
        </div>
      )}

      <div className="info-section">
        <h4>Strategic Interests</h4>
        <ul>
          {country.geopolitics.strategicInterests.map((s) => (
            <li key={s}>{s}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}

function CultureTab({ country }: { country: CountryStaticData }) {
  return (
    <div className="tab-culture">
      <p>{country.culture.summary}</p>

      <div className="info-section">
        <h4>Languages</h4>
        <div className="tag-list">
          {country.culture.languages.map((l) => (
            <span key={l} className="badge badge-outline badge-primary badge-sm">
              {l}
            </span>
          ))}
        </div>
      </div>

      <div className="info-section">
        <h4>Religions</h4>
        <div className="tag-list">
          {country.culture.religions.map((r) => (
            <span key={r} className="badge badge-outline badge-primary badge-sm">
              {r}
            </span>
          ))}
        </div>
      </div>

      <div className="info-section">
        <h4>Cultural Highlights</h4>
        <ul>
          {country.culture.highlights.map((h) => (
            <li key={h}>{h}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}

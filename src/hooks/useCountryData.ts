import { useState, useEffect } from 'react';
import type { WorldBankIndicator } from '../types';
import { fetchWorldBankIndicators } from '../utils/api';

// Successful responses only, so a failed country is retried when reselected
const indicatorCache = new Map<string, WorldBankIndicator>();

export function useLiveData(countryCode: string | null) {
  const [indicators, setIndicators] = useState<WorldBankIndicator | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);

  useEffect(() => {
    const cached = countryCode ? indicatorCache.get(countryCode) : undefined;
    setIndicators(cached ?? null);
    setError(false);
    setLoading(!!countryCode && !cached);
    if (!countryCode || cached) return;

    let cancelled = false;
    fetchWorldBankIndicators(countryCode)
      .then((data) => {
        indicatorCache.set(countryCode, data);
        if (!cancelled) setIndicators(data);
      })
      .catch((err: unknown) => {
        console.warn(`Live data failed for ${countryCode}`, err);
        if (!cancelled) setError(true);
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [countryCode]);

  return { indicators, loading, error };
}

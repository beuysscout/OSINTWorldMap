import { existsSync } from 'node:fs';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { countriesData } from '../data/countries';
import { fetchWorldBankIndicators } from './api';

const row = (id: string, date: string, value: number | null) => ({
  indicator: { id },
  country: { id: 'AU' },
  date,
  value,
});

function mockResponse(body: unknown, status = 200) {
  const fetchMock = vi.fn().mockResolvedValue(new Response(JSON.stringify(body), { status }));
  vi.stubGlobal('fetch', fetchMock);
  return fetchMock;
}

afterEach(() => vi.unstubAllGlobals());

describe('fetchWorldBankIndicators', () => {
  it('takes the newest non-null value per indicator from one request', async () => {
    const fetchMock = mockResponse([
      {},
      [
        row('AG.SRF.TOTL.K2', '2023', 100),
        row('AG.SRF.TOTL.K2', '2025', null),
        row('AG.SRF.TOTL.K2', '2024', 200),
        row('SP.POP.GROW', '2025', 0),
        row('SP.POP.GROW', '2024', 1.5),
      ],
    ]);
    expect(await fetchWorldBankIndicators('AUS')).toEqual({
      area: {
        value: 200,
        year: '2024',
        sourceUrl: 'https://data.worldbank.org/indicator/AG.SRF.TOTL.K2?locations=AU',
      },
      populationGrowth: {
        value: 0,
        year: '2025',
        sourceUrl: 'https://data.worldbank.org/indicator/SP.POP.GROW?locations=AU',
      },
    });
    expect(fetchMock).toHaveBeenCalledTimes(1);
  });

  it('returns no values when the API has no data', async () => {
    mockResponse([{ total: 0 }, null]);
    expect(await fetchWorldBankIndicators('AUS')).toEqual({});
  });

  it('throws on HTTP errors and on error bodies sent with HTTP 200', async () => {
    mockResponse({}, 503);
    await expect(fetchWorldBankIndicators('AUS')).rejects.toThrow('503');
    mockResponse([{ message: [{ id: '120' }] }]);
    await expect(fetchWorldBankIndicators('AUS')).rejects.toThrow('error response');
  });
});

it.each(Object.keys(countriesData))('bundles a flag for %s', (code) => {
  expect(existsSync(`public/flags/${code}.svg`)).toBe(true);
});

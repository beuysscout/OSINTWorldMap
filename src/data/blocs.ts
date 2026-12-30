import { NATO_MEMBERS } from './powerAlliances';

/** Blocs that countries.ts names as a rival or trade partner, with alpha-3 members. */
export const BLOCS: Record<string, { name: string; members: string[] }> = {
  EU: {
    name: 'the European Union',
    // prettier-ignore
    members: [
      'AUT', 'BEL', 'BGR', 'HRV', 'CYP', 'CZE', 'DNK', 'EST', 'FIN', 'FRA', 'DEU', 'GRC', 'HUN', 'IRL',
      'ITA', 'LVA', 'LTU', 'LUX', 'MLT', 'NLD', 'POL', 'PRT', 'ROU', 'SVK', 'SVN', 'ESP', 'SWE',
    ],
  },
  NATO: { name: 'NATO', members: NATO_MEMBERS },
  ASEAN: {
    name: 'ASEAN',
    // prettier-ignore
    members: ['BRN', 'KHM', 'IDN', 'LAO', 'MYS', 'MMR', 'PHL', 'SGP', 'THA', 'TLS', 'VNM'],
  },
};

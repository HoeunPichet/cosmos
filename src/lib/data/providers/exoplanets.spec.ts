import { describe, expect, it } from 'vitest';
import { filterExoplanets } from './exoplanets';
import type { Exoplanet } from '#lib/types/models.js';

const sample: Exoplanet[] = [
	{
		name: 'Kepler-22 b',
		host: 'Kepler-22',
		discoveryYear: 2011,
		method: 'Transit',
		radiusEarth: 2.4,
		massEarth: null,
		orbitalPeriodDays: 290,
		semiMajorAxisAu: 0.85,
		distancePc: 190,
		stellarTempK: 5518,
		spectralType: 'G5',
		planetCount: 1
	},
	{
		name: 'TRAPPIST-1 e',
		host: 'TRAPPIST-1',
		discoveryYear: 2017,
		method: 'Transit',
		radiusEarth: 0.92,
		massEarth: 0.69,
		orbitalPeriodDays: 6.1,
		semiMajorAxisAu: 0.029,
		distancePc: 12,
		stellarTempK: 2566,
		spectralType: 'M8',
		planetCount: 7
	}
];

describe('filterExoplanets', () => {
	it('filters by query, method, and year', () => {
		expect(filterExoplanets(sample, 'trappist', '', '')).toHaveLength(1);
		expect(filterExoplanets(sample, '', 'Transit', '2011')[0]?.name).toBe('Kepler-22 b');
	});
});

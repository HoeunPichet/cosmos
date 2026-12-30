import { describe, expect, it } from 'vitest';
import { filterRadar, type RadarItem } from './radar';

const items: RadarItem[] = [
	{
		id: '1',
		kind: 'solar',
		title: 'Planetary Kp 3.33',
		summary: 'GOES X-ray class B',
		date: '2026-12-30',
		source: 'NOAA Space Weather Prediction Center',
		href: 'https://www.swpc.noaa.gov/',
		origin: 'live',
		fetchedAt: '2026-12-30T12:00:00.000Z'
	},
	{
		id: '2',
		kind: 'announcement',
		title: 'NASA Webb image',
		summary: 'NASA public news item',
		date: '2026-12-29',
		source: 'NASA news feed',
		href: 'https://www.nasa.gov/example',
		origin: 'cache',
		fetchedAt: '2026-12-30T12:00:00.000Z'
	}
];

describe('filterRadar', () => {
	it('filters by kind and search text without inventing rows', () => {
		expect(filterRadar(items, 'kp', 'all')).toHaveLength(1);
		expect(filterRadar(items, '', 'announcement')[0]?.title).toBe('NASA Webb image');
		expect(filterRadar(items, 'missing', 'all')).toHaveLength(0);
	});
});

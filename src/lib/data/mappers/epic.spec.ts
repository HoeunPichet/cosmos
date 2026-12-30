import { describe, expect, it } from 'vitest';
import { mapEpicImage } from './epic';

describe('mapEpicImage', () => {
	it('builds archive URLs from the observation date', () => {
		const image = mapEpicImage({
			identifier: '20261227010436',
			caption: 'Earth',
			image: 'epic_1b_20261227010436',
			date: '2026-12-27 00:59:48',
			centroid_coordinates: { lat: -29.2, lon: 171.3 }
		});
		expect(image.imageUrl).toContain('/archive/natural/2026/12/27/jpg/');
		expect(image.thumbUrl).toContain('/thumbs/');
		expect(image.lat).toBe(-29.2);
	});
});

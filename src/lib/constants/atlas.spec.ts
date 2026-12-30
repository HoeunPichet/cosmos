import { describe, expect, it } from 'vitest';
import { ATLAS_OBJECTS, searchAtlas } from './atlas';

describe('searchAtlas', () => {
	it('finds moons and journey regions', () => {
		expect(searchAtlas('titan').some((item) => item.slug === 'titan')).toBe(true);
		expect(searchAtlas('milky').some((item) => item.slug === 'region-milky-way')).toBe(true);
	});

	it('keeps atlas slugs unique across planets, moons, and regions', () => {
		const slugs = ATLAS_OBJECTS.map((item) => item.slug);
		expect(new Set(slugs).size).toBe(slugs.length);
	});
});

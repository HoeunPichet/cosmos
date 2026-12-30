import { describe, expect, it } from 'vitest';
import { searchLocal } from './search';

describe('searchLocal', () => {
	it('returns a short default list when the query is empty', () => {
		expect(searchLocal('').length).toBeGreaterThan(0);
		expect(searchLocal('').length).toBeLessThanOrEqual(8);
	});

	it('finds planets and routes by name', () => {
		expect(searchLocal('mars')[0]?.title).toBe('Mars');
		expect(searchLocal('mars').some((hit) => hit.title === 'Mars')).toBe(true);
		expect(searchLocal('gallery').some((hit) => hit.href === '/gallery')).toBe(true);
		expect(searchLocal('light-time').some((hit) => hit.href === '/light-time')).toBe(true);
		expect(searchLocal('zzzz-no-match')).toHaveLength(0);
	});
});

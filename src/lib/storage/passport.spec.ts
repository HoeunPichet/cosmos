import { describe, expect, it } from 'vitest';
import { loadPassportStats } from './passport';

describe('passport stats', () => {
	it('returns empty local stats when IndexedDB is unavailable', async () => {
		const stats = await loadPassportStats();
		expect(stats.explored).toBe(0);
		expect(stats.favorites).toBe(0);
		expect(stats.recent).toEqual([]);
		expect(stats.achievementTotal).toBeGreaterThan(0);
	});
});

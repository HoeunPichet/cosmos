import { afterEach, describe, expect, it, vi } from 'vitest';
import { getTodayApod } from './apod';

describe('getTodayApod', () => {
	afterEach(() => {
		vi.unstubAllGlobals();
	});

	it('maps a successful NASA Science response', async () => {
		vi.stubGlobal(
			'fetch',
			vi.fn(() => ({
				ok: true,
				status: 200,
				json: () => [
					{
						date: '2026-12-30',
						title: 'Test sky',
						explanation: 'A real mapped explanation',
						media_type: 'image',
						hdurl: 'https://example.com/a.jpg',
						permalink: 'https://science.nasa.gov/a'
					}
				]
			}))
		);
		const result = await getTodayApod();
		expect(result.ok).toBe(true);
		if (result.ok) expect(result.data.title).toBe('Test sky');
	});

	it('falls back when the network fails', async () => {
		vi.stubGlobal(
			'fetch',
			vi.fn(() => {
				throw new TypeError('Failed to fetch');
			})
		);
		const result = await getTodayApod();
		expect(result.ok).toBe(false);
		if (!result.ok) expect(result.fallback?.title).toContain('Sample sky');
	});
});

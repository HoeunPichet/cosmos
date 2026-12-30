import { afterEach, describe, expect, it, vi } from 'vitest';
import { getSolarActivity } from './swpc';

describe('getSolarActivity', () => {
	afterEach(() => {
		vi.unstubAllGlobals();
	});

	it('maps the latest NOAA Kp and GOES X-ray rows', async () => {
		vi.stubGlobal(
			'fetch',
			vi.fn((url: string) => ({
				ok: true,
				status: 200,
				json: () =>
					url.includes('xrays')
						? [{ time_tag: '2026-12-30T11:28:00Z', flux: 3.7e-7, energy: '0.1-0.8nm' }]
						: [{ time_tag: '2026-12-30T06:00:00', Kp: 3.33 }]
			}))
		);
		const result = await getSolarActivity();
		expect(result.ok).toBe(true);
		if (result.ok) {
			expect(result.data.kp).toBe(3.33);
			expect(result.data.xrayClass).toBe('B');
			expect(result.origin).toBe('live');
		}
	});

	it('returns a typed failure when NOAA is unavailable', async () => {
		vi.stubGlobal(
			'fetch',
			vi.fn(() => ({
				ok: false,
				status: 503,
				json: () => ({})
			}))
		);
		const result = await getSolarActivity();
		expect(result.ok).toBe(false);
	});
});

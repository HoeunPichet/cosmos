import { describe, expect, it } from 'vitest';
import { UNIVERSE_SCALES, formatMeters, log10Meters } from './universe-scale';

describe('universe scale', () => {
	it('orders scales from human size to the observable universe', () => {
		const meters = UNIVERSE_SCALES.map((scale) => scale.meters);
		expect(meters).toEqual([...meters].sort((a, b) => a - b));
		expect(UNIVERSE_SCALES[0]?.id).toBe('human');
		expect(UNIVERSE_SCALES.at(-1)?.id).toBe('observable');
	});

	it('formats astronomical distances with readable units', () => {
		expect(formatMeters(1.7)).toContain('m');
		expect(formatMeters(9.4607304725808e15)).toContain('ly');
		expect(log10Meters(1000)).toBeCloseTo(3, 6);
	});
});

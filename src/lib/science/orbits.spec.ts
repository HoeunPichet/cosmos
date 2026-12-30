import { describe, expect, it } from 'vitest';
import { daysSinceJ2000, positionForOrbit, MEAN_ORBITS, positionsForDate } from './orbits';

describe('orbital approximations', () => {
	it('places Earth near 1 AU on a mid-year date', () => {
		const earth = MEAN_ORBITS.find((orbit) => orbit.slug === 'earth')!;
		const position = positionForOrbit(earth, new Date('2026-06-15T12:00:00Z'));
		expect(position.distanceAu).toBeGreaterThan(0.98);
		expect(position.distanceAu).toBeLessThan(1.02);
	});

	it('returns eight planetary positions', () => {
		expect(positionsForDate(new Date('2026-12-30T12:00:00Z'))).toHaveLength(8);
	});

	it('measures days from the J2000 epoch', () => {
		expect(daysSinceJ2000(new Date('2000-01-01T12:00:00Z'))).toBe(0);
	});
});

import { describe, expect, it } from 'vitest';
import { calculatedEvents, observeAt } from './observer';

describe('observer', () => {
	it('computes Earth-relative distances and light times for the planets', () => {
		const rows = observeAt(new Date('2026-12-30T12:00:00Z'));
		expect(rows).toHaveLength(7);
		const mars = rows.find((row) => row.slug === 'mars');
		expect(mars?.distanceFromEarthAu).toBeGreaterThan(0.3);
		expect(mars?.lightTimeSeconds).toBeGreaterThan(180);
		expect(mars?.raHours).toBeGreaterThanOrEqual(0);
		expect(mars?.raHours).toBeLessThan(24);
		expect(Math.abs(mars?.decDeg ?? 90)).toBeLessThan(30);
	});

	it('labels calculated conjunctions and oppositions without inventing events', () => {
		const events = calculatedEvents(new Date('2026-12-30T12:00:00Z'));
		expect(events.every((event) => event.detail.includes('Keplerian'))).toBe(true);
	});
});

import { describe, expect, it } from 'vitest';
import {
	cosmologicalLookbackGyr,
	formatEmissionEpoch,
	formatLightTravel,
	lightTravelSeconds,
	nearbyLookbackYears,
	SPEED_OF_LIGHT_KM_S,
	usesCosmologicalLookback
} from './light-time';

describe('light-time', () => {
	it('computes sunlight travel time of about 8.3 minutes', () => {
		const seconds = lightTravelSeconds(149_597_870.7);
		expect(seconds).toBeGreaterThan(490);
		expect(seconds).toBeLessThan(510);
		expect(seconds).toBeCloseTo(149_597_870.7 / SPEED_OF_LIGHT_KM_S, 6);
	});

	it('treats a light-year as about one year of look-back for nearby sources', () => {
		expect(nearbyLookbackYears(9_460_730_472_580.8)).toBeCloseTo(1, 2);
	});

	it('computes a cosmological look-back near 13 billion years for the CMB', () => {
		const lookback = cosmologicalLookbackGyr(1089.8);
		expect(lookback).toBeGreaterThan(13);
		expect(lookback).toBeLessThan(14);
	});

	it('flags cosmological sources where distance over c is not enough', () => {
		expect(usesCosmologicalLookback(1e12, 0)).toBe(false);
		expect(usesCosmologicalLookback(1e12, 0.5)).toBe(true);
		expect(formatLightTravel(499)).toContain('minutes');
	});

	it('formats cosmological emission epochs without overflowing Date', () => {
		const lookback = cosmologicalLookbackGyr(1089.8) * 1e9 * 31_557_600;
		expect(formatEmissionEpoch(new Date('2026-12-30T12:00:00Z'), lookback)).toContain(
			'billion years before observation'
		);
	});
});

import { describe, expect, it } from 'vitest';
import {
	circularVelocityMs,
	classifyOrbit,
	escapeVelocityMs,
	schwarzschildRadiusM,
	solarMassesToKg
} from './playground';

describe('playground physics', () => {
	it('recovers Earth circular and escape speeds near published values', () => {
		const mass = 5.972e24;
		const radius = 6.371e6;
		expect(circularVelocityMs(mass, radius) / 1000).toBeCloseTo(7.9, 1);
		expect(escapeVelocityMs(mass, radius) / 1000).toBeCloseTo(11.2, 1);
	});

	it('classifies bound, escape, and impact trajectories', () => {
		expect(classifyOrbit(7800, 7900, 11200)).toBe('bound');
		expect(classifyOrbit(12000, 7900, 11200)).toBe('escape');
		expect(classifyOrbit(2000, 7900, 11200)).toBe('impact');
	});

	it('computes a solar Schwarzschild radius of about 3 km', () => {
		expect(schwarzschildRadiusM(solarMassesToKg(1)) / 1000).toBeCloseTo(2.95, 1);
	});
});

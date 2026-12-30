import { describe, expect, it } from 'vitest';
import { formatKm, formatMass, missingLabel } from './format';

describe('format helpers', () => {
	it('formats planetary masses in readable scientific notation', () => {
		expect(formatMass(5.972e24)).toBe('5.972 × 10^24 kg');
		expect(formatMass(null)).toBe('Unavailable');
	});

	it('formats large distances and missing labels', () => {
		expect(formatKm(7_940_000)).toBe('7.94 million km');
		expect(missingLabel(null)).toBe('Not reported');
	});
});

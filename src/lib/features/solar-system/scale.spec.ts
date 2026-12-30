import { describe, expect, it } from 'vitest';
import { getBody } from '#lib/constants/planets.js';
import { bodyRadius, orbitRadius } from './scale';

describe('solar system scale', () => {
	it('places outer planets farther out in both modes', () => {
		const earth = getBody('earth')!;
		const neptune = getBody('neptune')!;
		expect(orbitRadius(neptune, 'cinematic')).toBeGreaterThan(orbitRadius(earth, 'cinematic'));
		expect(orbitRadius(neptune, 'scientific')).toBeGreaterThan(orbitRadius(earth, 'scientific'));
		expect(bodyRadius(getBody('jupiter')!, 'cinematic')).toBeGreaterThan(
			bodyRadius(earth, 'cinematic')
		);
	});
});

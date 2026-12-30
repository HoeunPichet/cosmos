import type { PlanetFacts, ScaleMode } from '#lib/types/models.js';

export function orbitRadius(body: PlanetFacts, mode: ScaleMode): number {
	if (body.kind === 'star') return 0;
	if (mode === 'scientific') {
		return 4 + Math.log10(body.distanceAu + 1) * 10;
	}
	return 3.2 + body.distanceAu * 1.55;
}

export function bodyRadius(body: PlanetFacts, mode: ScaleMode): number {
	if (body.kind === 'star') return mode === 'scientific' ? 1.8 : 1.35;
	if (mode === 'scientific') {
		return Math.max(0.18, Math.log10(body.radiusKm) * 0.22);
	}
	return Math.max(0.28, Math.log10(body.radiusKm) * 0.28);
}

export function orbitSpeed(body: PlanetFacts): number {
	if (!body.orbitalPeriodDays) return 0;
	return 8 / Math.sqrt(body.orbitalPeriodDays);
}

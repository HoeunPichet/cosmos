const G = 6.6743e-11;
const C = 299_792_458;
const SOLAR_MASS_KG = 1.98847e30;

export function circularVelocityMs(massKg: number, radiusM: number): number {
	return Math.sqrt((G * massKg) / radiusM);
}

export function escapeVelocityMs(massKg: number, radiusM: number): number {
	return Math.sqrt((2 * G * massKg) / radiusM);
}

export function visVivaMs(massKg: number, radiusM: number, semiMajorM: number): number {
	return Math.sqrt(G * massKg * (2 / radiusM - 1 / semiMajorM));
}

export type OrbitRegime = 'impact' | 'bound' | 'escape';

export function classifyOrbit(speedMs: number, circularMs: number, escapeMs: number): OrbitRegime {
	if (speedMs < circularMs * 0.55) return 'impact';
	if (speedMs >= escapeMs) return 'escape';
	return 'bound';
}

export function schwarzschildRadiusM(massKg: number): number {
	return (2 * G * massKg) / C ** 2;
}

export function solarMassesToKg(solarMasses: number): number {
	return solarMasses * SOLAR_MASS_KG;
}

export function einsteinDeflectionArcsec(massKg: number, impactParameterM: number): number {
	const radians = (4 * G * massKg) / (C ** 2 * impactParameterM);
	return (radians * 180 * 3600) / Math.PI;
}

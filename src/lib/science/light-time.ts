export const SPEED_OF_LIGHT_KM_S = 299_792.458;
export const JULIAN_YEAR_SECONDS = 31_557_600;
export const LIGHT_YEAR_KM = SPEED_OF_LIGHT_KM_S * JULIAN_YEAR_SECONDS;
export const AU_KM = 149_597_870.7;
export const PARSEC_KM = LIGHT_YEAR_KM * 3.261563777;

/** Planck 2018 flat ΛCDM values used only for educational look-back times. */
export const COSMOLOGY = {
	h0KmSMpc: 67.4,
	omegaM: 0.315,
	omegaLambda: 0.685,
	hubbleTimeGyr: 14.51
} as const;

export function lightTravelSeconds(distanceKm: number): number {
	return distanceKm / SPEED_OF_LIGHT_KM_S;
}

export function lightYearsToKm(lightYears: number): number {
	return lightYears * LIGHT_YEAR_KM;
}

export function kmToLightYears(distanceKm: number): number {
	return distanceKm / LIGHT_YEAR_KM;
}

export function nearbyLookbackYears(distanceKm: number): number {
	return lightTravelSeconds(distanceKm) / JULIAN_YEAR_SECONDS;
}

function expansionFactor(redshift: number): number {
	const onePlusZ = 1 + redshift;
	return Math.sqrt(COSMOLOGY.omegaM * onePlusZ ** 3 + COSMOLOGY.omegaLambda);
}

/**
 * Look-back time in gigayears for a source at redshift z.
 * Integrates in u = ln(1+z) so the rapidly changing low-redshift integrand is resolved.
 */
export function cosmologicalLookbackGyr(redshift: number, steps = 1024): number {
	if (redshift <= 0) return 0;
	const uMax = Math.log(1 + redshift);
	const du = uMax / steps;
	let integral = 0;
	for (let i = 0; i < steps; i += 1) {
		const u0 = i * du;
		const u1 = (i + 1) * du;
		const z0 = Math.exp(u0) - 1;
		const z1 = Math.exp(u1) - 1;
		const f0 = 1 / expansionFactor(z0);
		const f1 = 1 / expansionFactor(z1);
		integral += ((f0 + f1) / 2) * du;
	}
	return integral * COSMOLOGY.hubbleTimeGyr;
}

export function emissionDate(observedAt: Date, lookbackSeconds: number): Date {
	return new Date(observedAt.getTime() - lookbackSeconds * 1000);
}

export function formatEmissionEpoch(observedAt: Date, lookbackSeconds: number): string {
	const emitted = emissionDate(observedAt, lookbackSeconds);
	if (Number.isNaN(emitted.getTime())) {
		return `${formatLightTravel(lookbackSeconds)} before observation`;
	}
	return emitted.toISOString();
}

export function formatLightTravel(seconds: number): string {
	const abs = Math.abs(seconds);
	if (abs < 90) return `${seconds.toFixed(2)} seconds`;
	if (abs < 90 * 60) return `${(seconds / 60).toFixed(2)} minutes`;
	if (abs < 48 * 3600) return `${(seconds / 3600).toFixed(2)} hours`;
	if (abs < 730 * 86_400) return `${(seconds / 86_400).toFixed(2)} days`;
	const years = seconds / JULIAN_YEAR_SECONDS;
	if (Math.abs(years) < 1000) return `${years.toFixed(2)} years`;
	if (Math.abs(years) < 1_000_000) return `${(years / 1000).toFixed(2)} thousand years`;
	if (Math.abs(years) < 1_000_000_000) return `${(years / 1_000_000).toFixed(2)} million years`;
	return `${(years / 1_000_000_000).toFixed(2)} billion years`;
}

export function usesCosmologicalLookback(distanceKm: number, redshift?: number | null): boolean {
	if (redshift != null && redshift >= 0.01) return true;
	return kmToLightYears(distanceKm) >= 100_000_000;
}

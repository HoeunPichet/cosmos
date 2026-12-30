import type { HelioPosition } from '#lib/types/models.js';

export interface MeanOrbit {
	slug: string;
	name: string;
	semiMajorAu: number;
	eccentricity: number;
	periodDays: number;
	meanLongitudeJ2000Deg: number;
}

/** Approximate mean elements for education. Not a JPL Horizons ephemeris. */
export const MEAN_ORBITS: MeanOrbit[] = [
	{
		slug: 'mercury',
		name: 'Mercury',
		semiMajorAu: 0.387,
		eccentricity: 0.2056,
		periodDays: 87.969,
		meanLongitudeJ2000Deg: 252.25
	},
	{
		slug: 'venus',
		name: 'Venus',
		semiMajorAu: 0.723,
		eccentricity: 0.0068,
		periodDays: 224.701,
		meanLongitudeJ2000Deg: 181.98
	},
	{
		slug: 'earth',
		name: 'Earth',
		semiMajorAu: 1,
		eccentricity: 0.0167,
		periodDays: 365.256,
		meanLongitudeJ2000Deg: 100.46
	},
	{
		slug: 'mars',
		name: 'Mars',
		semiMajorAu: 1.524,
		eccentricity: 0.0934,
		periodDays: 686.98,
		meanLongitudeJ2000Deg: 355.45
	},
	{
		slug: 'jupiter',
		name: 'Jupiter',
		semiMajorAu: 5.203,
		eccentricity: 0.0489,
		periodDays: 4332.59,
		meanLongitudeJ2000Deg: 34.4
	},
	{
		slug: 'saturn',
		name: 'Saturn',
		semiMajorAu: 9.537,
		eccentricity: 0.0565,
		periodDays: 10759.22,
		meanLongitudeJ2000Deg: 49.94
	},
	{
		slug: 'uranus',
		name: 'Uranus',
		semiMajorAu: 19.191,
		eccentricity: 0.0457,
		periodDays: 30688.5,
		meanLongitudeJ2000Deg: 313.23
	},
	{
		slug: 'neptune',
		name: 'Neptune',
		semiMajorAu: 30.07,
		eccentricity: 0.0113,
		periodDays: 60182,
		meanLongitudeJ2000Deg: 304.88
	}
];

const J2000_MS = Date.UTC(2000, 0, 1, 12, 0, 0);

export function daysSinceJ2000(date: Date): number {
	return (date.getTime() - J2000_MS) / 86_400_000;
}

export function solveKepler(meanAnomaly: number, eccentricity: number): number {
	let eccentricAnomaly = meanAnomaly;
	for (let i = 0; i < 8; i += 1) {
		eccentricAnomaly =
			eccentricAnomaly -
			(eccentricAnomaly - eccentricity * Math.sin(eccentricAnomaly) - meanAnomaly) /
				(1 - eccentricity * Math.cos(eccentricAnomaly));
	}
	return eccentricAnomaly;
}

export function positionForOrbit(orbit: MeanOrbit, date: Date): HelioPosition {
	const days = daysSinceJ2000(date);
	const meanLongitude =
		(((orbit.meanLongitudeJ2000Deg + (360 * days) / orbit.periodDays) % 360) + 360) % 360;
	const meanAnomaly = (meanLongitude * Math.PI) / 180;
	const eccentricAnomaly = solveKepler(meanAnomaly, orbit.eccentricity);
	const trueAnomaly = Math.atan2(
		Math.sqrt(1 - orbit.eccentricity ** 2) * Math.sin(eccentricAnomaly),
		Math.cos(eccentricAnomaly) - orbit.eccentricity
	);
	const distanceAu = orbit.semiMajorAu * (1 - orbit.eccentricity * Math.cos(eccentricAnomaly));
	return {
		slug: orbit.slug,
		name: orbit.name,
		xAu: distanceAu * Math.cos(trueAnomaly),
		yAu: 0,
		zAu: distanceAu * Math.sin(trueAnomaly),
		distanceAu,
		trueAnomalyDeg: ((trueAnomaly * 180) / Math.PI + 360) % 360
	};
}

export function positionsForDate(date: Date): HelioPosition[] {
	return MEAN_ORBITS.map((orbit) => positionForOrbit(orbit, date));
}

export function parseIsoDate(value: string | null | undefined): Date | null {
	if (!value || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return null;
	const date = new Date(`${value}T12:00:00Z`);
	return Number.isNaN(date.getTime()) ? null : date;
}

export function clampMissionDate(date: Date): Date {
	const min = Date.UTC(1800, 0, 1);
	const max = Date.UTC(2100, 11, 31);
	return new Date(Math.min(max, Math.max(min, date.getTime())));
}

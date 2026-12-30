import { AU_KM, lightTravelSeconds } from '#lib/science/light-time.js';
import { MEAN_ORBITS, positionForOrbit, type MeanOrbit } from '#lib/science/orbits.js';
import type { HelioPosition } from '#lib/types/models.js';

const OBLIQUITY_RAD = (23.43928 * Math.PI) / 180;

export interface ObserverBody {
	slug: string;
	name: string;
	heliocentric: HelioPosition;
	distanceFromEarthAu: number;
	lightTimeSeconds: number;
	raHours: number;
	decDeg: number;
}

function earthOrbit(): MeanOrbit {
	return MEAN_ORBITS.find((orbit) => orbit.slug === 'earth')!;
}

export function observeAt(date: Date): ObserverBody[] {
	const earth = positionForOrbit(earthOrbit(), date);
	return MEAN_ORBITS.filter((orbit) => orbit.slug !== 'earth').map((orbit) => {
		const body = positionForOrbit(orbit, date);
		// Orbit positions use x-z as the ecliptic plane and y as the scene vertical.
		const eclipticX = body.xAu - earth.xAu;
		const eclipticY = body.zAu - earth.zAu;
		const eclipticZ = body.yAu - earth.yAu;
		const distanceFromEarthAu = Math.hypot(eclipticX, eclipticY, eclipticZ);
		const equatorialY = eclipticY * Math.cos(OBLIQUITY_RAD) - eclipticZ * Math.sin(OBLIQUITY_RAD);
		const equatorialZ = eclipticY * Math.sin(OBLIQUITY_RAD) + eclipticZ * Math.cos(OBLIQUITY_RAD);
		const ra = Math.atan2(equatorialY, eclipticX);
		const dec = Math.asin(equatorialZ / Math.max(distanceFromEarthAu, 1e-9));
		return {
			slug: orbit.slug,
			name: orbit.name,
			heliocentric: body,
			distanceFromEarthAu,
			lightTimeSeconds: lightTravelSeconds(distanceFromEarthAu * AU_KM),
			raHours: ((ra * 12) / Math.PI + 24) % 24,
			decDeg: (dec * 180) / Math.PI
		};
	});
}

export function formatRa(hours: number): string {
	const h = Math.floor(hours);
	const m = Math.floor((hours - h) * 60);
	return `${h}h ${m}m`;
}

export function formatDec(degrees: number): string {
	const sign = degrees < 0 ? '-' : '+';
	const abs = Math.abs(degrees);
	const d = Math.floor(abs);
	const m = Math.round((abs - d) * 60);
	return `${sign}${d}° ${m}′`;
}

export interface ObserverEvent {
	title: string;
	detail: string;
}

export function calculatedEvents(date: Date): ObserverEvent[] {
	const earth = positionForOrbit(earthOrbit(), date);
	const sunFromEarth = { x: -earth.xAu, y: -earth.yAu, z: -earth.zAu };
	const sunNorm = Math.hypot(sunFromEarth.x, sunFromEarth.y, sunFromEarth.z);
	const events: ObserverEvent[] = [];
	for (const body of observeAt(date)) {
		const planet = body.heliocentric;
		const fromEarth = {
			x: planet.xAu - earth.xAu,
			y: planet.zAu - earth.zAu,
			z: planet.yAu - earth.yAu
		};
		const planetNorm = Math.hypot(fromEarth.x, fromEarth.y, fromEarth.z);
		const cosine =
			(sunFromEarth.x * fromEarth.x + sunFromEarth.y * fromEarth.y + sunFromEarth.z * fromEarth.z) /
			Math.max(sunNorm * planetNorm, 1e-9);
		const elongation = (Math.acos(Math.min(1, Math.max(-1, cosine))) * 180) / Math.PI;
		if (elongation >= 168) {
			events.push({
				title: `${body.name} near opposition`,
				detail: `Calculated elongation ${elongation.toFixed(1)}° from the Keplerian model.`
			});
		} else if (elongation <= 12) {
			events.push({
				title: `${body.name} near conjunction`,
				detail: `Calculated elongation ${elongation.toFixed(1)}° from the Keplerian model.`
			});
		}
	}
	return events;
}

export function heliocentricAt(date: Date) {
	return MEAN_ORBITS.map((orbit) => positionForOrbit(orbit, date));
}

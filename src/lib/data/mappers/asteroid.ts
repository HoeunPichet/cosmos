import type { AsteroidApproach } from '#lib/types/models.js';
import type { z } from 'zod';
import type { neoFeedSchema } from '#lib/data/schemas/asteroid.js';

type NeoFeed = z.infer<typeof neoFeedSchema>;

function toNumber(value: string | undefined): number | null {
	if (!value) return null;
	const parsed = Number(value);
	return Number.isFinite(parsed) ? parsed : null;
}

export function mapNeoFeed(feed: NeoFeed): AsteroidApproach[] {
	return Object.values(feed.near_earth_objects)
		.flat()
		.map((neo) => {
			const approach = neo.close_approach_data[0];
			return {
				id: neo.id,
				name: neo.name,
				nasaJplUrl: neo.nasa_jpl_url ?? null,
				hazardous: neo.is_potentially_hazardous_asteroid ?? false,
				sentry: neo.is_sentry_object ?? false,
				diameterMinM: neo.estimated_diameter?.meters?.estimated_diameter_min ?? null,
				diameterMaxM: neo.estimated_diameter?.meters?.estimated_diameter_max ?? null,
				approachDate: approach?.close_approach_date ?? '',
				approachDateFull: approach?.close_approach_date_full ?? null,
				velocityKms: toNumber(approach?.relative_velocity?.kilometers_per_second),
				missDistanceKm: toNumber(approach?.miss_distance?.kilometers),
				missDistanceLunar: toNumber(approach?.miss_distance?.lunar),
				orbitingBody: approach?.orbiting_body ?? null
			};
		})
		.sort((a, b) => (a.missDistanceKm ?? Infinity) - (b.missDistanceKm ?? Infinity));
}

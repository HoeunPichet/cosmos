import { CACHE_TTL_MS, NASA_API_BASE } from '#lib/constants/site.js';
import { mapNeoFeed } from '#lib/data/mappers/asteroid.js';
import { neoFeedSchema } from '#lib/data/schemas/asteroid.js';
import { SAMPLE_ASTEROIDS } from '#lib/data/samples.js';
import { readCache, writeCache } from '#lib/data/cache.js';
import { getNasaApiKey } from '#lib/data/providers/nasaKey.js';
import type { AsteroidApproach, Result } from '#lib/types/models.js';
import { classifyFetchError, fetchJson } from '#lib/utils/fetch.js';
import { fail, ok } from '#lib/utils/result.js';

const ATTRIBUTION = 'NASA NeoWs / JPL Center for Near Earth Object Studies';

function isoDate(date: Date): string {
	return date.toISOString().slice(0, 10);
}

export async function getNearEarthFeed(days = 2): Promise<Result<AsteroidApproach[]>> {
	const start = new Date();
	const end = new Date();
	end.setDate(start.getDate() + Math.min(Math.max(days, 1), 7) - 1);
	const startDate = isoDate(start);
	const endDate = isoDate(end);
	const cacheKey = `neo:${startDate}:${endDate}`;
	const cached = await readCache<AsteroidApproach[]>(cacheKey);
	if (cached) return ok(cached, 'cache', ATTRIBUTION);

	try {
		const key = getNasaApiKey();
		const url = `${NASA_API_BASE}/neo/rest/v1/feed?start_date=${startDate}&end_date=${endDate}&api_key=${encodeURIComponent(key)}`;
		const payload = await fetchJson<unknown>(url);
		const data = mapNeoFeed(neoFeedSchema.parse(payload));
		await writeCache(cacheKey, data, CACHE_TTL_MS.asteroids);
		return ok(data, 'live', ATTRIBUTION);
	} catch (error) {
		const classified = classifyFetchError(error);
		return fail(classified.code, classified.message, true, SAMPLE_ASTEROIDS, 'sample');
	}
}

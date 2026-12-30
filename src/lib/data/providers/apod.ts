import { APOD_ENDPOINT, CACHE_TTL_MS } from '#lib/constants/site.js';
import { mapApod } from '#lib/data/mappers/apod.js';
import { apodResponseSchema } from '#lib/data/schemas/apod.js';
import { SAMPLE_APOD } from '#lib/data/samples.js';
import { readCache, writeCache } from '#lib/data/cache.js';
import type { ApodItem, Result } from '#lib/types/models.js';
import { classifyFetchError, fetchJson } from '#lib/utils/fetch.js';
import { fail, ok } from '#lib/utils/result.js';

const ATTRIBUTION = 'Astronomy Picture of the Day, NASA Science / APOD authors and image creators';

export async function getTodayApod(): Promise<Result<ApodItem>> {
	return getApod();
}

export async function getRecentApod(count = 12): Promise<Result<ApodItem[]>> {
	const cacheKey = `apod:recent:${count}`;
	const cached = await readCache<ApodItem[]>(cacheKey);
	if (cached) return ok(cached, 'cache', ATTRIBUTION);

	try {
		const payload = await fetchJson<unknown>(`${APOD_ENDPOINT}?per_page=${Math.min(count, 25)}`);
		const parsed = apodResponseSchema.parse(payload);
		const rows = Array.isArray(parsed) ? parsed : [parsed];
		const data = rows.map(mapApod);
		await writeCache(cacheKey, data, CACHE_TTL_MS.apod);
		return ok(data, 'live', ATTRIBUTION);
	} catch (error) {
		const classified = classifyFetchError(error);
		return fail(classified.code, classified.message, true, [SAMPLE_APOD], 'sample');
	}
}

async function getApod(): Promise<Result<ApodItem>> {
	const cacheKey = 'apod:today';
	const cached = await readCache<ApodItem>(cacheKey);
	if (cached) return ok(cached, 'cache', ATTRIBUTION);

	try {
		const payload = await fetchJson<unknown>(`${APOD_ENDPOINT}?per_page=1`);
		const parsed = apodResponseSchema.parse(payload);
		const row = Array.isArray(parsed) ? parsed[0] : parsed;
		if (!row) throw new Error('APOD response was empty');
		const data = mapApod(row);
		await writeCache(cacheKey, data, CACHE_TTL_MS.apod);
		return ok(data, 'live', ATTRIBUTION);
	} catch (error) {
		const classified = classifyFetchError(error);
		return fail(classified.code, classified.message, true, SAMPLE_APOD, 'sample');
	}
}

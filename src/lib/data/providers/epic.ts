import { CACHE_TTL_MS, EPIC_API } from '#lib/constants/site.js';
import { mapEpicImage } from '#lib/data/mappers/epic.js';
import { epicCatalogSchema } from '#lib/data/schemas/epic.js';
import { SAMPLE_EARTH } from '#lib/data/samples.js';
import { readCache, writeCache } from '#lib/data/cache.js';
import type { EarthImage, Result } from '#lib/types/models.js';
import { classifyFetchError, fetchJson } from '#lib/utils/fetch.js';
import { fail, ok } from '#lib/utils/result.js';

const ATTRIBUTION = 'NASA/NOAA DSCOVR Earth Polychromatic Imaging Camera (EPIC)';

export async function getEpicImages(date?: string): Promise<Result<EarthImage[]>> {
	const cacheKey = `epic:${date ?? 'latest'}`;
	const cached = await readCache<EarthImage[]>(cacheKey);
	if (cached) return ok(cached, 'cache', ATTRIBUTION);

	try {
		const url = date ? `${EPIC_API}/date/${date}` : EPIC_API;
		const payload = await fetchJson<unknown>(url);
		const data = epicCatalogSchema.parse(payload).map(mapEpicImage);
		if (data.length === 0) {
			return fail(
				'unavailable',
				'No EPIC images were published for that date.',
				true,
				SAMPLE_EARTH,
				'sample'
			);
		}
		await writeCache(cacheKey, data, CACHE_TTL_MS.epic);
		return ok(data, 'live', ATTRIBUTION);
	} catch (error) {
		const classified = classifyFetchError(error);
		return fail(classified.code, classified.message, true, SAMPLE_EARTH, 'sample');
	}
}

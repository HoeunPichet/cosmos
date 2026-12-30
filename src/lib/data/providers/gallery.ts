import { CACHE_TTL_MS, NASA_IMAGES_ENDPOINT } from '#lib/constants/site.js';
import { mapGallery } from '#lib/data/mappers/gallery.js';
import { gallerySearchSchema } from '#lib/data/schemas/gallery.js';
import { SAMPLE_GALLERY } from '#lib/data/samples.js';
import { readCache, writeCache } from '#lib/data/cache.js';
import type { GalleryItem, Result } from '#lib/types/models.js';
import { classifyFetchError, fetchJson } from '#lib/utils/fetch.js';
import { fail, ok } from '#lib/utils/result.js';

const ATTRIBUTION = 'NASA Image and Video Library. Individual items may carry additional credits.';

export async function searchGallery(query: string, page = 1): Promise<Result<GalleryItem[]>> {
	const q = query.trim() || 'nebula';
	const cacheKey = `gallery:${q}:${page}`;
	const cached = await readCache<GalleryItem[]>(cacheKey);
	if (cached) return ok(cached, 'cache', ATTRIBUTION);

	try {
		const url = `${NASA_IMAGES_ENDPOINT}?q=${encodeURIComponent(q)}&media_type=image&page=${page}&page_size=24`;
		const payload = await fetchJson<unknown>(url);
		const parsed = gallerySearchSchema.parse(payload);
		const data = mapGallery(parsed);
		await writeCache(cacheKey, data, CACHE_TTL_MS.gallery);
		return ok(data, 'live', ATTRIBUTION);
	} catch (error) {
		const classified = classifyFetchError(error);
		return fail(classified.code, classified.message, true, SAMPLE_GALLERY, 'sample');
	}
}

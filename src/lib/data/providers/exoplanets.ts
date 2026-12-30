import { CACHE_TTL_MS, EXOPLANET_SNAPSHOT, EXOPLANET_TAP } from '#lib/constants/site.js';
import { mapExoplanet } from '#lib/data/mappers/exoplanet.js';
import { exoplanetCatalogSchema } from '#lib/data/schemas/exoplanet.js';
import { readCache, writeCache } from '#lib/data/cache.js';
import type { Exoplanet, Result } from '#lib/types/models.js';
import { classifyFetchError, fetchJson } from '#lib/utils/fetch.js';
import { fail, ok } from '#lib/utils/result.js';

const ATTRIBUTION =
	'NASA Exoplanet Archive, operated by Caltech/IPAC under contract with NASA. Artistic renders in COSMOS are not photographs.';

const TAP_QUERY =
	'select pl_name,hostname,disc_year,discoverymethod,pl_rade,pl_bmasse,pl_orbper,pl_orbsmax,sy_dist,st_teff,st_spectype,sy_pnum from pscomppars';

export async function getExoplanetCatalog(): Promise<Result<Exoplanet[]>> {
	const cacheKey = 'exoplanets:catalog';
	const cached = await readCache<Exoplanet[]>(cacheKey);
	if (cached) return ok(cached, 'cache', ATTRIBUTION);

	try {
		const url = `${EXOPLANET_TAP}?query=${encodeURIComponent(TAP_QUERY)}&format=json`;
		const payload = await fetchJson<unknown>(url, { retries: 0, timeoutMs: 8000 });
		const data = exoplanetCatalogSchema.parse(payload).map(mapExoplanet);
		await writeCache(cacheKey, data, CACHE_TTL_MS.exoplanets);
		return ok(data, 'live', ATTRIBUTION);
	} catch (liveError) {
		try {
			const snapshot = await fetchJson<unknown>(EXOPLANET_SNAPSHOT, { retries: 0 });
			const data = exoplanetCatalogSchema.parse(snapshot).map(mapExoplanet);
			await writeCache(cacheKey, data, CACHE_TTL_MS.exoplanets);
			return ok(data, 'snapshot', ATTRIBUTION);
		} catch {
			const classified = classifyFetchError(liveError);
			return fail(
				classified.code === 'cors' ? 'cors' : classified.code,
				'Live Exoplanet Archive access is blocked in the browser, and the local snapshot could not be loaded.',
				true
			);
		}
	}
}

export function filterExoplanets(
	planets: Exoplanet[],
	query: string,
	method: string,
	year: string
): Exoplanet[] {
	const needle = query.trim().toLowerCase();
	return planets.filter((planet) => {
		const matchesQuery =
			!needle ||
			planet.name.toLowerCase().includes(needle) ||
			planet.host.toLowerCase().includes(needle);
		const matchesMethod = !method || planet.method === method;
		const matchesYear = !year || String(planet.discoveryYear ?? '') === year;
		return matchesQuery && matchesMethod && matchesYear;
	});
}

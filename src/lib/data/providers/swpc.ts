import { CACHE_TTL_MS } from '#lib/constants/site.js';
import { readCache, writeCache } from '#lib/data/cache.js';
import { kpCatalogSchema, xrayCatalogSchema } from '#lib/data/schemas/swpc.js';
import type { Result } from '#lib/types/models.js';
import { classifyFetchError, fetchJson } from '#lib/utils/fetch.js';
import { fail, ok } from '#lib/utils/result.js';

export interface SolarActivity {
	kp: number;
	kpTime: string;
	xrayFlux: number | null;
	xrayClass: string;
	xrayTime: string | null;
}

const ATTRIBUTION = 'NOAA Space Weather Prediction Center';
const KP_URL = 'https://services.swpc.noaa.gov/products/noaa-planetary-k-index.json';
const XRAY_URL = 'https://services.swpc.noaa.gov/json/goes/primary/xrays-6-hour.json';

function xrayClass(flux: number): string {
	if (flux >= 1e-4) return 'X';
	if (flux >= 1e-5) return 'M';
	if (flux >= 1e-6) return 'C';
	if (flux >= 1e-7) return 'B';
	return 'A';
}

export async function getSolarActivity(): Promise<Result<SolarActivity>> {
	const cacheKey = 'swpc:activity';
	const cached = await readCache<SolarActivity>(cacheKey);
	if (cached) return ok(cached, 'cache', ATTRIBUTION);

	try {
		const [kpPayload, xrayPayload] = await Promise.all([
			fetchJson<unknown>(KP_URL),
			fetchJson<unknown>(XRAY_URL)
		]);
		const kpRows = kpCatalogSchema.parse(kpPayload);
		const xrayRows = xrayCatalogSchema
			.parse(xrayPayload)
			.filter((row) => row.energy === '0.1-0.8nm');
		const latestKp = kpRows.at(-1);
		const latestXray = xrayRows.at(-1);
		if (!latestKp) throw new Error('NOAA Kp feed was empty');
		const data: SolarActivity = {
			kp: latestKp.Kp,
			kpTime: latestKp.time_tag,
			xrayFlux: latestXray?.flux ?? null,
			xrayClass: latestXray ? xrayClass(latestXray.flux) : 'Unavailable',
			xrayTime: latestXray?.time_tag ?? null
		};
		await writeCache(cacheKey, data, CACHE_TTL_MS.solar);
		return ok(data, 'live', ATTRIBUTION);
	} catch (error) {
		const classified = classifyFetchError(error);
		return fail(classified.code, classified.message, true);
	}
}

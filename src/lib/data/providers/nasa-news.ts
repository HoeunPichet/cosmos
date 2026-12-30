import { CACHE_TTL_MS } from '#lib/constants/site.js';
import { readCache, writeCache } from '#lib/data/cache.js';
import type { Result } from '#lib/types/models.js';
import { classifyFetchError, fetchText } from '#lib/utils/fetch.js';
import { fail, ok } from '#lib/utils/result.js';

export interface NasaNewsItem {
	title: string;
	href: string;
	publishedAt: string | null;
}

const ATTRIBUTION = 'NASA news feed';
const FEED_URL = 'https://www.nasa.gov/feed/';

export function parseNasaRss(xml: string): NasaNewsItem[] {
	const items = [...xml.matchAll(/<item>([\s\S]*?)<\/item>/g)];
	return items.slice(0, 12).flatMap((match) => {
		const block = match[1] ?? '';
		const title = block.match(/<title>([\s\S]*?)<\/title>/)?.[1]?.trim();
		const href = block.match(/<link>([\s\S]*?)<\/link>/)?.[1]?.trim();
		const publishedAt = block.match(/<pubDate>([\s\S]*?)<\/pubDate>/)?.[1]?.trim() ?? null;
		if (!title || !href) return [];
		return [{ title: decodeXml(title), href, publishedAt }];
	});
}

function decodeXml(value: string): string {
	return value
		.replaceAll('<![CDATA[', '')
		.replaceAll(']]>', '')
		.replaceAll('&amp;', '&')
		.replaceAll('&lt;', '<')
		.replaceAll('&gt;', '>')
		.replaceAll('&quot;', '"');
}

export async function getNasaNews(): Promise<Result<NasaNewsItem[]>> {
	const cacheKey = 'nasa:news';
	const cached = await readCache<NasaNewsItem[]>(cacheKey);
	if (cached) return ok(cached, 'cache', ATTRIBUTION);

	try {
		const xml = await fetchText(FEED_URL);
		const data = parseNasaRss(xml);
		if (data.length === 0) throw new Error('NASA news feed contained no items');
		await writeCache(cacheKey, data, CACHE_TTL_MS.news);
		return ok(data, 'live', ATTRIBUTION);
	} catch (error) {
		const classified = classifyFetchError(error);
		return fail(classified.code, classified.message, true);
	}
}

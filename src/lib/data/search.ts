import { ALL_NAV_ITEMS } from '#lib/constants/navigation.js';
import { atlasSearchHits } from '#lib/constants/atlas.js';
import type { SearchHit } from '#lib/types/models.js';

const ROUTE_HITS: SearchHit[] = ALL_NAV_ITEMS.map((item) => ({
	id: `route:${item.href}`,
	title: item.label,
	subtitle: 'Open this COSMOS experience',
	href: item.href,
	kind: 'route'
}));

export function searchLocal(query: string): SearchHit[] {
	const needle = query.trim().toLowerCase();
	const pool = [...ROUTE_HITS, ...atlasSearchHits('')];
	if (!needle) return pool.slice(0, 8);
	return pool
		.filter(
			(hit) =>
				hit.title.toLowerCase().includes(needle) || hit.subtitle.toLowerCase().includes(needle)
		)
		.sort((left, right) => {
			const leftExact = left.title.toLowerCase() === needle ? 0 : 1;
			const rightExact = right.title.toLowerCase() === needle ? 0 : 1;
			return leftExact - rightExact;
		})
		.slice(0, 16);
}

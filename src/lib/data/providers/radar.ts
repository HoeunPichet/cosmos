import { getRecentApod } from '#lib/data/providers/apod.js';
import { getNearEarthFeed } from '#lib/data/providers/asteroids.js';
import { getExoplanetCatalog } from '#lib/data/providers/exoplanets.js';
import { searchGallery } from '#lib/data/providers/gallery.js';
import { getNasaNews } from '#lib/data/providers/nasa-news.js';
import { getSolarActivity } from '#lib/data/providers/swpc.js';
import type { DataOrigin } from '#lib/types/models.js';

export type RadarKind = 'exoplanet' | 'asteroid' | 'image' | 'solar' | 'announcement' | 'apod';

export interface RadarItem {
	id: string;
	kind: RadarKind;
	title: string;
	summary: string;
	date: string | null;
	source: string;
	href: string;
	origin: DataOrigin;
	fetchedAt: string;
}

export interface RadarFeed {
	items: RadarItem[];
	updatedAt: string;
	notes: string[];
}

export async function loadDiscoveryRadar(): Promise<RadarFeed> {
	const [exo, neo, gallery, apod, news, solar] = await Promise.all([
		getExoplanetCatalog(),
		getNearEarthFeed(3),
		searchGallery('webb'),
		getRecentApod(6),
		getNasaNews(),
		getSolarActivity()
	]);

	const items: RadarItem[] = [];
	const notes: string[] = [];
	const fetchedAt = new Date().toISOString();

	if (exo.ok) {
		const recent = [...exo.data]
			.filter((planet) => planet.discoveryYear != null)
			.sort((a, b) => (b.discoveryYear ?? 0) - (a.discoveryYear ?? 0))
			.slice(0, 8);
		for (const planet of recent) {
			items.push({
				id: `exo:${planet.name}`,
				kind: 'exoplanet',
				title: planet.name,
				summary: `${planet.host} · ${planet.method ?? 'method unavailable'}`,
				date: planet.discoveryYear ? String(planet.discoveryYear) : null,
				source: exo.attribution,
				href: '/exoplanets',
				origin: exo.origin,
				fetchedAt: exo.fetchedAt
			});
		}
		if (exo.origin !== 'live') {
			notes.push(`Exoplanet rows are from a ${exo.origin} catalog, not a live confirmation feed.`);
		}
	} else {
		notes.push('Exoplanet catalog unavailable.');
	}

	const asteroids = neo.ok ? neo.data : (neo.fallback ?? []);
	for (const asteroid of asteroids.slice(0, 6)) {
		items.push({
			id: `neo:${asteroid.id}`,
			kind: 'asteroid',
			title: asteroid.name,
			summary: `Close approach ${asteroid.approachDate}`,
			date: asteroid.approachDate,
			source: neo.ok ? neo.attribution : 'Labeled sample near-Earth objects',
			href: '/asteroids',
			origin: neo.ok ? neo.origin : 'sample',
			fetchedAt: neo.ok ? neo.fetchedAt : fetchedAt
		});
	}
	if (!neo.ok) notes.push('Live near-Earth object feed unavailable; labeled samples may be shown.');

	const images = gallery.ok ? gallery.data : (gallery.fallback ?? []);
	for (const image of images.slice(0, 6)) {
		items.push({
			id: `img:${image.id}`,
			kind: 'image',
			title: image.title,
			summary: image.credit ?? 'NASA Image and Video Library',
			date: image.date,
			source: gallery.ok ? gallery.attribution : 'Labeled sample imagery',
			href: '/gallery',
			origin: gallery.ok ? gallery.origin : 'sample',
			fetchedAt: gallery.ok ? gallery.fetchedAt : fetchedAt
		});
	}

	const apodItems = apod.ok ? apod.data : (apod.fallback ?? []);
	for (const item of apodItems) {
		items.push({
			id: `apod:${item.date}`,
			kind: 'apod',
			title: item.title,
			summary: item.credit ?? 'NASA Science APOD',
			date: item.date,
			source: apod.ok ? apod.attribution : 'Labeled sample APOD',
			href: '/discoveries',
			origin: apod.ok ? apod.origin : 'sample',
			fetchedAt: apod.ok ? apod.fetchedAt : fetchedAt
		});
	}

	if (news.ok) {
		for (const item of news.data) {
			items.push({
				id: `news:${item.href}`,
				kind: 'announcement',
				title: item.title,
				summary: 'NASA public news item',
				date: item.publishedAt,
				source: news.attribution,
				href: item.href,
				origin: news.origin,
				fetchedAt: news.fetchedAt
			});
		}
	} else {
		notes.push('NASA news feed unavailable.');
	}

	if (solar.ok) {
		items.unshift({
			id: `solar:${solar.data.kpTime}`,
			kind: 'solar',
			title: `Planetary Kp ${solar.data.kp.toFixed(2)}`,
			summary: `GOES X-ray class ${solar.data.xrayClass}`,
			date: solar.data.kpTime,
			source: solar.attribution,
			href: 'https://www.swpc.noaa.gov/',
			origin: solar.origin,
			fetchedAt: solar.fetchedAt
		});
	} else {
		notes.push('NOAA solar indices unavailable.');
	}

	return { items, updatedAt: fetchedAt, notes };
}

export function filterRadar(items: RadarItem[], query: string, kind: string): RadarItem[] {
	const needle = query.trim().toLowerCase();
	return items.filter((item) => {
		if (kind !== 'all' && item.kind !== kind) return false;
		if (!needle) return true;
		return `${item.title} ${item.summary} ${item.source}`.toLowerCase().includes(needle);
	});
}

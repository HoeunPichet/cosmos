import { CELESTIAL_BODIES } from '#lib/constants/planets.js';
import { JOURNEY_STOPS } from '#lib/constants/journey.js';
import { MOONS } from '#lib/constants/moons.js';
import { PHENOMENA } from '#lib/constants/phenomena.js';
import type { AtlasObject, SearchHit } from '#lib/types/models.js';

const PLANET_OBJECTS: AtlasObject[] = CELESTIAL_BODIES.map((body) => ({
	slug: body.slug,
	name: body.name,
	kind: body.kind,
	tagline: body.tagline,
	summary: body.summary,
	href: `/planet/${body.slug}`,
	source: body.source,
	color: body.color,
	texture: body.texture,
	facts: [
		{ label: 'Radius', value: `${body.radiusKm.toLocaleString('en-US')} km` },
		{ label: 'Distance', value: `${body.distanceAu} AU` }
	],
	related: MOONS.filter((moon) => moon.parent === body.slug).map((moon) => moon.slug)
}));

const PHENOMENA_OBJECTS: AtlasObject[] = PHENOMENA.map((item) => ({
	slug: item.slug,
	name: item.name,
	kind: 'phenomenon',
	tagline: item.tagline,
	summary: item.summary,
	href: `/phenomena/${item.slug}`,
	source: item.source,
	color: '#9065ff',
	texture: 'rock',
	facts: [{ label: 'Model', value: 'Educational simulation' }],
	related: []
}));

const REGION_OBJECTS: AtlasObject[] = JOURNEY_STOPS.map((stop) => ({
	slug: `region-${stop.id}`,
	name: stop.title,
	kind: 'region',
	tagline: stop.scaleLabel,
	summary: stop.summary,
	href: `/journey?stop=${stop.id}`,
	source: 'COSMOS Deep Space Journey notes',
	color: '#35d9f2',
	texture: 'ice',
	facts: [{ label: 'Scale', value: stop.scaleLabel }],
	related: []
}));

export const ATLAS_OBJECTS: AtlasObject[] = [
	...PLANET_OBJECTS,
	...MOONS,
	...PHENOMENA_OBJECTS,
	...REGION_OBJECTS
];

export function getAtlasObject(slug: string): AtlasObject | undefined {
	return ATLAS_OBJECTS.find((item) => item.slug === slug);
}

export function searchAtlas(query: string): AtlasObject[] {
	const needle = query.trim().toLowerCase();
	if (!needle) return ATLAS_OBJECTS;
	return ATLAS_OBJECTS.filter((item) =>
		[item.name, item.tagline, item.summary, item.kind, item.parent ?? '']
			.join(' ')
			.toLowerCase()
			.includes(needle)
	);
}

export function atlasSearchHits(query: string): SearchHit[] {
	return searchAtlas(query).map((item) => ({
		id: `${item.kind}:${item.slug}`,
		title: item.name,
		subtitle: item.tagline,
		href: item.href,
		kind: item.kind
	}));
}

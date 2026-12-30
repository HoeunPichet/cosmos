import type { ApodItem, AsteroidApproach, EarthImage, GalleryItem } from '#lib/types/models.js';

export const SAMPLE_APOD: ApodItem = {
	date: '2026-01-01',
	title: 'Sample sky: labeled fallback, not a live NASA feed',
	explanation:
		'Live Astronomy Picture of the Day data could not be loaded. This placeholder keeps the interface demonstrable and is not a scientific observation.',
	mediaType: 'image',
	imageUrl: null,
	pageUrl: 'https://science.nasa.gov/apod/',
	credit: 'COSMOS sample data',
	copyright: null,
	alt: 'Abstract starfield placeholder used when live APOD imagery is unavailable'
};

export const SAMPLE_GALLERY: GalleryItem[] = [
	{
		id: 'gallery:sample-earth',
		title: 'Sample gallery item: Earth study',
		description: 'Labeled sample used when the NASA Image and Video Library cannot be reached.',
		date: null,
		thumbUrl: null,
		imageUrl: null,
		center: 'COSMOS',
		credit: 'COSMOS sample data',
		keywords: ['sample'],
		nasaId: 'sample-earth',
		href: '/gallery'
	}
];

export const SAMPLE_EARTH: EarthImage[] = [
	{
		id: 'sample-epic',
		caption: 'Sample Earth observation used when NASA EPIC imagery cannot be loaded.',
		date: '2026-01-01 00:00:00',
		imageUrl: '',
		thumbUrl: '',
		lat: null,
		lon: null,
		source: 'COSMOS sample data'
	}
];

export const SAMPLE_ASTEROIDS: AsteroidApproach[] = [
	{
		id: 'sample-neo-1',
		name: 'Sample object (not live data)',
		nasaJplUrl: 'https://cneos.jpl.nasa.gov/',
		hazardous: false,
		sentry: false,
		diameterMinM: 40,
		diameterMaxM: 90,
		approachDate: '2026-12-30',
		approachDateFull: '2026-Dec-30 12:00',
		velocityKms: 12.4,
		missDistanceKm: 4_200_000,
		missDistanceLunar: 10.9,
		orbitingBody: 'Earth'
	}
];

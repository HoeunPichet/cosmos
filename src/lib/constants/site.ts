export const SITE = {
	name: 'COSMOS',
	tagline: 'Explore the universe. Experience the impossible.',
	description:
		'An immersive 3D universe explorer powered by public astronomy data. COSMOS is an independent project and is not affiliated with NASA or ESA.'
} as const;

export const NASA_API_BASE = 'https://api.nasa.gov';
export const APOD_ENDPOINT = 'https://science.nasa.gov/wp-json/wp/v2/apod-basic';
export const NASA_IMAGES_ENDPOINT = 'https://images-api.nasa.gov/search';
export const EXOPLANET_TAP = 'https://exoplanetarchive.ipac.caltech.edu/TAP/sync';
export const EXOPLANET_SNAPSHOT = '/data/exoplanets-snapshot.json';
export const EXOPLANET_SNAPSHOT_META = '/data/exoplanets-snapshot.meta.json';
export const EPIC_API = 'https://epic.gsfc.nasa.gov/api/natural';
export const EPIC_ARCHIVE = 'https://epic.gsfc.nasa.gov/archive/natural';
export const SWPC_KP = 'https://services.swpc.noaa.gov/products/noaa-planetary-k-index.json';
export const NASA_NEWS_FEED = 'https://www.nasa.gov/feed/';

export const REQUEST_TIMEOUT_MS = 12_000;
export const CACHE_TTL_MS = {
	apod: 1000 * 60 * 60 * 6,
	gallery: 1000 * 60 * 60 * 12,
	asteroids: 1000 * 60 * 30,
	exoplanets: 1000 * 60 * 60 * 24,
	epic: 1000 * 60 * 60 * 6,
	solar: 1000 * 60 * 10,
	news: 1000 * 60 * 30
} as const;

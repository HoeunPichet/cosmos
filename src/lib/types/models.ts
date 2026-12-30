export type DataOrigin = 'live' | 'cache' | 'snapshot' | 'sample';

export type ResultErrorCode =
	| 'network'
	| 'timeout'
	| 'rate-limit'
	| 'cors'
	| 'validation'
	| 'unavailable'
	| 'offline'
	| 'unknown';

export interface ResultError {
	code: ResultErrorCode;
	message: string;
	retryable: boolean;
}

export type Result<T> =
	| { ok: true; data: T; origin: DataOrigin; fetchedAt: string; attribution: string }
	| { ok: false; error: ResultError; fallback?: T; origin?: DataOrigin };

export type CelestialKind =
	| 'star'
	| 'planet'
	| 'moon'
	| 'exoplanet'
	| 'asteroid'
	| 'gallery'
	| 'apod'
	| 'phenomenon'
	| 'region'
	| 'mission';

export interface FavoriteItem {
	id: string;
	kind: CelestialKind;
	title: string;
	subtitle?: string;
	href: string;
	savedAt: string;
}

export interface HistoryItem {
	id: string;
	kind: CelestialKind;
	title: string;
	href: string;
	viewedAt: string;
}

export type QualityTier = 'low' | 'medium' | 'high';
export type MotionPreference = 'system' | 'reduced' | 'full';
export type ScaleMode = 'cinematic' | 'scientific';

export interface UserPreferences {
	quality: QualityTier;
	motion: MotionPreference;
	scaleMode: ScaleMode;
	nasaApiKey: string;
	cinematicUi: boolean;
	audioEnabled: boolean;
	audioVolume: number;
	showFps: boolean;
}

export interface PlanetFacts {
	slug: string;
	name: string;
	kind: 'star' | 'planet';
	tagline: string;
	summary: string;
	radiusKm: number;
	massKg: number | null;
	gravityMs2: number | null;
	dayHours: number | null;
	yearDays: number | null;
	distanceAu: number;
	orbitalPeriodDays: number | null;
	moons: number;
	hasRings: boolean;
	meanTempC: number | null;
	axialTiltDeg: number | null;
	color: string;
	accent: string;
	texture: PlanetTextureKind;
	source: string;
}

export type PlanetTextureKind =
	| 'sun'
	| 'mercury'
	| 'venus'
	| 'earth'
	| 'mars'
	| 'jupiter'
	| 'saturn'
	| 'uranus'
	| 'neptune'
	| 'moon'
	| 'ice'
	| 'rock';

export interface ApodItem {
	date: string;
	title: string;
	explanation: string;
	mediaType: string;
	imageUrl: string | null;
	pageUrl: string;
	credit: string | null;
	copyright: string | null;
	alt: string | null;
}

export interface GalleryItem {
	id: string;
	title: string;
	description: string;
	date: string | null;
	thumbUrl: string | null;
	imageUrl: string | null;
	center: string | null;
	credit: string | null;
	keywords: string[];
	nasaId: string;
	href: string;
}

export interface Exoplanet {
	name: string;
	host: string;
	discoveryYear: number | null;
	method: string | null;
	radiusEarth: number | null;
	massEarth: number | null;
	orbitalPeriodDays: number | null;
	semiMajorAxisAu: number | null;
	distancePc: number | null;
	stellarTempK: number | null;
	spectralType: string | null;
	planetCount: number | null;
}

export interface AsteroidApproach {
	id: string;
	name: string;
	nasaJplUrl: string | null;
	hazardous: boolean;
	sentry: boolean;
	diameterMinM: number | null;
	diameterMaxM: number | null;
	approachDate: string;
	approachDateFull: string | null;
	velocityKms: number | null;
	missDistanceKm: number | null;
	missDistanceLunar: number | null;
	orbitingBody: string | null;
}

export interface SearchHit {
	id: string;
	title: string;
	subtitle: string;
	href: string;
	kind: CelestialKind | 'route';
}

export interface AtlasFact {
	label: string;
	value: string;
}

export interface AtlasObject {
	slug: string;
	name: string;
	kind: Extract<CelestialKind, 'star' | 'planet' | 'moon' | 'phenomenon' | 'region'>;
	parent?: string;
	tagline: string;
	summary: string;
	href: string;
	source: string;
	color: string;
	texture: PlanetTextureKind;
	facts: AtlasFact[];
	related: string[];
}

export interface JourneyStop {
	id: string;
	title: string;
	scaleLabel: string;
	summary: string;
	scienceNote: string;
}

export interface Phenomenon {
	slug: string;
	name: string;
	tagline: string;
	summary: string;
	modelNote: string;
	artNote: string;
	source: string;
}

export interface EarthImage {
	id: string;
	caption: string;
	date: string;
	imageUrl: string;
	thumbUrl: string;
	lat: number | null;
	lon: number | null;
	source: string;
}

export interface MissionDiscovery {
	id: string;
	title: string;
	href: string;
	note: string;
	recordedAt: string;
}

export interface SpaceMission {
	id: string;
	name: string;
	goal: string;
	createdAt: string;
	updatedAt: string;
	targets: string[];
	visited: string[];
	discoveries: MissionDiscovery[];
}

export interface Achievement {
	id: string;
	title: string;
	description: string;
	unlockedAt: string;
}

export interface HelioPosition {
	slug: string;
	name: string;
	xAu: number;
	yAu: number;
	zAu: number;
	distanceAu: number;
	trueAnomalyDeg: number;
}

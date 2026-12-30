import { browser } from '$app/env';
import { PUBLIC_NASA_API_KEY } from '$app/env/public';
import { preferences } from '#lib/stores/preferences.svelte.js';

export function getNasaApiKey(): string {
	if (browser && preferences.nasaApiKey.trim()) return preferences.nasaApiKey.trim();
	const fromEnv = PUBLIC_NASA_API_KEY?.trim();
	return fromEnv || 'DEMO_KEY';
}

import type { UserPreferences } from '#lib/types/models.js';
import { detectDefaultQuality } from '#lib/utils/webgl.js';

const KEY = 'cosmos.preferences.v1';

export const DEFAULT_PREFERENCES: UserPreferences = {
	quality: 'medium',
	motion: 'system',
	scaleMode: 'cinematic',
	nasaApiKey: '',
	cinematicUi: false,
	audioEnabled: false,
	audioVolume: 0.35,
	showFps: false
};

export function loadPreferences(): UserPreferences {
	if (typeof localStorage === 'undefined') {
		return { ...DEFAULT_PREFERENCES, quality: detectDefaultQuality() };
	}
	try {
		const raw = localStorage.getItem(KEY);
		if (!raw) return { ...DEFAULT_PREFERENCES, quality: detectDefaultQuality() };
		const parsed = JSON.parse(raw) as Partial<UserPreferences>;
		return {
			quality: parsed.quality ?? detectDefaultQuality(),
			motion: parsed.motion ?? 'system',
			scaleMode: parsed.scaleMode ?? 'cinematic',
			nasaApiKey: parsed.nasaApiKey ?? '',
			cinematicUi: parsed.cinematicUi ?? false,
			audioEnabled: parsed.audioEnabled ?? false,
			audioVolume: parsed.audioVolume ?? 0.35,
			showFps: parsed.showFps ?? false
		};
	} catch {
		return { ...DEFAULT_PREFERENCES, quality: detectDefaultQuality() };
	}
}

export function savePreferences(preferences: UserPreferences): boolean {
	if (typeof localStorage === 'undefined') return false;
	try {
		localStorage.setItem(KEY, JSON.stringify(preferences));
		return true;
	} catch {
		return false;
	}
}

export function clearPreferences(): void {
	try {
		localStorage.removeItem(KEY);
	} catch {
		/* storage may be unavailable */
	}
}

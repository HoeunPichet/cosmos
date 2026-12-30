import { browser } from '$app/env';
import type { UserPreferences } from '#lib/types/models.js';
import { DEFAULT_PREFERENCES, loadPreferences, savePreferences } from '#lib/storage/preferences.js';
import { resolveReducedMotion } from '#lib/utils/motion.js';

export const preferences = $state<UserPreferences>({ ...DEFAULT_PREFERENCES });

export function hydratePreferences(): void {
	if (!browser) return;
	Object.assign(preferences, loadPreferences());
	applyDocumentPreferences();
}

export function updatePreferences(patch: Partial<UserPreferences>): void {
	Object.assign(preferences, patch);
	savePreferences(preferences);
	applyDocumentPreferences();
}

export function reducedMotionEnabled(): boolean {
	return resolveReducedMotion(preferences.motion);
}

function applyDocumentPreferences(): void {
	if (!browser) return;
	document.documentElement.dataset.motion = reducedMotionEnabled() ? 'reduced' : 'full';
	document.documentElement.dataset.quality = preferences.quality;
}

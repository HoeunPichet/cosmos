import type { MotionPreference } from '#lib/types/models.js';

export function prefersReducedMotion(): boolean {
	if (typeof window === 'undefined') return false;
	return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export function resolveReducedMotion(preference: MotionPreference): boolean {
	if (preference === 'reduced') return true;
	if (preference === 'full') return false;
	return prefersReducedMotion();
}

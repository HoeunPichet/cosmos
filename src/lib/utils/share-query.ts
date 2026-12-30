import { splitHref } from '#lib/utils/href.js';

const KEY = 'cosmos.pending-href';

export function rememberShareHref(href: string): void {
	if (!href.includes('?') || typeof sessionStorage === 'undefined') return;
	sessionStorage.setItem(KEY, href);
}

export function consumeShareQuery(path: string): URLSearchParams | null {
	if (typeof sessionStorage === 'undefined') return null;
	const pending = sessionStorage.getItem(KEY);
	if (!pending) return null;
	const parsed = splitHref(pending);
	if (parsed.path !== path) return null;
	sessionStorage.removeItem(KEY);
	return new URLSearchParams(parsed.query.replace(/^\?/, ''));
}

export function consumeShareParam(path: string, key: string): string | null {
	return consumeShareQuery(path)?.get(key) ?? null;
}

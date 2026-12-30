export function splitHref(href: string): { path: string; query: string } {
	const index = href.indexOf('?');
	if (index === -1) return { path: href, query: '' };
	return { path: href.slice(0, index), query: href.slice(index) };
}

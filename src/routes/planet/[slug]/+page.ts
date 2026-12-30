import { error } from '@sveltejs/kit';
import { CELESTIAL_BODIES, getBody } from '#lib/constants/planets.js';
import type { EntryGenerator, PageLoad } from './$types';

export const prerender = true;

export const entries: EntryGenerator = () => CELESTIAL_BODIES.map((body) => ({ slug: body.slug }));

export const load: PageLoad = ({ params }) => {
	const body = getBody(params.slug);
	if (!body) error(404, 'Unknown celestial object');
	return { body };
};

import { error } from '@sveltejs/kit';
import { MOONS, getMoon } from '#lib/constants/moons.js';
import type { EntryGenerator, PageLoad } from './$types';

export const prerender = true;

export const entries: EntryGenerator = () => MOONS.map((moon) => ({ slug: moon.slug }));

export const load: PageLoad = ({ params }) => {
	const object = getMoon(params.slug);
	if (!object) error(404, 'Unknown atlas object');
	return { object };
};

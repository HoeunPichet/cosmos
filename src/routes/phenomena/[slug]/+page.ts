import { error } from '@sveltejs/kit';
import { PHENOMENA, getPhenomenon } from '#lib/constants/phenomena.js';
import type { EntryGenerator, PageLoad } from './$types';

export const prerender = true;

export const entries: EntryGenerator = () => PHENOMENA.map((item) => ({ slug: item.slug }));

export const load: PageLoad = ({ params }) => {
	const phenomenon = getPhenomenon(params.slug);
	if (!phenomenon) error(404, 'Unknown phenomenon');
	return { phenomenon };
};

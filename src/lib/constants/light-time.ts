import { AU_KM, LIGHT_YEAR_KM, lightYearsToKm } from '#lib/science/light-time.js';

export interface LightTimeTarget {
	slug: string;
	name: string;
	kind: string;
	distanceKm: number;
	redshift: number | null;
	summary: string;
	source: string;
}

export const LIGHT_TIME_TARGETS: LightTimeTarget[] = [
	{
		slug: 'moon',
		name: 'Moon',
		kind: 'moon',
		distanceKm: 384_400,
		redshift: null,
		summary: 'The Moon is close enough that a radio signal returns in about 2.6 seconds.',
		source: 'NASA Moon Fact Sheet, mean distance'
	},
	{
		slug: 'sun',
		name: 'Sun',
		kind: 'star',
		distanceKm: AU_KM,
		redshift: null,
		summary: 'Sunlight that reaches Earth left the solar surface about 8.3 minutes earlier.',
		source: 'IAU astronomical unit and NASA Sun Fact Sheet'
	},
	{
		slug: 'mars',
		name: 'Mars',
		kind: 'planet',
		distanceKm: 0.524 * AU_KM,
		redshift: null,
		summary:
			'Mars distance changes constantly. This figure uses a typical opposition-scale separation of about 0.52 AU and is labeled as such.',
		source: 'NASA Mars Fact Sheet, typical close approach scale'
	},
	{
		slug: 'neptune',
		name: 'Neptune',
		kind: 'planet',
		distanceKm: 29.07 * AU_KM,
		redshift: null,
		summary:
			'At opposition, Neptune is about 29 AU from Earth. Commands to a spacecraft take hours.',
		source: 'NASA Neptune Fact Sheet'
	},
	{
		slug: 'proxima',
		name: 'Proxima Centauri',
		kind: 'star',
		distanceKm: lightYearsToKm(4.246),
		redshift: null,
		summary: 'The nearest known star is more than four light-years away.',
		source: 'Nearby star distances from published parallax catalogs'
	},
	{
		slug: 'sirius',
		name: 'Sirius',
		kind: 'star',
		distanceKm: lightYearsToKm(8.6),
		redshift: null,
		summary: 'The brightest star in Earth’s night sky is about 8.6 light-years away.',
		source: 'Hipparcos/Gaia nearby-star distances'
	},
	{
		slug: 'betelgeuse',
		name: 'Betelgeuse',
		kind: 'star',
		distanceKm: lightYearsToKm(548),
		redshift: null,
		summary:
			'Betelgeuse is hundreds of light-years away. Its distance is uncertain, so the look-back time is approximate.',
		source: 'Published Betelgeuse distance estimates, labeled as uncertain'
	},
	{
		slug: 'andromeda',
		name: 'Andromeda Galaxy',
		kind: 'galaxy',
		distanceKm: lightYearsToKm(2_537_000),
		redshift: 0.001,
		summary:
			'Andromeda is about 2.5 million light-years away. Cosmic expansion is still a small correction at this distance.',
		source: 'NASA/IPAC Andromeda distance summaries'
	},
	{
		slug: 'cmb',
		name: 'Cosmic microwave background',
		kind: 'cmb',
		distanceKm: 46.5e9 * LIGHT_YEAR_KM,
		redshift: 1089.8,
		summary:
			'The CMB is the oldest light we can observe. Its look-back time is about 13.8 billion years, while the present distance is much larger because space expanded.',
		source: 'Planck 2018 cosmological parameters; NASA CMB explainers'
	}
];

export function getLightTimeTarget(slug: string): LightTimeTarget | undefined {
	return LIGHT_TIME_TARGETS.find((target) => target.slug === slug);
}

import type { JourneyStop } from '#lib/types/models.js';

export const JOURNEY_STOPS: JourneyStop[] = [
	{
		id: 'earth',
		title: 'Earth departure',
		scaleLabel: 'Planetary scale · thousands of kilometers',
		summary:
			'The journey begins above Earth. Continents, oceans, and clouds here are procedural stand-ins for a living planet, not a photograph.',
		scienceNote:
			'Low Earth orbit is only a few hundred kilometers above the surface. COSMOS compresses that distance so the planet remains readable.'
	},
	{
		id: 'inner-system',
		title: 'Inner Solar System',
		scaleLabel: 'Astronomical units · inner planets',
		summary:
			'Mercury, Venus, Earth, and Mars occupy the warm inner system. Distances are compressed so all four worlds can share one view.',
		scienceNote:
			'True inner-planet spacing cannot be shown with readable planet sizes. The layout is labeled as a cinematic compromise.'
	},
	{
		id: 'outer-system',
		title: 'Outer Solar System',
		scaleLabel: 'Astronomical units · giant planets',
		summary:
			'Jupiter, Saturn, Uranus, and Neptune dominate the outer system. Ring systems and moons are artistic simplifications.',
		scienceNote:
			'Neptune orbits about 30 AU from the Sun. A true-scale view would make the inner planets nearly invisible.'
	},
	{
		id: 'heliosphere',
		title: 'Heliosphere',
		scaleLabel: 'Tens to hundreds of AU',
		summary:
			'The solar wind inflates a bubble around the Solar System. The pale boundary shown here is an educational illustration of the heliopause.',
		scienceNote:
			'Voyager measurements place the heliopause near 120 AU. COSMOS does not simulate live plasma data.'
	},
	{
		id: 'milky-way',
		title: 'Milky Way',
		scaleLabel: 'Tens of thousands of light-years',
		summary:
			'The Solar System sits in a spiral arm of the Milky Way. The galactic disk is a procedural visualization of stars and dust lanes.',
		scienceNote:
			'The Milky Way is roughly 100,000 light-years across. Individual stars in this view are artistic particles, not a catalog plot.'
	},
	{
		id: 'deep-field',
		title: 'Deep field',
		scaleLabel: 'Millions of light-years and beyond',
		summary:
			'Beyond the Milky Way, galaxies appear as faint islands of stars. This closing view is an artistic deep field, not a Hubble or Webb image.',
		scienceNote:
			'COSMOS does not download survey mosaics here. The scene exists to show scale, not to present measured galaxy photometry.'
	}
];

export function getJourneyStop(id: string): JourneyStop | undefined {
	return JOURNEY_STOPS.find((stop) => stop.id === id);
}

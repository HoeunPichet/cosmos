import type { AtlasObject } from '#lib/types/models.js';

export const MOONS: AtlasObject[] = [
	{
		slug: 'moon',
		name: 'Moon',
		kind: 'moon',
		parent: 'earth',
		tagline: 'Earth’s only natural satellite',
		summary:
			'The Moon is a rocky world whose gravity raises Earth’s tides. Its near side is locked toward Earth, and its surface records a long impact history.',
		href: '/object/moon',
		source: 'NASA Moon Fact Sheet',
		color: '#c5c2bb',
		texture: 'moon',
		facts: [
			{ label: 'Radius', value: '1,737.4 km' },
			{ label: 'Orbital period', value: '27.3 days' },
			{ label: 'Distance from Earth', value: '384,400 km' }
		],
		related: ['earth']
	},
	{
		slug: 'phobos',
		name: 'Phobos',
		kind: 'moon',
		parent: 'mars',
		tagline: 'The larger, inner moon of Mars',
		summary:
			'Phobos is an irregular moon orbiting closer to Mars than any other known moon orbits its planet. It is slowly spiraling inward.',
		href: '/object/phobos',
		source: 'NASA Mars Moons Fact Sheet',
		color: '#8d7b6a',
		texture: 'rock',
		facts: [
			{ label: 'Mean radius', value: '11.1 km' },
			{ label: 'Orbital period', value: '0.32 days' }
		],
		related: ['mars', 'deimos']
	},
	{
		slug: 'deimos',
		name: 'Deimos',
		kind: 'moon',
		parent: 'mars',
		tagline: 'The smaller, outer moon of Mars',
		summary:
			'Deimos is a small, dark moon of Mars. Its surface is smoother than Phobos because loose regolith fills many craters.',
		href: '/object/deimos',
		source: 'NASA Mars Moons Fact Sheet',
		color: '#9a8b78',
		texture: 'rock',
		facts: [
			{ label: 'Mean radius', value: '6.2 km' },
			{ label: 'Orbital period', value: '1.26 days' }
		],
		related: ['mars', 'phobos']
	},
	{
		slug: 'io',
		name: 'Io',
		kind: 'moon',
		parent: 'jupiter',
		tagline: 'The most volcanically active world known',
		summary:
			'Io is Jupiter’s innermost Galilean moon. Tidal heating drives intense volcanism that resurfaces the moon with sulfur-rich deposits.',
		href: '/object/io',
		source: 'NASA Jupiter Moons overview',
		color: '#e0c15a',
		texture: 'rock',
		facts: [
			{ label: 'Radius', value: '1,821.6 km' },
			{ label: 'Orbital period', value: '1.77 days' }
		],
		related: ['jupiter', 'europa', 'ganymede', 'callisto']
	},
	{
		slug: 'europa',
		name: 'Europa',
		kind: 'moon',
		parent: 'jupiter',
		tagline: 'An icy moon with a likely subsurface ocean',
		summary:
			'Europa’s cracked ice shell is widely interpreted as covering a global ocean. That ocean is a major target for astrobiology, not a confirmed habitat.',
		href: '/object/europa',
		source: 'NASA Europa overview',
		color: '#d9c7a4',
		texture: 'ice',
		facts: [
			{ label: 'Radius', value: '1,560.8 km' },
			{ label: 'Orbital period', value: '3.55 days' }
		],
		related: ['jupiter', 'io', 'ganymede']
	},
	{
		slug: 'ganymede',
		name: 'Ganymede',
		kind: 'moon',
		parent: 'jupiter',
		tagline: 'The largest moon in the Solar System',
		summary:
			'Ganymede is larger than Mercury and is the only moon known to generate its own magnetic field.',
		href: '/object/ganymede',
		source: 'NASA Ganymede overview',
		color: '#b7b1a6',
		texture: 'moon',
		facts: [
			{ label: 'Radius', value: '2,634.1 km' },
			{ label: 'Orbital period', value: '7.15 days' }
		],
		related: ['jupiter', 'callisto']
	},
	{
		slug: 'callisto',
		name: 'Callisto',
		kind: 'moon',
		parent: 'jupiter',
		tagline: 'A heavily cratered outer Galilean moon',
		summary:
			'Callisto’s ancient, cratered surface records impacts with little later resurfacing compared with Io or Europa.',
		href: '/object/callisto',
		source: 'NASA Callisto overview',
		color: '#8f877c',
		texture: 'moon',
		facts: [
			{ label: 'Radius', value: '2,410.3 km' },
			{ label: 'Orbital period', value: '16.7 days' }
		],
		related: ['jupiter', 'ganymede']
	},
	{
		slug: 'titan',
		name: 'Titan',
		kind: 'moon',
		parent: 'saturn',
		tagline: 'Saturn’s largest moon, wrapped in a thick atmosphere',
		summary:
			'Titan has a nitrogen-rich atmosphere and lakes of liquid methane and ethane. Its surface is hidden from visible-light cameras by haze.',
		href: '/object/titan',
		source: 'NASA Titan overview',
		color: '#d2a15a',
		texture: 'rock',
		facts: [
			{ label: 'Radius', value: '2,574.7 km' },
			{ label: 'Orbital period', value: '15.9 days' }
		],
		related: ['saturn', 'enceladus']
	},
	{
		slug: 'enceladus',
		name: 'Enceladus',
		kind: 'moon',
		parent: 'saturn',
		tagline: 'An icy moon that vents water-rich plumes',
		summary:
			'Enceladus ejects plumes of water ice and vapor from fractures near its south pole. Cassini sampled that material directly.',
		href: '/object/enceladus',
		source: 'NASA Enceladus overview',
		color: '#e8f4f7',
		texture: 'ice',
		facts: [
			{ label: 'Radius', value: '252.1 km' },
			{ label: 'Orbital period', value: '1.37 days' }
		],
		related: ['saturn', 'titan']
	},
	{
		slug: 'triton',
		name: 'Triton',
		kind: 'moon',
		parent: 'neptune',
		tagline: 'Neptune’s large moon on a retrograde orbit',
		summary:
			'Triton orbits Neptune opposite the planet’s rotation, which is evidence that it was likely captured. Voyager 2 observed active geysers.',
		href: '/object/triton',
		source: 'NASA Triton overview',
		color: '#c9d4c4',
		texture: 'ice',
		facts: [
			{ label: 'Radius', value: '1,353.4 km' },
			{ label: 'Orbital period', value: '5.88 days retrograde' }
		],
		related: ['neptune']
	}
];

export function getMoon(slug: string): AtlasObject | undefined {
	return MOONS.find((moon) => moon.slug === slug);
}

export interface UniverseScale {
	id: string;
	title: string;
	meters: number;
	unitLabel: string;
	summary: string;
	comparison: string;
	compressionNote: string;
}

export const UNIVERSE_SCALES: UniverseScale[] = [
	{
		id: 'human',
		title: 'Human scale',
		meters: 1.7,
		unitLabel: 'meters',
		summary:
			'A person is the first ruler. Everything later is measured against this familiar height.',
		comparison: 'About 1.7 meters tall.',
		compressionNote: 'This view is life-size. No astronomical compression is applied.'
	},
	{
		id: 'earth',
		title: 'Earth',
		meters: 12_742_000,
		unitLabel: 'kilometers',
		summary:
			'Earth’s diameter is about 12,742 km. Continents and oceans fill a sphere, not a disk.',
		comparison: 'Earth is roughly 7.5 million times a person’s height.',
		compressionNote: 'The globe is drawn large enough to read. Surface detail is procedural.'
	},
	{
		id: 'moon',
		title: 'Moon',
		meters: 384_400_000,
		unitLabel: 'kilometers',
		summary:
			'The Moon orbits about 384,400 km from Earth, a distance light crosses in 1.3 seconds.',
		comparison: 'About 30 Earth diameters fit between Earth and the Moon.',
		compressionNote:
			'Earth and Moon sizes are enlarged relative to their separation so both remain visible.'
	},
	{
		id: 'solar-system',
		title: 'Solar System',
		meters: 9.0e12,
		unitLabel: 'astronomical units',
		summary: 'Neptune orbits near 30 AU. The planetary system is mostly empty space.',
		comparison: 'Sunlight needs about 4 hours to reach Neptune.',
		compressionNote:
			'Planet sizes and orbital radii cannot be shown truthfully together. Distances are compressed.'
	},
	{
		id: 'nearby-stars',
		title: 'Nearby stars',
		meters: 4.0e16,
		unitLabel: 'light-years',
		summary:
			'Proxima Centauri is about 4.24 light-years away. The Solar System becomes a faint point.',
		comparison: 'One light-year is about 63,241 AU.',
		compressionNote:
			'Star markers show direction and order of distance, not a walkable neighborhood.'
	},
	{
		id: 'milky-way',
		title: 'Milky Way',
		meters: 9.5e20,
		unitLabel: 'light-years',
		summary: 'The Milky Way is roughly 100,000 light-years across. The Sun sits in a spiral arm.',
		comparison: 'Light takes about 100,000 years to cross the galactic disk.',
		compressionNote:
			'The galaxy is a procedural disk of particles, not a catalog of individual stars.'
	},
	{
		id: 'local-group',
		title: 'Local Group',
		meters: 9.5e22,
		unitLabel: 'million light-years',
		summary: 'The Local Group includes the Milky Way, Andromeda, and dozens of smaller galaxies.',
		comparison: 'Andromeda is about 2.5 million light-years away.',
		compressionNote:
			'Galaxy markers are schematic. Individual stars are no longer meaningful at this scale.'
	},
	{
		id: 'clusters',
		title: 'Galaxy clusters',
		meters: 3.0e24,
		unitLabel: 'million light-years',
		summary: 'Clusters bind hundreds or thousands of galaxies with gravity and hot gas.',
		comparison: 'The Virgo Cluster is about 50–60 million light-years away.',
		compressionNote:
			'Cluster structure is illustrative. COSMOS does not plot a live redshift survey here.'
	},
	{
		id: 'observable',
		title: 'Observable universe',
		meters: 8.8e26,
		unitLabel: 'billion light-years',
		summary:
			'The observable universe is about 93 billion light-years across because space has expanded while light traveled.',
		comparison: 'The cosmic microwave background is the oldest light we can see.',
		compressionNote:
			'This final view is a logarithmic map of scale, not a physically proportional room of galaxies.'
	}
];

export function getUniverseScale(id: string): UniverseScale | undefined {
	return UNIVERSE_SCALES.find((scale) => scale.id === id);
}

export function formatMeters(meters: number): string {
	if (meters < 1000) return `${meters.toFixed(1)} m`;
	if (meters < 1e9) return `${(meters / 1000).toExponential(2)} km`;
	if (meters < 1.5e11) return `${(meters / 1.496e11).toFixed(2)} AU`;
	const lightYears = meters / 9.4607304725808e15;
	if (lightYears < 1e6) return `${lightYears.toFixed(2)} ly`;
	if (lightYears < 1e9) return `${(lightYears / 1e6).toFixed(2)} million ly`;
	return `${(lightYears / 1e9).toFixed(2)} billion ly`;
}

export function log10Meters(meters: number): number {
	return Math.log10(meters);
}

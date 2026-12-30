import type { Phenomenon } from '#lib/types/models.js';

export const PHENOMENA: Phenomenon[] = [
	{
		slug: 'black-hole',
		name: 'Black hole',
		tagline: 'A compact object whose escape speed exceeds light',
		summary:
			'A black hole is described by mass, spin, and charge. Light cannot escape from within the event horizon. The glowing disk in this simulator is infalling material, not the hole itself.',
		modelNote:
			'The educational model uses a dark horizon, a photon-ring suggestion, and a simplified accretion disk. It is not a general-relativistic ray-traced image.',
		artNote:
			'Colors, disk thickness, and lensing strength are exaggerated so the structure remains visible on a desktop or phone screen.',
		source: 'NASA black hole overview; Event Horizon Telescope public explainers'
	},
	{
		slug: 'supernova',
		name: 'Supernova',
		tagline: 'A stellar explosion that briefly outshines a galaxy',
		summary:
			'Core-collapse supernovae occur when a massive star can no longer support itself. The expanding debris enriches surrounding gas with heavy elements.',
		modelNote:
			'The simulator shows a flash, an expanding shell, and a fading remnant. Timing is slowed and scaled for teaching, not a hydrodynamic calculation.',
		artNote:
			'The color sequence is artistic. Real supernova spectra and light curves vary by explosion type.',
		source: 'NASA supernova overview'
	},
	{
		slug: 'neutron-star',
		name: 'Neutron star',
		tagline: 'A city-sized remnant denser than an atomic nucleus',
		summary:
			'Neutron stars form from collapsed stellar cores. Rapidly rotating, magnetized neutron stars can appear as pulsars when their beams sweep past Earth.',
		modelNote:
			'The model shows a compact star and two radiation beams. Beam geometry and spin are adjustable teaching controls.',
		artNote:
			'The star is drawn larger than true scale relative to its beams so the object remains visible.',
		source: 'NASA neutron star and pulsar overviews'
	},
	{
		slug: 'gravitational-lensing',
		name: 'Gravitational lensing',
		tagline: 'Mass bends the path of light',
		summary:
			'Massive objects curve spacetime and deflect light. Strong lensing can produce arcs, multiple images, or an Einstein ring.',
		modelNote:
			'Background sources are displaced by a simplified radial deflection. This is a teaching diagram, not a lens-mass reconstruction.',
		artNote:
			'The background field is procedural. Alignment and mass are exaggerated to make the ring easy to see.',
		source: 'NASA gravitational lensing overview'
	}
];

export function getPhenomenon(slug: string): Phenomenon | undefined {
	return PHENOMENA.find((item) => item.slug === slug);
}

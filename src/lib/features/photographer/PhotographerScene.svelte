<script lang="ts">
	import { T } from '@threlte/core';
	import Starfield from '#lib/engine/environments/Starfield.svelte';
	import CinematicCamera from '#lib/engine/camera/CinematicCamera.svelte';
	import CelestialBody from '#lib/engine/objects/CelestialBody.svelte';
	import { getBody } from '#lib/constants/planets.js';
	import { preferences, reducedMotionEnabled } from '#lib/stores/preferences.svelte.js';

	let {
		slug = 'earth',
		preset = 'studio',
		distance = 5.4,
		yaw = 0
	}: {
		slug?: string;
		preset?: 'studio' | 'rim' | 'night';
		distance?: number;
		yaw?: number;
	} = $props();

	const reduced = $derived(reducedMotionEnabled());
	const body = $derived(getBody(slug) ?? getBody('earth'));
	const light = $derived(
		preset === 'rim'
			? { position: [-4, 1, -2] as [number, number, number], intensity: 22, color: '#9ecbff' }
			: preset === 'night'
				? { position: [2, 1, 3] as [number, number, number], intensity: 6, color: '#6f86b8' }
				: { position: [4, 2, 4] as [number, number, number], intensity: 18, color: '#fff1d0' }
	);
	const camera = $derived.by((): [number, number, number] => {
		const angle = (yaw * Math.PI) / 180;
		return [Math.sin(angle) * distance, 1.2, Math.cos(angle) * distance];
	});
</script>

<CinematicCamera position={camera} target={[0, 0, 0]} reducedMotion={reduced} />
<T.AmbientLight intensity={preset === 'night' ? 0.08 : 0.18} />
<T.PointLight position={light.position} intensity={light.intensity} color={light.color} />
<Starfield quality={preferences.quality} reducedMotion={reduced} />
{#if body}
	<CelestialBody {body} radius={1.7} reducedMotion={reduced} />
{/if}

<script lang="ts">
	import { T } from '@threlte/core';
	import Starfield from '#lib/engine/environments/Starfield.svelte';
	import AsteroidBelt from '#lib/engine/environments/AsteroidBelt.svelte';
	import CelestialBody from '#lib/engine/objects/CelestialBody.svelte';
	import OrbitPath from '#lib/engine/objects/OrbitPath.svelte';
	import CinematicCamera from '#lib/engine/camera/CinematicCamera.svelte';
	import OrbitingPlanet from '#lib/features/solar-system/OrbitingPlanet.svelte';
	import { PLANETS, getBody } from '#lib/constants/planets.js';
	import { bodyRadius, orbitRadius } from '#lib/features/solar-system/scale.js';
	import { solarFollow } from '#lib/features/solar-system/follow.js';
	import type { ScaleMode } from '#lib/types/models.js';
	import { preferences, reducedMotionEnabled } from '#lib/stores/preferences.svelte.js';

	let {
		selected,
		playing,
		speed,
		mode,
		onselect
	}: {
		selected: string;
		playing: boolean;
		speed: number;
		mode: ScaleMode;
		onselect: (slug: string) => void;
	} = $props();

	const sun = getBody('sun')!;
	const reduced = $derived(reducedMotionEnabled());
	const followSelection = $derived(selected !== 'system' && selected !== 'sun');
	$effect(() => {
		if (!followSelection) solarFollow.active = false;
	});
</script>

<CinematicCamera
	position={[0, 14, 26]}
	target={[0, 0, 0]}
	reducedMotion={reduced}
	{followSelection}
/>
<T.AmbientLight intensity={0.16} />
<Starfield quality={preferences.quality} reducedMotion={reduced} />
<AsteroidBelt
	inner={orbitRadius(getBody('mars')!, mode) + 1.4}
	outer={orbitRadius(getBody('jupiter')!, mode) - 1.2}
	quality={preferences.quality}
/>
<CelestialBody
	body={sun}
	radius={bodyRadius(sun, mode)}
	reducedMotion={reduced}
	onclick={() => onselect('sun')}
/>
{#each PLANETS as planet (planet.slug)}
	<OrbitPath radius={orbitRadius(planet, mode)} />
	<OrbitingPlanet
		body={planet}
		{mode}
		{playing}
		{speed}
		reducedMotion={reduced}
		selected={selected === planet.slug}
		{onselect}
	/>
{/each}

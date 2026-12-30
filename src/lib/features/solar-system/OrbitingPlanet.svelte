<script lang="ts">
	import { T, useTask } from '@threlte/core';
	import CelestialBody from '#lib/engine/objects/CelestialBody.svelte';
	import type { PlanetFacts, ScaleMode } from '#lib/types/models.js';
	import { bodyRadius, orbitRadius, orbitSpeed } from '#lib/features/solar-system/scale.js';
	import { solarFollow } from '#lib/features/solar-system/follow.js';
	import { getProceduralTexture } from '#lib/engine/objects/textures.js';

	let {
		body,
		mode,
		playing,
		speed,
		reducedMotion,
		selected,
		onselect
	}: {
		body: PlanetFacts;
		mode: ScaleMode;
		playing: boolean;
		speed: number;
		reducedMotion: boolean;
		selected: boolean;
		onselect: (slug: string) => void;
	} = $props();

	let angle = $state(Math.random() * Math.PI * 2);
	const radius = $derived(orbitRadius(body, mode));
	const size = $derived(bodyRadius(body, mode) * (selected ? 1.12 : 1));
	const position = $derived<[number, number, number]>([
		Math.cos(angle) * radius,
		0,
		Math.sin(angle) * radius
	]);

	useTask((delta) => {
		if (playing && !reducedMotion) {
			angle += delta * speed * orbitSpeed(body);
		}
		if (selected) {
			solarFollow.x = position[0];
			solarFollow.y = position[1];
			solarFollow.z = position[2];
			solarFollow.active = true;
		}
	});

	const moonMap = $derived(
		typeof document === 'undefined' ? undefined : getProceduralTexture('moon')
	);
</script>

<CelestialBody
	{body}
	radius={size}
	{position}
	{reducedMotion}
	onclick={() => onselect(body.slug)}
/>
{#if selected}
	<T.Mesh {position}>
		<T.SphereGeometry args={[size * 1.18, 24, 24]} />
		<T.MeshBasicMaterial color="#35d9f2" transparent opacity={0.12} />
	</T.Mesh>
{/if}
{#if body.slug === 'earth'}
	<T.Mesh position={[position[0] + size * 2.1, position[1] + 0.15, position[2]]}>
		<T.SphereGeometry args={[size * 0.27, 24, 24]} />
		<T.MeshStandardMaterial map={moonMap} roughness={0.9} />
	</T.Mesh>
{/if}

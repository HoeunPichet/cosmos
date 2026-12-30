<script lang="ts">
	import { T, useTask } from '@threlte/core';
	import type { PlanetFacts } from '#lib/types/models.js';
	import { getProceduralTexture, getRingTexture } from '#lib/engine/objects/textures.js';
	import { Mesh } from 'three';

	let {
		body,
		radius,
		position = [0, 0, 0],
		spin = true,
		reducedMotion = false,
		onclick
	}: {
		body: PlanetFacts;
		radius: number;
		position?: [number, number, number];
		spin?: boolean;
		reducedMotion?: boolean;
		onclick?: () => void;
	} = $props();

	let mesh = $state<Mesh | undefined>();
	const map = $derived(
		typeof document === 'undefined' ? undefined : getProceduralTexture(body.texture)
	);
	const ringMap = $derived(typeof document === 'undefined' ? undefined : getRingTexture());

	useTask((delta) => {
		if (!mesh || !spin || reducedMotion) return;
		mesh.rotation.y += delta * (body.kind === 'star' ? 0.08 : 0.25);
	});
</script>

<T.Group {position}>
	<T.Mesh
		bind:ref={mesh}
		onclick={(event: { stopPropagation: () => void }) => {
			event.stopPropagation();
			onclick?.();
		}}
	>
		<T.SphereGeometry args={[radius, 48, 48]} />
		{#if body.kind === 'star'}
			<T.MeshBasicMaterial {map} color={body.color} />
		{:else}
			<T.MeshStandardMaterial {map} roughness={0.72} metalness={0.05} />
		{/if}
	</T.Mesh>
	{#if body.hasRings}
		<T.Mesh rotation.x={Math.PI / 2.4}>
			<T.RingGeometry args={[radius * 1.4, radius * (body.slug === 'saturn' ? 2.3 : 1.8), 64]} />
			<T.MeshBasicMaterial map={ringMap} transparent opacity={0.85} side={2} depthWrite={false} />
		</T.Mesh>
	{/if}
	{#if body.kind === 'star'}
		<T.PointLight color="#ffd7a1" intensity={80} distance={120} decay={1.6} />
	{/if}
</T.Group>

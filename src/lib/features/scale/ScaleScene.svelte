<script lang="ts">
	import { T } from '@threlte/core';
	import Starfield from '#lib/engine/environments/Starfield.svelte';
	import CinematicCamera from '#lib/engine/camera/CinematicCamera.svelte';
	import CelestialBody from '#lib/engine/objects/CelestialBody.svelte';
	import { getBody } from '#lib/constants/planets.js';
	import { preferences, reducedMotionEnabled } from '#lib/stores/preferences.svelte.js';
	import { BufferAttribute, BufferGeometry, Color } from 'three';

	let { scaleId }: { scaleId: string } = $props();
	const reduced = $derived(reducedMotionEnabled());
	const earth = getBody('earth');

	const camera = $derived.by(
		(): { position: [number, number, number]; target: [number, number, number] } => {
			if (scaleId === 'human') return { position: [0, 0.6, 3.2], target: [0, 0.4, 0] };
			if (scaleId === 'earth') return { position: [0, 1.4, 5.2], target: [0, 0, 0] };
			if (scaleId === 'moon') return { position: [0, 2.2, 8], target: [0, 0, 0] };
			if (scaleId === 'solar-system') return { position: [0, 10, 18], target: [0, 0, 0] };
			if (scaleId === 'nearby-stars') return { position: [0, 4, 14], target: [0, 0, 0] };
			if (scaleId === 'milky-way') return { position: [0, 16, 28], target: [0, 0, 0] };
			if (scaleId === 'local-group') return { position: [0, 12, 26], target: [0, 0, 0] };
			if (scaleId === 'clusters') return { position: [0, 14, 30], target: [0, 0, 0] };
			return { position: [0, 10, 26], target: [0, 0, 0] };
		}
	);

	function makeField(kind: string): BufferGeometry {
		const count =
			kind === 'nearby-stars'
				? 48
				: kind === 'milky-way'
					? preferences.quality === 'low'
						? 900
						: 2400
					: kind === 'observable'
						? 1800
						: 700;
		const geo = new BufferGeometry();
		const positions = new Float32Array(count * 3);
		const colors = new Float32Array(count * 3);
		const color = new Color('#d7e6ff');
		for (let i = 0; i < count; i += 1) {
			if (kind === 'nearby-stars') {
				const radius = 2.4 + (i % 12) * 0.7;
				const theta = (i / count) * Math.PI * 2;
				positions[i * 3] = Math.cos(theta) * radius;
				positions[i * 3 + 1] = ((i % 5) - 2) * 0.35;
				positions[i * 3 + 2] = Math.sin(theta) * radius;
			} else if (kind === 'milky-way') {
				const radius = Math.random() ** 0.55 * 16;
				const theta = Math.random() * Math.PI * 2;
				positions[i * 3] = Math.cos(theta) * radius;
				positions[i * 3 + 1] = (Math.random() - 0.5) * (1.2 + radius * 0.04);
				positions[i * 3 + 2] = Math.sin(theta) * radius;
			} else if (kind === 'local-group' || kind === 'clusters') {
				const hubs = kind === 'local-group' ? 5 : 11;
				const hub = i % hubs;
				const hubAngle = (hub / hubs) * Math.PI * 2;
				const hubRadius = kind === 'local-group' ? 6 + (hub % 3) : 8 + (hub % 4) * 1.4;
				positions[i * 3] = Math.cos(hubAngle) * hubRadius + (Math.random() - 0.5) * 1.8;
				positions[i * 3 + 1] = (Math.random() - 0.5) * 1.6;
				positions[i * 3 + 2] = Math.sin(hubAngle) * hubRadius + (Math.random() - 0.5) * 1.8;
			} else {
				positions[i * 3] = (Math.random() - 0.5) * 28;
				positions[i * 3 + 1] = (Math.random() - 0.5) * 16;
				positions[i * 3 + 2] = (Math.random() - 0.5) * 28;
			}
			colors[i * 3] = color.r;
			colors[i * 3 + 1] = color.g;
			colors[i * 3 + 2] = color.b;
		}
		geo.setAttribute('position', new BufferAttribute(positions, 3));
		geo.setAttribute('color', new BufferAttribute(colors, 3));
		return geo;
	}

	const field = $derived(makeField(scaleId));
	const pointSize = $derived(
		scaleId === 'nearby-stars' ? 0.28 : scaleId === 'observable' ? 0.07 : 0.12
	);
</script>

<CinematicCamera position={camera.position} target={camera.target} reducedMotion={reduced} />
<T.AmbientLight intensity={0.2} />
<T.PointLight position={[4, 3, 4]} intensity={16} />
<Starfield quality={preferences.quality} reducedMotion={reduced} />

{#if scaleId === 'human'}
	<T.Mesh position={[0, 0.85, 0]}>
		<T.CapsuleGeometry args={[0.28, 0.9, 6, 12]} />
		<T.MeshStandardMaterial color="#d7c4b0" />
	</T.Mesh>
{:else if (scaleId === 'earth' || scaleId === 'moon') && earth}
	<CelestialBody body={earth} radius={1.6} reducedMotion={reduced} />
	{#if scaleId === 'moon'}
		<T.Mesh position={[4.2, 0.2, 0]}>
			<T.SphereGeometry args={[0.44, 32, 32]} />
			<T.MeshStandardMaterial color="#c5c2bb" />
		</T.Mesh>
	{/if}
{:else if scaleId === 'solar-system'}
	<T.Mesh>
		<T.SphereGeometry args={[0.7, 32, 32]} />
		<T.MeshBasicMaterial color="#ffcc66" />
	</T.Mesh>
	{#each [2.2, 3.1, 4.1, 5.3, 7.2, 9.1, 11.2, 13.2] as radius, index (radius)}
		<T.Mesh position={[radius, 0, 0]}>
			<T.SphereGeometry args={[0.16 + index * 0.03, 16, 16]} />
			<T.MeshStandardMaterial color={index === 2 ? '#3d7cff' : '#c9b8a0'} />
		</T.Mesh>
	{/each}
{:else}
	<T.Points geometry={field}>
		<T.PointsMaterial size={pointSize} vertexColors sizeAttenuation />
	</T.Points>
{/if}

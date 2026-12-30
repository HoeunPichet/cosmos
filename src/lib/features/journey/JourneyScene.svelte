<script lang="ts">
	import { T, useTask } from '@threlte/core';
	import Starfield from '#lib/engine/environments/Starfield.svelte';
	import CelestialBody from '#lib/engine/objects/CelestialBody.svelte';
	import OrbitPath from '#lib/engine/objects/OrbitPath.svelte';
	import CinematicCamera from '#lib/engine/camera/CinematicCamera.svelte';
	import { PLANETS, getBody } from '#lib/constants/planets.js';
	import { preferences, reducedMotionEnabled } from '#lib/stores/preferences.svelte.js';
	import { BufferAttribute, BufferGeometry, Color } from 'three';

	let { stop }: { stop: string } = $props();
	const reduced = $derived(reducedMotionEnabled());
	const earth = getBody('earth')!;
	let spin = $state(0);

	useTask((delta) => {
		if (reduced) return;
		spin += delta * 0.05;
	});

	const camera = $derived.by(
		(): { position: [number, number, number]; target: [number, number, number] } => {
			if (stop === 'earth') return { position: [0, 1.2, 5.4], target: [0, 0, 0] };
			if (stop === 'inner-system') return { position: [0, 10, 18], target: [0, 0, 0] };
			if (stop === 'outer-system') return { position: [0, 18, 34], target: [0, 0, 0] };
			if (stop === 'heliosphere') return { position: [0, 28, 62], target: [0, 0, 0] };
			if (stop === 'milky-way') return { position: [0, 22, 48], target: [0, 0, 0] };
			return { position: [0, 8, 28], target: [0, 0, 0] };
		}
	);

	const galaxy = $derived.by(() => {
		const count = preferences.quality === 'low' ? 2500 : 7000;
		const geo = new BufferGeometry();
		const positions = new Float32Array(count * 3);
		const colors = new Float32Array(count * 3);
		const color = new Color();
		for (let i = 0; i < count; i += 1) {
			const arm = i % 4;
			const radius = Math.random() ** 0.6 * 28;
			const theta = radius * 0.35 + arm * (Math.PI / 2) + (Math.random() - 0.5) * 0.4;
			positions[i * 3] = Math.cos(theta) * radius;
			positions[i * 3 + 1] = (Math.random() - 0.5) * (1.8 - radius * 0.03);
			positions[i * 3 + 2] = Math.sin(theta) * radius;
			color.set(Math.random() > 0.85 ? '#9adfff' : '#e8ecf5');
			colors[i * 3] = color.r;
			colors[i * 3 + 1] = color.g;
			colors[i * 3 + 2] = color.b;
		}
		geo.setAttribute('position', new BufferAttribute(positions, 3));
		geo.setAttribute('color', new BufferAttribute(colors, 3));
		return geo;
	});

	const journeyPlanets = $derived(
		PLANETS.filter((planet) => {
			if (stop === 'inner-system') return planet.distanceAu < 2;
			if (stop === 'outer-system') return planet.distanceAu >= 5;
			return true;
		}).map((planet, index) => {
			const radius =
				stop === 'heliosphere'
					? 4 + Math.log10(planet.distanceAu + 1) * 8
					: 3 + planet.distanceAu * (stop === 'outer-system' ? 0.9 : 2.2);
			return { planet, index, radius };
		})
	);

	const deepField = $derived.by(() => {
		const count = 18;
		return Array.from({ length: count }, (_, index) => ({
			position: [
				Math.sin(index * 2.1) * (8 + (index % 5) * 3),
				Math.cos(index * 1.4) * 6,
				-10 - (index % 7) * 3
			] as [number, number, number],
			scale: 0.6 + (index % 4) * 0.35,
			color: index % 2 === 0 ? '#9bb7ff' : '#f0d2a8'
		}));
	});
</script>

<CinematicCamera position={camera.position} target={camera.target} reducedMotion={reduced} />
<T.AmbientLight intensity={0.18} />
<Starfield quality={preferences.quality} reducedMotion={reduced} />

{#if stop === 'earth'}
	<T.DirectionalLight position={[4, 2, 3]} intensity={2} />
	<CelestialBody body={earth} radius={1.5} reducedMotion={reduced} />
	<T.Mesh>
		<T.SphereGeometry args={[1.56, 32, 32]} />
		<T.MeshBasicMaterial color="#7ad0ff" transparent opacity={0.05} />
	</T.Mesh>
{:else if stop === 'inner-system' || stop === 'outer-system' || stop === 'heliosphere'}
	<CelestialBody
		body={getBody('sun')!}
		radius={stop === 'heliosphere' ? 0.7 : 1.2}
		reducedMotion={reduced}
	/>
	{#each journeyPlanets as item (item.planet.slug)}
		<OrbitPath radius={item.radius} />
		<CelestialBody
			body={item.planet}
			radius={Math.max(0.22, Math.log10(item.planet.radiusKm) * 0.18)}
			position={[
				Math.cos(item.index + spin) * item.radius,
				0,
				Math.sin(item.index + spin) * item.radius
			]}
			reducedMotion={reduced}
		/>
	{/each}
	{#if stop === 'heliosphere'}
		<T.Mesh>
			<T.SphereGeometry args={[26, 32, 32]} />
			<T.MeshBasicMaterial color="#35d9f2" transparent opacity={0.05} wireframe />
		</T.Mesh>
	{/if}
{:else if stop === 'milky-way'}
	<T.Points geometry={galaxy} rotation.x={0.7}>
		<T.PointsMaterial size={0.12} vertexColors sizeAttenuation depthWrite={false} />
	</T.Points>
{:else}
	{#each deepField as galaxyItem, index (index)}
		<T.Mesh position={galaxyItem.position} scale={galaxyItem.scale} rotation.x={0.6}>
			<T.SphereGeometry args={[1, 16, 16]} />
			<T.MeshBasicMaterial color={galaxyItem.color} transparent opacity={0.35} />
		</T.Mesh>
	{/each}
{/if}

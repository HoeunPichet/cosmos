<script lang="ts">
	import { T, useTask } from '@threlte/core';
	import Starfield from '#lib/engine/environments/Starfield.svelte';
	import CinematicCamera from '#lib/engine/camera/CinematicCamera.svelte';
	import { preferences, reducedMotionEnabled } from '#lib/stores/preferences.svelte.js';
	import { BufferAttribute, BufferGeometry, Points } from 'three';

	let {
		slug,
		intensity = 1,
		playing = true
	}: {
		slug: string;
		intensity?: number;
		playing?: boolean;
	} = $props();

	const reduced = $derived(reducedMotionEnabled());
	let phase = $state(0);
	let lensPoints = $state<Points | undefined>();

	const background = $derived.by(() => {
		const count = 900;
		const geo = new BufferGeometry();
		const positions = new Float32Array(count * 3);
		for (let i = 0; i < count; i += 1) {
			positions[i * 3] = (Math.random() - 0.5) * 18;
			positions[i * 3 + 1] = (Math.random() - 0.5) * 12;
			positions[i * 3 + 2] = -8 - Math.random() * 6;
		}
		geo.setAttribute('position', new BufferAttribute(positions, 3));
		geo.setAttribute('origin', new BufferAttribute(positions.slice(), 3));
		return geo;
	});

	useTask((delta) => {
		if (!playing || reduced) return;
		phase += delta * intensity;
		if (slug !== 'gravitational-lensing' || !lensPoints) return;
		const positions = lensPoints.geometry.getAttribute('position');
		const origin = lensPoints.geometry.getAttribute('origin');
		const mass = 1.4 * intensity;
		for (let i = 0; i < positions.count; i += 1) {
			const x = origin.getX(i);
			const y = origin.getY(i);
			const r2 = x * x + y * y + 0.35;
			const deflect = mass / r2;
			positions.setX(i, x + x * deflect * 0.18);
			positions.setY(i, y + y * deflect * 0.18);
		}
		positions.needsUpdate = true;
	});
</script>

<CinematicCamera position={[0, 1.4, 8]} target={[0, 0, 0]} reducedMotion={reduced} />
<T.AmbientLight intensity={0.2} />
<Starfield quality={preferences.quality} reducedMotion={reduced} />

{#if slug === 'black-hole'}
	<T.Mesh>
		<T.SphereGeometry args={[0.85, 48, 48]} />
		<T.MeshBasicMaterial color="#05060a" />
	</T.Mesh>
	<T.Mesh rotation.x={Math.PI / 2.3}>
		<T.TorusGeometry args={[1.7, 0.28 * intensity, 16, 80]} />
		<T.MeshBasicMaterial color="#ffb15a" />
	</T.Mesh>
	<T.Mesh rotation.x={Math.PI / 2.3}>
		<T.TorusGeometry args={[2.3, 0.08, 12, 80]} />
		<T.MeshBasicMaterial color="#9065ff" transparent opacity={0.7} />
	</T.Mesh>
	<T.PointLight color="#ffb15a" intensity={18} distance={16} />
{:else if slug === 'supernova'}
	<T.Mesh scale={0.6 + (phase % 4) * 0.55}>
		<T.SphereGeometry args={[1, 32, 32]} />
		<T.MeshBasicMaterial
			color="#ffd27a"
			transparent
			opacity={Math.max(0.12, 0.8 - (phase % 4) * 0.16)}
		/>
	</T.Mesh>
	<T.Mesh scale={1.1 + (phase % 4) * 0.7}>
		<T.SphereGeometry args={[1, 24, 24]} />
		<T.MeshBasicMaterial color="#ff6b8a" transparent opacity={0.18} wireframe />
	</T.Mesh>
{:else if slug === 'neutron-star'}
	<T.Mesh>
		<T.SphereGeometry args={[0.38, 32, 32]} />
		<T.MeshBasicMaterial color="#d7f6ff" />
	</T.Mesh>
	<T.Group rotation.z={phase * 1.8}>
		<T.Mesh position={[0, 1.8, 0]}>
			<T.ConeGeometry args={[0.28, 3.2, 16]} />
			<T.MeshBasicMaterial color="#35d9f2" transparent opacity={0.35} />
		</T.Mesh>
		<T.Mesh position={[0, -1.8, 0]} rotation.z={Math.PI}>
			<T.ConeGeometry args={[0.28, 3.2, 16]} />
			<T.MeshBasicMaterial color="#35d9f2" transparent opacity={0.35} />
		</T.Mesh>
	</T.Group>
{:else}
	<T.Points bind:ref={lensPoints} geometry={background}>
		<T.PointsMaterial color="#e8ecf5" size={0.08} sizeAttenuation />
	</T.Points>
	<T.Mesh>
		<T.SphereGeometry args={[0.42, 24, 24]} />
		<T.MeshBasicMaterial color="#101522" />
	</T.Mesh>
	<T.Mesh>
		<T.TorusGeometry args={[1.15 * intensity, 0.03, 8, 64]} />
		<T.MeshBasicMaterial color="#35d9f2" />
	</T.Mesh>
{/if}

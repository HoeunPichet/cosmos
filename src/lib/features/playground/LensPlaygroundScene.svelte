<script lang="ts">
	import { T, useTask } from '@threlte/core';
	import Starfield from '#lib/engine/environments/Starfield.svelte';
	import CinematicCamera from '#lib/engine/camera/CinematicCamera.svelte';
	import { preferences, reducedMotionEnabled } from '#lib/stores/preferences.svelte.js';
	import { BufferAttribute, BufferGeometry, Points } from 'three';

	let { mass = 1.2, alignment = 0 }: { mass?: number; alignment?: number } = $props();
	let lensPoints = $state<Points | undefined>();

	const background = $derived.by(() => {
		const count = 1000;
		const geo = new BufferGeometry();
		const positions = new Float32Array(count * 3);
		for (let i = 0; i < count; i += 1) {
			positions[i * 3] = (Math.random() - 0.5) * 16;
			positions[i * 3 + 1] = (Math.random() - 0.5) * 10;
			positions[i * 3 + 2] = -8;
		}
		geo.setAttribute('position', new BufferAttribute(positions, 3));
		geo.setAttribute('origin', new BufferAttribute(positions.slice(), 3));
		return geo;
	});

	useTask(() => {
		if (!lensPoints) return;
		const positions = lensPoints.geometry.getAttribute('position');
		const origin = lensPoints.geometry.getAttribute('origin');
		const key = `${mass}:${alignment}`;
		if (lensPoints.userData.key === key) return;
		lensPoints.userData.key = key;
		for (let i = 0; i < positions.count; i += 1) {
			const x = origin.getX(i) - alignment;
			const y = origin.getY(i);
			const r2 = x * x + y * y + 0.28;
			const deflect = mass / r2;
			positions.setX(i, origin.getX(i) + x * deflect * 0.16);
			positions.setY(i, y + y * deflect * 0.16);
		}
		positions.needsUpdate = true;
	});
</script>

<CinematicCamera position={[0, 0.4, 9]} target={[0, 0, 0]} reducedMotion={reducedMotionEnabled()} />
<T.AmbientLight intensity={0.2} />
<Starfield quality={preferences.quality} reducedMotion={reducedMotionEnabled()} />
<T.Points bind:ref={lensPoints} geometry={background}>
	<T.PointsMaterial size={0.06} color="#d7e6ff" sizeAttenuation />
</T.Points>
<T.Mesh>
	<T.SphereGeometry args={[0.35 + mass * 0.08, 32, 32]} />
	<T.MeshBasicMaterial color="#05060a" />
</T.Mesh>

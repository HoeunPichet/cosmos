<script lang="ts">
	import { T, useTask } from '@threlte/core';
	import Starfield from '#lib/engine/environments/Starfield.svelte';
	import CinematicCamera from '#lib/engine/camera/CinematicCamera.svelte';
	import { preferences, reducedMotionEnabled } from '#lib/stores/preferences.svelte.js';
	import type { OrbitRegime } from '#lib/science/playground.js';

	let {
		speedFactor = 1,
		distance = 3.2,
		regime = 'bound',
		playing = true
	}: {
		speedFactor?: number;
		distance?: number;
		regime?: OrbitRegime;
		playing?: boolean;
	} = $props();

	const reduced = $derived(reducedMotionEnabled());
	let angle = $state(0);
	let radius = $state(3.2);

	useTask((delta) => {
		if (!playing || reduced) return;
		if (regime === 'escape') {
			radius += delta * speedFactor * 0.8;
			angle += delta * 0.4;
		} else if (regime === 'impact') {
			radius = Math.max(0.7, radius - delta * 0.7);
			angle += delta * 1.4;
		} else {
			radius += (distance - radius) * 0.08;
			angle += delta * speedFactor * 0.7;
		}
	});
</script>

<CinematicCamera position={[0, 6, 10]} target={[0, 0, 0]} reducedMotion={reduced} />
<T.AmbientLight intensity={0.2} />
<T.PointLight intensity={20} color="#ffd27a" />
<Starfield quality={preferences.quality} reducedMotion={reduced} />
<T.Mesh>
	<T.SphereGeometry args={[0.7, 32, 32]} />
	<T.MeshBasicMaterial color="#ffcc66" />
</T.Mesh>
<T.Mesh rotation.x={Math.PI / 2}>
	<T.RingGeometry args={[distance - 0.02, distance + 0.02, 64]} />
	<T.MeshBasicMaterial color="#35d9f2" transparent opacity={0.35} side={2} />
</T.Mesh>
<T.Mesh position={[Math.cos(angle) * radius, 0, Math.sin(angle) * radius]}>
	<T.SphereGeometry args={[0.22, 24, 24]} />
	<T.MeshStandardMaterial color="#3d7cff" />
</T.Mesh>

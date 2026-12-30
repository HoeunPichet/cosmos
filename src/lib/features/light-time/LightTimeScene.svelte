<script lang="ts">
	import { T, useTask } from '@threlte/core';
	import Starfield from '#lib/engine/environments/Starfield.svelte';
	import CinematicCamera from '#lib/engine/camera/CinematicCamera.svelte';
	import { preferences, reducedMotionEnabled } from '#lib/stores/preferences.svelte.js';

	let {
		progress = 0,
		playing = true,
		sourceKind = 'star'
	}: {
		progress?: number;
		playing?: boolean;
		sourceKind?: string;
	} = $props();
	const reduced = $derived(reducedMotionEnabled());
	let pulse = $state(0);

	useTask((delta) => {
		if (!playing || reduced) return;
		pulse = (pulse + delta * 0.28) % 1;
	});

	const travel = $derived(playing && !reduced ? pulse : progress);
	const photonX = $derived(6 - travel * 12);
	const sourceRadius = $derived(
		sourceKind === 'cmb'
			? 1.8
			: sourceKind === 'galaxy'
				? 1.45
				: sourceKind === 'planet'
					? 0.85
					: 1.15
	);
	const sourceColor = $derived(
		sourceKind === 'cmb' ? '#9ecbff' : sourceKind === 'galaxy' ? '#c9b8ff' : '#ffb15a'
	);
</script>

<CinematicCamera position={[0, 2.4, 10]} target={[0, 0, 0]} reducedMotion={reduced} />
<T.AmbientLight intensity={0.25} />
<T.PointLight position={[6, 2, 2]} intensity={18} color="#ffd27a" />
<Starfield quality={preferences.quality} reducedMotion={reduced} />

<T.Mesh position={[-6, 0, 0]}>
	<T.SphereGeometry args={[0.7, 32, 32]} />
	<T.MeshStandardMaterial color="#3d7cff" roughness={0.6} />
</T.Mesh>
<T.Mesh position={[6, 0, 0]}>
	<T.SphereGeometry args={[sourceRadius, 32, 32]} />
	<T.MeshStandardMaterial color={sourceColor} emissive={sourceColor} emissiveIntensity={0.55} />
</T.Mesh>
<T.Mesh position={[photonX, 0.15, 0]}>
	<T.SphereGeometry args={[0.12, 16, 16]} />
	<T.MeshBasicMaterial color="#e8ecf5" />
</T.Mesh>
<T.Mesh rotation.z={Math.PI / 2} position={[0, 0, 0]}>
	<T.CylinderGeometry args={[0.015, 0.015, 12, 8]} />
	<T.MeshBasicMaterial color="#35d9f2" transparent opacity={0.45} />
</T.Mesh>

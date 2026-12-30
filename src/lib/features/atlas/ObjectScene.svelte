<script lang="ts">
	import { T, useTask } from '@threlte/core';
	import Starfield from '#lib/engine/environments/Starfield.svelte';
	import CinematicCamera from '#lib/engine/camera/CinematicCamera.svelte';
	import { getProceduralTexture } from '#lib/engine/objects/textures.js';
	import type { AtlasObject } from '#lib/types/models.js';
	import { preferences, reducedMotionEnabled } from '#lib/stores/preferences.svelte.js';
	import { Mesh } from 'three';

	let { object }: { object: AtlasObject } = $props();
	const reduced = $derived(reducedMotionEnabled());
	const map = $derived(
		typeof document === 'undefined' ? undefined : getProceduralTexture(object.texture)
	);
	let mesh = $state<Mesh | undefined>();

	useTask((delta) => {
		if (!mesh || reduced) return;
		mesh.rotation.y += delta * 0.25;
	});
</script>

<CinematicCamera position={[0, 0.5, 4.6]} target={[0, 0, 0]} reducedMotion={reduced} />
<T.AmbientLight intensity={0.22} />
<T.DirectionalLight position={[4, 2, 3]} intensity={1.6} />
<Starfield quality={preferences.quality} reducedMotion={reduced} />
<T.Mesh bind:ref={mesh}>
	<T.SphereGeometry args={[1.3, 48, 48]} />
	<T.MeshStandardMaterial {map} color={object.color} roughness={0.78} />
</T.Mesh>

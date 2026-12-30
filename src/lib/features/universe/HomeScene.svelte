<script lang="ts">
	import { T } from '@threlte/core';
	import Starfield from '#lib/engine/environments/Starfield.svelte';
	import CelestialBody from '#lib/engine/objects/CelestialBody.svelte';
	import CinematicCamera from '#lib/engine/camera/CinematicCamera.svelte';
	import { getBody } from '#lib/constants/planets.js';
	import { preferences, reducedMotionEnabled } from '#lib/stores/preferences.svelte.js';

	const earth = getBody('earth')!;
	const reduced = $derived(reducedMotionEnabled());
</script>

<CinematicCamera position={[0, 1.4, 6.5]} target={[0, 0, 0]} reducedMotion={reduced} />
<T.AmbientLight intensity={0.22} />
<T.DirectionalLight position={[5, 2.4, 3.2]} intensity={2.1} />
<T.DirectionalLight position={[-4, -1, -2]} intensity={0.25} color="#6ea8ff" />
<Starfield quality={preferences.quality} reducedMotion={reduced} />
<CelestialBody body={earth} radius={1.35} reducedMotion={reduced} />
<T.Mesh>
	<T.SphereGeometry args={[1.4, 32, 32]} />
	<T.MeshBasicMaterial color="#7ad0ff" transparent opacity={0.045} />
</T.Mesh>

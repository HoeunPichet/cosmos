<script lang="ts">
	import { T } from '@threlte/core';
	import Starfield from '#lib/engine/environments/Starfield.svelte';
	import CelestialBody from '#lib/engine/objects/CelestialBody.svelte';
	import CinematicCamera from '#lib/engine/camera/CinematicCamera.svelte';
	import type { PlanetFacts } from '#lib/types/models.js';
	import { preferences, reducedMotionEnabled } from '#lib/stores/preferences.svelte.js';

	let { body }: { body: PlanetFacts } = $props();
	const reduced = $derived(reducedMotionEnabled());
</script>

<CinematicCamera position={[0, 0.6, 4.8]} target={[0, 0, 0]} reducedMotion={reduced} />
<T.AmbientLight intensity={0.2} />
<T.DirectionalLight position={[5, 2, 4]} intensity={1.6} />
<Starfield quality={preferences.quality} reducedMotion={reduced} />
<CelestialBody {body} radius={body.kind === 'star' ? 1.6 : 1.35} reducedMotion={reduced} />

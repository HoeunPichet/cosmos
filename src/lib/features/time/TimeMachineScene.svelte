<script lang="ts">
	import { T } from '@threlte/core';
	import Starfield from '#lib/engine/environments/Starfield.svelte';
	import OrbitPath from '#lib/engine/objects/OrbitPath.svelte';
	import CinematicCamera from '#lib/engine/camera/CinematicCamera.svelte';
	import CelestialBody from '#lib/engine/objects/CelestialBody.svelte';
	import { getBody } from '#lib/constants/planets.js';
	import type { HelioPosition } from '#lib/types/models.js';
	import { preferences, reducedMotionEnabled } from '#lib/stores/preferences.svelte.js';

	let { positions }: { positions: HelioPosition[] } = $props();
	const reduced = $derived(reducedMotionEnabled());
	const sun = getBody('sun')!;

	function sceneRadius(distanceAu: number): number {
		return 3 + Math.log10(distanceAu + 1) * 10;
	}

	const bodies = $derived(
		positions.flatMap((position) => {
			const body = getBody(position.slug);
			if (!body) return [];
			const radius = sceneRadius(position.distanceAu);
			const angle = Math.atan2(position.zAu, position.xAu);
			return [
				{
					body,
					radius,
					location: [Math.cos(angle) * radius, 0, Math.sin(angle) * radius] as [
						number,
						number,
						number
					]
				}
			];
		})
	);
</script>

<CinematicCamera position={[0, 16, 28]} target={[0, 0, 0]} reducedMotion={reduced} />
<T.AmbientLight intensity={0.18} />
<Starfield quality={preferences.quality} reducedMotion={reduced} />
<CelestialBody body={sun} radius={1.2} reducedMotion={reduced} />
{#each bodies as item (item.body.slug)}
	<OrbitPath radius={item.radius} />
	<CelestialBody
		body={item.body}
		radius={Math.max(0.2, Math.log10(item.body.radiusKm) * 0.16)}
		position={item.location}
		reducedMotion={reduced}
	/>
{/each}

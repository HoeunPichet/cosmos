<script lang="ts">
	import { T, useTask } from '@threlte/core';
	import { BufferAttribute, BufferGeometry, Color, Points } from 'three';
	import type { QualityTier } from '#lib/types/models.js';

	let {
		quality = 'medium',
		reducedMotion = false
	}: { quality?: QualityTier; reducedMotion?: boolean } = $props();

	const count = $derived(quality === 'high' ? 6000 : quality === 'medium' ? 3200 : 1400);

	let points = $state<Points | undefined>();

	const geometry = $derived.by(() => {
		const geo = new BufferGeometry();
		const positions = new Float32Array(count * 3);
		const colors = new Float32Array(count * 3);
		const color = new Color();
		for (let i = 0; i < count; i += 1) {
			const radius = 40 + Math.random() * 80;
			const theta = Math.random() * Math.PI * 2;
			const phi = Math.acos(2 * Math.random() - 1);
			positions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
			positions[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
			positions[i * 3 + 2] = radius * Math.cos(phi);
			color.set(Math.random() > 0.92 ? '#9adfff' : '#e8ecf5');
			colors[i * 3] = color.r;
			colors[i * 3 + 1] = color.g;
			colors[i * 3 + 2] = color.b;
		}
		geo.setAttribute('position', new BufferAttribute(positions, 3));
		geo.setAttribute('color', new BufferAttribute(colors, 3));
		return geo;
	});

	useTask((delta) => {
		if (!points || reducedMotion) return;
		points.rotation.y += delta * 0.008;
	});
</script>

<T.Points bind:ref={points} {geometry}>
	<T.PointsMaterial
		size={quality === 'low' ? 0.12 : 0.16}
		vertexColors
		sizeAttenuation
		depthWrite={false}
	/>
</T.Points>

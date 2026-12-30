<script lang="ts">
	import { T } from '@threlte/core';
	import { BufferAttribute, BufferGeometry, Color } from 'three';
	import type { QualityTier } from '#lib/types/models.js';

	let {
		inner = 12,
		outer = 15,
		quality = 'medium'
	}: { inner?: number; outer?: number; quality?: QualityTier } = $props();

	const count = $derived(quality === 'high' ? 1800 : quality === 'medium' ? 900 : 360);

	const geometry = $derived.by(() => {
		const geo = new BufferGeometry();
		const positions = new Float32Array(count * 3);
		const colors = new Float32Array(count * 3);
		const color = new Color('#cbb89a');
		for (let i = 0; i < count; i += 1) {
			const radius = inner + Math.random() * (outer - inner);
			const theta = Math.random() * Math.PI * 2;
			positions[i * 3] = Math.cos(theta) * radius;
			positions[i * 3 + 1] = (Math.random() - 0.5) * 0.35;
			positions[i * 3 + 2] = Math.sin(theta) * radius;
			colors[i * 3] = color.r;
			colors[i * 3 + 1] = color.g;
			colors[i * 3 + 2] = color.b;
		}
		geo.setAttribute('position', new BufferAttribute(positions, 3));
		geo.setAttribute('color', new BufferAttribute(colors, 3));
		return geo;
	});
</script>

<T.Points {geometry}>
	<T.PointsMaterial size={0.08} vertexColors sizeAttenuation depthWrite={false} />
</T.Points>

<script lang="ts">
	import { T } from '@threlte/core';
	import { BufferGeometry, Float32BufferAttribute } from 'three';

	let { radius, color = '#6f86b8' }: { radius: number; color?: string } = $props();

	const geometry = $derived.by(() => {
		const points: number[] = [];
		const segments = 128;
		for (let i = 0; i <= segments; i += 1) {
			const theta = (i / segments) * Math.PI * 2;
			points.push(Math.cos(theta) * radius, 0, Math.sin(theta) * radius);
		}
		const geo = new BufferGeometry();
		geo.setAttribute('position', new Float32BufferAttribute(points, 3));
		return geo;
	});
</script>

<T.Line {geometry}>
	<T.LineBasicMaterial {color} transparent opacity={0.35} />
</T.Line>

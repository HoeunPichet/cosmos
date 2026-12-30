<script lang="ts">
	import { T, useTask, useThrelte } from '@threlte/core';
	import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
	import { Vector3 } from 'three';
	import { solarFollow } from '#lib/features/solar-system/follow.js';

	let {
		position = [0, 8, 18],
		target = [0, 0, 0],
		reducedMotion = false,
		followSelection = false
	}: {
		position?: [number, number, number];
		target?: [number, number, number];
		reducedMotion?: boolean;
		followSelection?: boolean;
	} = $props();

	const { renderer, camera } = useThrelte();
	let controls = $state<OrbitControls | undefined>();
	const desiredPosition = new Vector3();
	const desiredTarget = new Vector3();
	let lastKey = '';
	let animating = true;

	useTask(() => {
		const cam = camera.current;
		if (!cam || !controls) return;
		const liveTarget: [number, number, number] =
			followSelection && solarFollow.active
				? [solarFollow.x, solarFollow.y, solarFollow.z]
				: target;
		const livePosition: [number, number, number] =
			followSelection && solarFollow.active
				? [solarFollow.x + 3.2, solarFollow.y + 2.4, solarFollow.z + 4.8]
				: position;
		const key = `${livePosition.join(',')}|${liveTarget.join(',')}`;
		if (key !== lastKey) {
			lastKey = key;
			animating = true;
		}
		if (!animating && !(followSelection && solarFollow.active)) {
			controls.update();
			return;
		}
		desiredPosition.set(livePosition[0], livePosition[1], livePosition[2]);
		desiredTarget.set(liveTarget[0], liveTarget[1], liveTarget[2]);
		const alpha = reducedMotion ? 1 : 0.08;
		cam.position.lerp(desiredPosition, alpha);
		controls.target.lerp(desiredTarget, alpha);
		controls.update();
		if (
			cam.position.distanceTo(desiredPosition) < 0.03 &&
			controls.target.distanceTo(desiredTarget) < 0.03
		) {
			animating = false;
		}
	});
</script>

<T.PerspectiveCamera makeDefault fov={42} {position}>
	{#snippet children({ ref })}
		<T
			is={OrbitControls}
			bind:ref={controls}
			args={[ref, renderer.domElement]}
			enableDamping={!reducedMotion}
			{target}
			maxDistance={220}
			minDistance={1.6}
		/>
	{/snippet}
</T.PerspectiveCamera>

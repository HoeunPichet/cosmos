<script lang="ts">
	import { browser } from '$app/env';
	import { onMount, type Snippet } from 'svelte';
	import { canUseWebGL } from '#lib/utils/webgl.js';
	import { preferences } from '#lib/stores/preferences.svelte.js';
	import { WebGLRenderer } from 'three';

	let {
		children,
		fallback
	}: {
		children: Snippet;
		fallback?: Snippet;
	} = $props();

	let ready = $state(false);
	let webgl = $state(true);
	let Canvas = $state<typeof import('@threlte/core').Canvas | null>(null);
	let lost = $state(false);
	let paused = $state(false);
	let fps = $state(0);
	let frames = 0;
	let lastFps = 0;

	onMount(() => {
		webgl = canUseWebGL();
		const onVisibility = () => {
			paused = document.hidden;
		};
		const onLost = (event: Event) => {
			event.preventDefault();
			lost = true;
		};
		const onRestored = () => {
			lost = false;
		};
		lastFps = performance.now();
		const tick = (now: number) => {
			frames += 1;
			if (now - lastFps >= 1000) {
				fps = frames;
				frames = 0;
				lastFps = now;
			}
			raf = requestAnimationFrame(tick);
		};
		let raf = requestAnimationFrame(tick);
		document.addEventListener('visibilitychange', onVisibility);
		window.addEventListener('webglcontextlost', onLost, true);
		window.addEventListener('webglcontextrestored', onRestored, true);

		if (webgl) {
			void import('@threlte/core').then((mod) => {
				Canvas = mod.Canvas;
				ready = true;
			});
		}

		return () => {
			cancelAnimationFrame(raf);
			document.removeEventListener('visibilitychange', onVisibility);
			window.removeEventListener('webglcontextlost', onLost, true);
			window.removeEventListener('webglcontextrestored', onRestored, true);
		};
	});

	const dpr = $derived<[number, number] | number>(
		preferences.quality === 'high' ? [1, 2] : preferences.quality === 'medium' ? [1, 1.5] : 1
	);
</script>

<div class="relative h-full w-full overflow-hidden bg-void">
	{#if !browser || (!ready && webgl)}
		<div class="flex h-full items-center justify-center text-sm text-muted">
			<p class="motion-safe-only animate-[cosmos-pulse_1.6s_ease_infinite]">
				Preparing the observatory…
			</p>
		</div>
	{:else if !webgl || lost}
		{#if fallback}
			{@render fallback()}
		{:else}
			<div class="flex h-full items-center justify-center p-6 text-center">
				<div class="glass max-w-md rounded-2xl p-6">
					<h2 class="text-xl font-semibold">3D view unavailable</h2>
					<p class="mt-2 text-sm text-muted">
						This device or browser could not start WebGL. All scientific facts and navigation remain
						available in the panels and lists.
					</p>
				</div>
			</div>
		{/if}
	{:else if Canvas}
		<Canvas
			{dpr}
			renderMode={paused ? 'manual' : 'always'}
			createRenderer={(canvas) =>
				new WebGLRenderer({
					canvas,
					antialias: true,
					alpha: true,
					powerPreference: 'high-performance',
					preserveDrawingBuffer: true
				})}
		>
			{@render children()}
		</Canvas>
		{#if preferences.showFps}
			<p class="absolute top-3 right-3 rounded-full bg-void/70 px-2 py-1 text-xs text-cyan">
				{fps} fps
			</p>
		{/if}
	{/if}
</div>

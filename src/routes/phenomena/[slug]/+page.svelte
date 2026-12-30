<script lang="ts">
	import { onMount } from 'svelte';
	import SceneCanvas from '#lib/engine/core/SceneCanvas.svelte';
	import ExperienceTools from '#lib/components/experience/ExperienceTools.svelte';
	import StatusBanner from '#lib/components/ui/StatusBanner.svelte';
	import { unlockAchievement } from '#lib/storage/achievements.js';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
	let intensity = $state(1);
	let playing = $state(true);
	let PhenomenaScene = $state<
		typeof import('#lib/features/phenomena/PhenomenaScene.svelte').default | null
	>(null);

	onMount(async () => {
		PhenomenaScene = (await import('#lib/features/phenomena/PhenomenaScene.svelte')).default;
		await unlockAchievement('phenomenon-observer');
	});
</script>

<section class="mx-auto grid max-w-6xl gap-6 px-4 py-6 lg:grid-cols-[1.15fr_0.85fr]">
	<div class="glass relative min-h-[460px] overflow-hidden rounded-3xl">
		<SceneCanvas>
			{#if PhenomenaScene}
				<PhenomenaScene slug={data.phenomenon.slug} {intensity} {playing} />
			{/if}
		</SceneCanvas>
	</div>
	<div>
		<p class="text-xs tracking-[0.2em] text-cyan">PHENOMENON</p>
		<h1 class="mt-2 text-4xl font-semibold">{data.phenomenon.name}</h1>
		<p class="mt-3 text-muted">{data.phenomenon.summary}</p>
		<div class="mt-4 grid gap-3">
			<StatusBanner title="Scientific model" message={data.phenomenon.modelNote} />
			<StatusBanner
				tone="warning"
				title="Artistic representation"
				message={data.phenomenon.artNote}
			/>
		</div>
		<label class="mt-4 block text-sm">
			Simulation intensity
			<input
				class="mt-2 w-full"
				type="range"
				min="0.4"
				max="1.8"
				step="0.1"
				bind:value={intensity}
			/>
		</label>
		<button
			class="mt-3 min-h-11 rounded-full border border-line px-4 text-sm"
			onclick={() => (playing = !playing)}
		>
			{playing ? 'Pause simulation' : 'Play simulation'}
		</button>
		<p class="mt-3 text-xs text-muted">Source: {data.phenomenon.source}</p>
		<div class="mt-4">
			<ExperienceTools photoName={`cosmos-${data.phenomenon.slug}.png`} />
		</div>
	</div>
</section>

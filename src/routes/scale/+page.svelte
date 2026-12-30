<script lang="ts">
	import { onMount } from 'svelte';
	import { page } from '$app/state';
	import { resolve } from '$app/paths';
	import SceneCanvas from '#lib/engine/core/SceneCanvas.svelte';
	import ExperienceTools from '#lib/components/experience/ExperienceTools.svelte';
	import { UNIVERSE_SCALES, formatMeters, log10Meters } from '#lib/science/universe-scale.js';
	import { unlockAchievement } from '#lib/storage/achievements.js';
	import { consumeShareParam } from '#lib/utils/share-query.js';

	let index = $state(0);
	let ScaleScene = $state<typeof import('#lib/features/scale/ScaleScene.svelte').default | null>(
		null
	);
	function resolveScale(next: number) {
		const found = UNIVERSE_SCALES[next] ?? UNIVERSE_SCALES.find((item) => item.id === 'human');
		if (!found) throw new Error('Universe scale catalog is empty');
		return found;
	}
	const scale = $derived(resolveScale(index));

	onMount(async () => {
		const requested = page.url.searchParams.get('scale') ?? consumeShareParam('/scale', 'scale');
		const found = requested ? UNIVERSE_SCALES.findIndex((item) => item.id === requested) : 0;
		index = found >= 0 ? found : 0;
		ScaleScene = (await import('#lib/features/scale/ScaleScene.svelte')).default;
		await unlockAchievement('scale-traveler');
	});

	function go(next: number) {
		index = Math.max(0, Math.min(UNIVERSE_SCALES.length - 1, next));
		history.replaceState({}, '', `${resolve('/scale')}?scale=${resolveScale(index).id}`);
	}

	function onKey(event: KeyboardEvent) {
		const target = event.target;
		if (target instanceof HTMLElement && ['INPUT', 'TEXTAREA', 'SELECT'].includes(target.tagName)) {
			return;
		}
		if (event.key === 'ArrowRight') go(index + 1);
		if (event.key === 'ArrowLeft') go(index - 1);
	}
</script>

<svelte:window onkeydown={onKey} />

<section class="relative min-h-[calc(100vh-var(--header-h))]">
	<div class="absolute inset-0">
		<SceneCanvas>
			{#if ScaleScene}
				<ScaleScene scaleId={scale.id} />
			{/if}
		</SceneCanvas>
	</div>
	<div class="relative z-10 flex min-h-[calc(100vh-var(--header-h))] flex-col justify-end p-4">
		<div class="glass mx-auto w-full max-w-3xl rounded-2xl p-4">
			<p class="text-xs tracking-[0.2em] text-cyan">LOGARITHMIC JOURNEY</p>
			<h1 class="mt-2 text-3xl font-semibold">{scale.title}</h1>
			<p class="mt-1 text-sm text-cyan">
				{formatMeters(scale.meters)} · log10 = {log10Meters(scale.meters).toFixed(2)} · {scale.unitLabel}
			</p>
			<p class="mt-3 text-sm text-muted">{scale.summary}</p>
			<p class="mt-2 text-sm text-muted">{scale.comparison}</p>
			<p class="mt-2 text-xs text-muted">{scale.compressionNote}</p>
			<label class="mt-4 block text-sm">
				Scale
				<input
					class="mt-2 w-full"
					type="range"
					min="0"
					max={UNIVERSE_SCALES.length - 1}
					step="1"
					value={index}
					oninput={(event) => go(Number(event.currentTarget.value))}
				/>
			</label>
			<div class="mt-4 flex flex-wrap gap-2">
				<button
					class="min-h-11 rounded-full border border-line px-4 text-sm"
					onclick={() => go(index - 1)}
				>
					Closer
				</button>
				<button
					class="min-h-11 rounded-full bg-blue px-4 text-sm text-white"
					onclick={() => go(index + 1)}
				>
					Farther
				</button>
			</div>
			<div class="mt-3 flex flex-wrap gap-2">
				{#each UNIVERSE_SCALES as item, scaleIndex (item.id)}
					<button
						class={[
							'rounded-full px-3 py-2 text-xs',
							scaleIndex === index ? 'bg-white/10 text-soft' : 'text-muted'
						]}
						onclick={() => go(scaleIndex)}
					>
						{item.title}
					</button>
				{/each}
			</div>
			<div class="mt-3">
				<ExperienceTools photoName="cosmos-scale.png" />
			</div>
		</div>
	</div>
</section>

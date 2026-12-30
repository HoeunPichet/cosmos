<script lang="ts">
	import { onMount } from 'svelte';
	import { page } from '$app/state';
	import { resolve } from '$app/paths';
	import SceneCanvas from '#lib/engine/core/SceneCanvas.svelte';
	import ExperienceTools from '#lib/components/experience/ExperienceTools.svelte';
	import { JOURNEY_STOPS } from '#lib/constants/journey.js';
	import { unlockAchievement } from '#lib/storage/achievements.js';

	let index = $state(0);
	let JourneyScene = $state<
		typeof import('#lib/features/journey/JourneyScene.svelte').default | null
	>(null);
	const stop = $derived(JOURNEY_STOPS[index] ?? JOURNEY_STOPS[0]);

	onMount(async () => {
		const requested =
			page.url.searchParams.get('stop') ?? sessionStorage.getItem('cosmos.journey-stop');
		sessionStorage.removeItem('cosmos.journey-stop');
		const found = requested ? JOURNEY_STOPS.findIndex((item) => item.id === requested) : 0;
		index = found >= 0 ? found : 0;
		JourneyScene = (await import('#lib/features/journey/JourneyScene.svelte')).default;
		if (stop.id === 'deep-field') await unlockAchievement('deep-space');
	});

	async function go(next: number) {
		index = Math.max(0, Math.min(JOURNEY_STOPS.length - 1, next));
		history.replaceState({}, '', `${resolve('/journey')}?stop=${JOURNEY_STOPS[index].id}`);
		if (JOURNEY_STOPS[index].id === 'deep-field') await unlockAchievement('deep-space');
	}

	function onKey(event: KeyboardEvent) {
		if (event.key === 'ArrowRight') void go(index + 1);
		if (event.key === 'ArrowLeft') void go(index - 1);
	}
</script>

<svelte:window onkeydown={onKey} />

<section class="relative min-h-[calc(100vh-var(--header-h))]">
	<div class="absolute inset-0">
		<SceneCanvas>
			{#if JourneyScene}
				<JourneyScene stop={stop.id} />
			{/if}
		</SceneCanvas>
	</div>
	<div class="relative z-10 flex min-h-[calc(100vh-var(--header-h))] flex-col justify-end p-4">
		<div class="glass mx-auto w-full max-w-3xl rounded-2xl p-4">
			<p class="text-xs tracking-[0.2em] text-cyan">DEEP SPACE JOURNEY</p>
			<h1 class="mt-2 text-3xl font-semibold">{stop.title}</h1>
			<p class="mt-1 text-sm text-cyan">{stop.scaleLabel}</p>
			<p class="mt-3 text-sm text-muted">{stop.summary}</p>
			<p class="mt-2 text-xs text-muted">{stop.scienceNote}</p>
			<div class="mt-4 flex flex-wrap gap-2">
				<button
					class="min-h-11 rounded-full border border-line px-4 text-sm"
					onclick={() => go(index - 1)}
					disabled={index === 0}
				>
					Previous
				</button>
				<button
					class="min-h-11 rounded-full bg-blue px-4 text-sm text-white"
					onclick={() => go(index + 1)}
					disabled={index === JOURNEY_STOPS.length - 1}
				>
					Continue
				</button>
			</div>
			<div class="mt-3 flex flex-wrap gap-2">
				{#each JOURNEY_STOPS as item, stopIndex (item.id)}
					<button
						class={[
							'rounded-full px-3 py-2 text-xs',
							stopIndex === index ? 'bg-white/10 text-soft' : 'text-muted'
						]}
						onclick={() => go(stopIndex)}
					>
						{item.title}
					</button>
				{/each}
			</div>
			<div class="mt-3">
				<ExperienceTools photoName="cosmos-journey.png" />
			</div>
			<p class="mt-2 text-xs text-muted">Use Left and Right arrow keys to travel between stops.</p>
		</div>
	</div>
</section>

<script lang="ts">
	import { onMount } from 'svelte';
	import { page } from '$app/state';
	import { resolve } from '$app/paths';
	import SceneCanvas from '#lib/engine/core/SceneCanvas.svelte';
	import ExperienceTools from '#lib/components/experience/ExperienceTools.svelte';
	import StatusBanner from '#lib/components/ui/StatusBanner.svelte';
	import { LIGHT_TIME_TARGETS, getLightTimeTarget } from '#lib/constants/light-time.js';
	import {
		cosmologicalLookbackGyr,
		formatEmissionEpoch,
		formatLightTravel,
		JULIAN_YEAR_SECONDS,
		lightTravelSeconds,
		usesCosmologicalLookback
	} from '#lib/science/light-time.js';
	import { unlockAchievement } from '#lib/storage/achievements.js';
	import { recordHistory } from '#lib/storage/history.js';
	import { consumeShareParam } from '#lib/utils/share-query.js';

	let slug = $state('sun');
	let playing = $state(true);
	let progress = $state(0.35);
	let LightTimeScene = $state<
		typeof import('#lib/features/light-time/LightTimeScene.svelte').default | null
	>(null);

	function resolveTarget(next: string) {
		const found =
			getLightTimeTarget(next) ?? LIGHT_TIME_TARGETS.find((item) => item.slug === 'sun');
		if (!found) throw new Error('Light-time catalog is empty');
		return found;
	}
	const target = $derived(resolveTarget(slug));
	const naiveSeconds = $derived(target ? lightTravelSeconds(target.distanceKm) : 0);
	const cosmological = $derived(
		target ? usesCosmologicalLookback(target.distanceKm, target.redshift) : false
	);
	const lookbackSeconds = $derived(
		target && cosmological && target.redshift != null
			? cosmologicalLookbackGyr(target.redshift) * 1e9 * JULIAN_YEAR_SECONDS
			: naiveSeconds
	);
	const observedAt = new Date();
	const emittedLabel = $derived(formatEmissionEpoch(observedAt, lookbackSeconds));

	onMount(async () => {
		const requested =
			page.url.searchParams.get('object') ?? consumeShareParam('/light-time', 'object');
		if (requested && getLightTimeTarget(requested)) slug = requested;
		LightTimeScene = (await import('#lib/features/light-time/LightTimeScene.svelte')).default;
		await unlockAchievement('light-traveler');
		await recordHistory({
			id: `light-time:${slug}`,
			kind: 'region',
			title: `Light-time: ${target.name}`,
			href: `/light-time?object=${slug}`
		});
	});

	function select(next: string) {
		slug = next;
		history.replaceState({}, '', `${resolve('/light-time')}?object=${next}`);
	}
</script>

<section class="mx-auto max-w-6xl px-4 py-6">
	<p class="text-xs tracking-[0.2em] text-cyan">LOOKING INTO THE PAST</p>
	<h1 class="mt-2 text-4xl font-semibold">Light-Time Travel</h1>
	<p class="mt-3 max-w-3xl text-muted">
		Every observation is delayed by the time light needs to arrive. Nearby objects use distance
		divided by the speed of light. Distant cosmological sources also require expansion.
	</p>
	<div class="mt-6 grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
		<div class="glass rounded-2xl p-4">
			<label class="text-sm">
				Object
				<select
					class="mt-1 min-h-11 w-full rounded-xl border border-line bg-deep px-3"
					value={slug}
					onchange={(event) => select(event.currentTarget.value)}
				>
					{#each LIGHT_TIME_TARGETS as item (item.slug)}
						<option value={item.slug}>{item.name}</option>
					{/each}
				</select>
			</label>
			<p class="mt-4 text-sm text-muted">{target.summary}</p>
			<dl class="mt-4 grid gap-3 text-sm">
				<div class="rounded-xl border border-line p-3">
					<dt class="text-muted">Light-travel time</dt>
					<dd class="text-lg">{formatLightTravel(lookbackSeconds)}</dd>
				</div>
				<div class="rounded-xl border border-line p-3">
					<dt class="text-muted">Approximate emission epoch</dt>
					<dd>{emittedLabel}</dd>
				</div>
				<div class="rounded-xl border border-line p-3">
					<dt class="text-muted">Simple distance ÷ c</dt>
					<dd>{formatLightTravel(naiveSeconds)}</dd>
				</div>
			</dl>
			<div class="mt-4">
				<StatusBanner
					title={cosmological ? 'Cosmological look-back' : 'Nearby light-travel time'}
					message={cosmological
						? 'For the cosmic microwave background, look-back time is not the present distance divided by c. COSMOS uses a flat ΛCDM integral with Planck 2018 parameters.'
						: 'For these distances, cosmic expansion is a small correction and distance divided by the speed of light is the appropriate educational model.'}
				/>
			</div>
			<p class="mt-3 text-xs text-muted">Source: {target.source}</p>
			<label class="mt-4 block text-sm">
				Light-travel timeline
				<input
					class="mt-2 w-full"
					type="range"
					min="0"
					max="1"
					step="0.01"
					bind:value={progress}
					oninput={() => (playing = false)}
				/>
			</label>
			<p class="mt-2 text-xs text-muted">
				Distance indicator: {target.distanceKm.toExponential(3)} km. The moving point is an illustration
				of delayed arrival, not a measured photon trajectory.
			</p>
			<div class="mt-4 flex flex-wrap gap-2">
				<button
					class="min-h-11 rounded-full border border-line px-4 text-sm"
					onclick={() => (playing = !playing)}
				>
					{playing ? 'Pause light' : 'Play light'}
				</button>
			</div>
			<div class="mt-4">
				<ExperienceTools photoName="cosmos-light-time.png" />
			</div>
		</div>
		<div class="glass relative min-h-[420px] overflow-hidden rounded-3xl">
			<SceneCanvas>
				{#if LightTimeScene}
					<LightTimeScene {playing} {progress} sourceKind={target.kind} />
				{/if}
			</SceneCanvas>
			<p class="absolute bottom-3 left-3 rounded-full bg-void/70 px-3 py-1 text-xs text-muted">
				Earth is on the left. The photon path is an illustration, not a measured ray trace.
			</p>
		</div>
	</div>
	<div class="mt-6 grid gap-3 md:grid-cols-3">
		<div class="glass rounded-2xl p-4">
			<h2 class="text-lg font-medium">Light-year</h2>
			<p class="mt-2 text-sm text-muted">
				A light-year is a distance: how far light travels in one Julian year, about 9.46 trillion
				kilometers.
			</p>
		</div>
		<div class="glass rounded-2xl p-4">
			<h2 class="text-lg font-medium">Redshift</h2>
			<p class="mt-2 text-sm text-muted">
				Redshift stretches light as the universe expands. Higher redshift generally means a longer
				look-back time.
			</p>
		</div>
		<div class="glass rounded-2xl p-4">
			<h2 class="text-lg font-medium">Cosmic expansion</h2>
			<p class="mt-2 text-sm text-muted">
				The observable universe is larger than 13.8 billion light-years because space expanded while
				the oldest light was in flight.
			</p>
		</div>
	</div>
</section>

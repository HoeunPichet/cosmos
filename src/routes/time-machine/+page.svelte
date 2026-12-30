<script lang="ts">
	import { onMount } from 'svelte';
	import { page } from '$app/state';
	import { resolve } from '$app/paths';
	import SceneCanvas from '#lib/engine/core/SceneCanvas.svelte';
	import ExperienceTools from '#lib/components/experience/ExperienceTools.svelte';
	import StatusBanner from '#lib/components/ui/StatusBanner.svelte';
	import { computePositionsInWorker } from '#lib/workers/client.js';
	import { clampMissionDate, parseIsoDate } from '#lib/science/orbits.js';
	import type { HelioPosition } from '#lib/types/models.js';
	import { unlockAchievement } from '#lib/storage/achievements.js';
	import { formatNumber } from '#lib/utils/format.js';
	import AppLink from '#lib/components/ui/AppLink.svelte';

	let date = $state('2026-12-30');
	let positions = $state<HelioPosition[]>([]);
	let TimeMachineScene = $state<
		typeof import('#lib/features/time/TimeMachineScene.svelte').default | null
	>(null);

	async function compute(next = date) {
		const parsed = parseIsoDate(next) ?? new Date();
		const clamped = clampMissionDate(parsed);
		date = clamped.toISOString().slice(0, 10);
		positions = await computePositionsInWorker(date);
		history.replaceState({}, '', `${resolve('/time-machine')}?date=${date}`);
		await unlockAchievement('time-traveler');
	}

	onMount(async () => {
		TimeMachineScene = (await import('#lib/features/time/TimeMachineScene.svelte')).default;
		await compute(page.url.searchParams.get('date') ?? date);
	});
</script>

<section class="mx-auto max-w-6xl px-4 py-6">
	<p class="text-xs tracking-[0.2em] text-cyan">APPROXIMATE EPHEMERIS</p>
	<h1 class="mt-2 text-4xl font-semibold">Cosmic Time Machine</h1>
	<p class="mt-3 max-w-3xl text-muted">
		Explore heliocentric planetary positions from 1800 to 2100 using published mean orbital periods,
		eccentricities, and J2000 mean longitudes. These are educational approximations, not JPL
		Horizons vectors.
	</p>
	<p class="mt-2 text-sm">
		<AppLink class="text-cyan" href="/observer">
			Open Observer Mode for time playback and coordinates
		</AppLink>
	</p>
	<div class="mt-4">
		<StatusBanner
			title="Scientifically appropriate, not mission-grade"
			message="The model solves Kepler’s equation for a two-body ellipse in the ecliptic plane. Inclinations, perturbations, and light-time are omitted and labeled as such."
		/>
	</div>
	<div class="mt-6 grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
		<div class="glass rounded-2xl p-4">
			<label class="text-sm">
				Date
				<input
					class="mt-1 min-h-11 w-full rounded-xl border border-line bg-deep px-3"
					type="date"
					min="1800-01-01"
					max="2100-12-31"
					bind:value={date}
				/>
			</label>
			<button
				class="mt-3 min-h-11 rounded-full bg-blue px-4 text-sm text-white"
				onclick={() => compute()}
			>
				Compute positions
			</button>
			<ul class="mt-4 grid gap-2 text-sm">
				{#each positions as position (position.slug)}
					<li class="flex justify-between gap-3 border-b border-line py-2">
						<span>{position.name}</span>
						<span class="text-muted">{formatNumber(position.distanceAu, 3)} AU</span>
					</li>
				{/each}
			</ul>
			<div class="mt-4">
				<ExperienceTools photoName="cosmos-time-machine.png" />
			</div>
		</div>
		<div class="glass relative min-h-[420px] overflow-hidden rounded-3xl">
			<SceneCanvas>
				{#if TimeMachineScene}
					<TimeMachineScene {positions} />
				{/if}
			</SceneCanvas>
		</div>
	</div>
</section>

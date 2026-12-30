<script lang="ts">
	import { onMount } from 'svelte';
	import { page } from '$app/state';
	import { resolve } from '$app/paths';
	import SceneCanvas from '#lib/engine/core/SceneCanvas.svelte';
	import ExperienceTools from '#lib/components/experience/ExperienceTools.svelte';
	import StatusBanner from '#lib/components/ui/StatusBanner.svelte';
	import {
		observeAt,
		calculatedEvents,
		heliocentricAt,
		formatDec,
		formatRa,
		type ObserverBody,
		type ObserverEvent
	} from '#lib/science/observer.js';
	import { consumeShareParam } from '#lib/utils/share-query.js';
	import type { HelioPosition } from '#lib/types/models.js';
	import { clampMissionDate } from '#lib/science/orbits.js';
	import { formatLightTravel } from '#lib/science/light-time.js';
	import { unlockAchievement } from '#lib/storage/achievements.js';
	import { reducedMotionEnabled } from '#lib/stores/preferences.svelte.js';

	let stamp = $state('2026-12-30T12:00');
	let playing = $state(false);
	let speed = $state(1);
	let bodies = $state<ObserverBody[]>([]);
	let events = $state<ObserverEvent[]>([]);
	let positions = $state<HelioPosition[]>([]);
	let TimeMachineScene = $state<
		typeof import('#lib/features/time/TimeMachineScene.svelte').default | null
	>(null);
	let timer: number | undefined;

	function currentDate(): Date {
		return clampMissionDate(new Date(stamp));
	}

	function toLocalStamp(date: Date): string {
		const pad = (value: number) => String(value).padStart(2, '0');
		return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}T${pad(date.getHours())}:${pad(date.getMinutes())}`;
	}

	function refresh() {
		const date = currentDate();
		stamp = toLocalStamp(date);
		bodies = observeAt(date);
		events = calculatedEvents(date);
		positions = heliocentricAt(date);
		history.replaceState({}, '', `${resolve('/observer')}?time=${encodeURIComponent(stamp)}`);
	}

	onMount(() => {
		const requested = page.url.searchParams.get('time') ?? consumeShareParam('/observer', 'time');
		if (requested) stamp = requested;
		refresh();
		void import('#lib/features/time/TimeMachineScene.svelte').then((mod) => {
			TimeMachineScene = mod.default;
		});
		void unlockAchievement('observer');
		return () => {
			if (timer) window.clearInterval(timer);
		};
	});

	function togglePlay() {
		playing = !playing;
		if (timer) window.clearInterval(timer);
		if (!playing || reducedMotionEnabled()) return;
		timer = window.setInterval(() => {
			const next = new Date(currentDate().getTime() + speed * 3_600_000);
			stamp = toLocalStamp(clampMissionDate(next));
			refresh();
		}, 700);
	}
</script>

<section class="mx-auto max-w-6xl px-4 py-6">
	<p class="text-xs tracking-[0.2em] text-cyan">CALCULATED SKY</p>
	<h1 class="mt-2 text-4xl font-semibold">Observer Mode</h1>
	<p class="mt-3 max-w-3xl text-muted">
		Choose a date and time, then inspect educational planetary positions, Earth-observer distances,
		light-travel times, and approximate equatorial coordinates.
	</p>
	<div class="mt-4">
		<StatusBanner
			title="Calculated, not Horizons"
			message="Positions use the same mean-element Kepler model as the Time Machine. Right ascension and declination are converted from that ecliptic model and are labeled approximate."
		/>
	</div>
	<div class="mt-6 grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
		<div class="glass rounded-2xl p-4">
			<label class="text-sm">
				Date and time
				<input
					class="mt-1 min-h-11 w-full rounded-xl border border-line bg-deep px-3"
					type="datetime-local"
					bind:value={stamp}
					onchange={refresh}
				/>
			</label>
			<label class="mt-3 block text-sm">
				Timeline
				<input
					class="mt-2 w-full"
					type="range"
					min={Date.UTC(1800, 0, 1)}
					max={Date.UTC(2100, 11, 31)}
					step="86400000"
					value={currentDate().getTime()}
					oninput={(event) => {
						stamp = toLocalStamp(new Date(Number(event.currentTarget.value)));
						refresh();
					}}
				/>
			</label>
			<div class="mt-3 flex flex-wrap items-center gap-2">
				<button class="min-h-11 rounded-full bg-blue px-4 text-sm text-white" onclick={togglePlay}>
					{playing ? 'Pause' : 'Play'}
				</button>
				<label class="text-sm text-muted">
					Speed
					<input type="range" min="1" max="48" step="1" bind:value={speed} />
				</label>
			</div>
			<div class="mt-4">
				<h2 class="text-sm font-medium">Calculated events</h2>
				<ul class="mt-2 grid gap-2 text-sm text-muted">
					{#each events as event (event.title)}
						<li>{event.title}. {event.detail}</li>
					{:else}
						<li>No opposition or conjunction is close in this educational model.</li>
					{/each}
				</ul>
			</div>
			<ul class="mt-4 grid gap-2 text-sm">
				{#each bodies as body (body.slug)}
					<li class="rounded-xl border border-line p-3">
						<p class="font-medium">{body.name}</p>
						<p class="text-muted">
							{body.distanceFromEarthAu.toFixed(3)} AU · light time {formatLightTravel(
								body.lightTimeSeconds
							)}
						</p>
						<p class="text-xs text-muted">
							Approx. RA {formatRa(body.raHours)} · Dec {formatDec(body.decDeg)}
						</p>
					</li>
				{/each}
			</ul>
			<div class="mt-4">
				<ExperienceTools photoName="cosmos-observer.png" />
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

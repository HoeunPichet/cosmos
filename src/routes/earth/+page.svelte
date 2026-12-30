<script lang="ts">
	import { onMount } from 'svelte';
	import StatusBanner from '#lib/components/ui/StatusBanner.svelte';
	import { getEpicImages } from '#lib/data/providers/epic.js';
	import type { EarthImage, Result } from '#lib/types/models.js';
	import { unlockAchievement } from '#lib/storage/achievements.js';

	let date = $state('');
	let result = $state<Result<EarthImage[]> | null>(null);
	let selected = $state<EarthImage | null>(null);

	async function load() {
		result = await getEpicImages(date || undefined);
		const images = result.ok ? result.data : (result.fallback ?? []);
		selected = images[0] ?? null;
		if (result.ok) await unlockAchievement('earth-watcher');
	}

	onMount(load);

	const images = $derived(result ? (result.ok ? result.data : (result.fallback ?? [])) : []);
</script>

<section class="mx-auto max-w-6xl px-4 py-8">
	<p class="text-xs tracking-[0.2em] text-cyan">EARTH OBSERVATION</p>
	<h1 class="mt-2 text-4xl font-semibold">Earth from DSCOVR</h1>
	<p class="mt-3 max-w-3xl text-muted">
		NASA/NOAA EPIC photographs the full sunlit disk of Earth from the Earth-Sun L1 point. Images are
		observations, not COSMOS renders. The latest available day can lag the current date.
	</p>
	<div class="mt-6 flex flex-wrap items-end gap-3">
		<label class="text-sm">
			Observation date
			<input
				class="mt-1 min-h-11 rounded-xl border border-line bg-deep px-3"
				type="date"
				bind:value={date}
			/>
		</label>
		<button class="min-h-11 rounded-full bg-blue px-4 text-sm text-white" onclick={load}>
			Load imagery
		</button>
	</div>

	{#if result && !result.ok}
		<div class="mt-4">
			<StatusBanner
				tone="warning"
				title="Live EPIC imagery unavailable"
				message="Showing a labeled sample placeholder so the page remains usable."
			/>
		</div>
	{/if}

	{#if !result}
		<p class="mt-6 text-sm text-muted">Loading EPIC metadata…</p>
	{:else if selected}
		<div class="mt-6 grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
			<div class="glass overflow-hidden rounded-3xl">
				{#if selected.imageUrl}
					<img src={selected.imageUrl} alt={selected.caption} class="w-full object-cover" />
				{:else}
					<div class="flex h-80 items-center justify-center text-sm text-muted">
						Image unavailable
					</div>
				{/if}
			</div>
			<div class="glass rounded-2xl p-4">
				<h2 class="text-xl font-medium">{selected.date}</h2>
				<p class="mt-2 text-sm text-muted">{selected.caption}</p>
				<p class="mt-3 text-sm">
					Centroid:
					{selected.lat ?? 'Unavailable'}°, {selected.lon ?? 'Unavailable'}°
				</p>
				<p class="mt-2 text-xs text-muted">Source: {selected.source}</p>
				{#if result.ok}
					<p class="mt-1 text-xs text-muted">Origin: {result.origin}</p>
				{/if}
			</div>
		</div>
		<div class="mt-4 grid grid-cols-3 gap-2 md:grid-cols-6">
			{#each images as image (image.id)}
				<button
					class="overflow-hidden rounded-xl border border-line"
					onclick={() => (selected = image)}
				>
					{#if image.thumbUrl}
						<img src={image.thumbUrl} alt={image.caption} class="h-20 w-full object-cover" />
					{:else}
						<span class="block p-3 text-xs text-muted">Sample</span>
					{/if}
				</button>
			{/each}
		</div>
	{/if}
</section>

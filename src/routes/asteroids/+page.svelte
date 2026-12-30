<script lang="ts">
	import { onMount } from 'svelte';
	import StatusBanner from '#lib/components/ui/StatusBanner.svelte';
	import FavoriteButton from '#lib/components/ui/FavoriteButton.svelte';
	import { getNearEarthFeed } from '#lib/data/providers/asteroids.js';
	import type { AsteroidApproach, Result } from '#lib/types/models.js';
	import { formatKm, formatNumber } from '#lib/utils/format.js';

	let result = $state<Result<AsteroidApproach[]> | null>(null);

	onMount(async () => {
		result = await getNearEarthFeed(3);
	});

	const items = $derived(result ? (result.ok ? result.data : (result.fallback ?? [])) : []);
</script>

<section class="mx-auto max-w-6xl px-4 py-8">
	<p class="text-xs tracking-[0.2em] text-cyan">NEAR-EARTH OBJECTS</p>
	<h1 class="mt-2 text-4xl font-semibold">Asteroid tracker</h1>
	<p class="mt-3 max-w-2xl text-muted">
		Close-approach data from NASA NeoWs. A close approach is a predicted pass near Earth. It is not,
		by itself, an impact prediction.
	</p>

	{#if result && !result.ok}
		<div class="mt-4">
			<StatusBanner
				tone="warning"
				title="Live NeoWs data unavailable"
				message="NASA DEMO_KEY is rate-limited. Showing labeled sample rows so the page remains usable. You can add an optional API key in Collection."
			/>
		</div>
	{/if}

	{#if !result}
		<p class="mt-6 text-sm text-muted">Loading near-Earth object approaches…</p>
	{/if}

	<div class="mt-6 grid gap-3">
		{#each items as item (item.id + item.approachDate)}
			<article class="glass rounded-2xl p-4">
				<div class="flex items-start justify-between gap-3">
					<div>
						<h2 class="text-lg font-medium">{item.name}</h2>
						<p class="text-sm text-muted">{item.approachDateFull ?? item.approachDate}</p>
					</div>
					<FavoriteButton
						id={`asteroid:${item.id}`}
						kind="asteroid"
						title={item.name}
						href="/asteroids"
					/>
				</div>
				<dl class="mt-3 grid gap-2 text-sm md:grid-cols-3">
					<div>
						<dt class="text-muted">Estimated diameter</dt>
						<dd>
							{item.diameterMinM === null
								? 'Unavailable'
								: `${formatNumber(item.diameterMinM, 1)}–${formatNumber(item.diameterMaxM, 1)} m`}
						</dd>
					</div>
					<div>
						<dt class="text-muted">Relative velocity</dt>
						<dd>
							{item.velocityKms === null
								? 'Unavailable'
								: `${formatNumber(item.velocityKms, 2)} km/s`}
						</dd>
					</div>
					<div>
						<dt class="text-muted">Miss distance</dt>
						<dd>
							{formatKm(item.missDistanceKm)}
							{#if item.missDistanceLunar !== null}
								· {formatNumber(item.missDistanceLunar, 1)} lunar distances
							{/if}
						</dd>
					</div>
				</dl>
				<p class="mt-3 text-xs text-muted">
					{#if item.hazardous}
						NASA classifies this object as potentially hazardous based on size and orbit. That is
						not a warning of an imminent impact.
					{:else}
						Not classified as a potentially hazardous asteroid in this feed.
					{/if}
				</p>
			</article>
		{/each}
	</div>
</section>

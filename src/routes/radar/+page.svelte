<script lang="ts">
	import { onMount } from 'svelte';
	import StatusBanner from '#lib/components/ui/StatusBanner.svelte';
	import {
		filterRadar,
		loadDiscoveryRadar,
		type RadarFeed,
		type RadarItem
	} from '#lib/data/providers/radar.js';
	import { unlockAchievement } from '#lib/storage/achievements.js';
	import AppLink from '#lib/components/ui/AppLink.svelte';

	let feed = $state<RadarFeed | null>(null);
	let query = $state('');
	let kind = $state('all');
	const items = $derived(feed ? filterRadar(feed.items, query, kind) : []);

	onMount(async () => {
		feed = await loadDiscoveryRadar();
		await unlockAchievement('radar-watcher');
	});

	function originLabel(item: RadarItem): string {
		if (item.origin === 'live') return 'Live';
		if (item.origin === 'cache') return 'Cached, not live';
		if (item.origin === 'snapshot') return 'Dated snapshot';
		return 'Labeled sample';
	}
</script>

<section class="mx-auto max-w-6xl px-4 py-8">
	<p class="text-xs tracking-[0.2em] text-cyan">PUBLIC DISCOVERY FEEDS</p>
	<h1 class="mt-2 text-4xl font-semibold">Cosmic Discovery Radar</h1>
	<p class="mt-3 max-w-3xl text-muted">
		Recent exoplanet catalog rows, near-Earth objects, NASA imagery, APOD, NOAA solar indices, and
		NASA announcements. Every card names its source, date, and whether the data are live, cached,
		snapshotted, or sampled.
	</p>

	{#if feed?.notes.length}
		<div class="mt-4">
			<StatusBanner title="Some feeds need a fallback" message={feed.notes.join(' ')} />
		</div>
	{/if}

	<div class="mt-6 grid gap-3 md:grid-cols-[1fr_12rem]">
		<label class="text-sm">
			Search
			<input
				class="mt-1 min-h-11 w-full rounded-xl border border-line bg-deep px-3"
				bind:value={query}
			/>
		</label>
		<label class="text-sm">
			Kind
			<select
				class="mt-1 min-h-11 w-full rounded-xl border border-line bg-deep px-3"
				bind:value={kind}
			>
				<option value="all">All</option>
				<option value="exoplanet">Exoplanets</option>
				<option value="asteroid">Near-Earth objects</option>
				<option value="image">Images</option>
				<option value="apod">APOD</option>
				<option value="solar">Solar activity</option>
				<option value="announcement">Announcements</option>
			</select>
		</label>
	</div>

	{#if !feed}
		<p class="mt-6 text-sm text-muted">Loading public discovery feeds…</p>
	{:else if items.length === 0}
		<p class="mt-6 text-sm text-muted">No radar items match this filter.</p>
	{:else}
		<p class="mt-4 text-sm text-muted">Last assembled {feed.updatedAt}</p>
		<div class="mt-4 grid gap-3 md:grid-cols-2">
			{#each items as item (item.id)}
				<article class="glass rounded-2xl p-4">
					<p class="text-xs tracking-[0.18em] text-cyan">{item.kind.toUpperCase()}</p>
					<h2 class="mt-2 text-xl font-medium">{item.title}</h2>
					<p class="mt-2 text-sm text-muted">{item.summary}</p>
					<p class="mt-2 text-xs text-muted">
						{item.date ?? 'Date unavailable'} · {originLabel(item)} · {item.source}
					</p>
					{#if item.href.startsWith('http')}
						<a
							class="mt-3 inline-block text-sm text-cyan"
							href={item.href}
							rel="external noreferrer"
						>
							Open original source
						</a>
					{:else}
						<AppLink
							class="mt-3 inline-block text-sm text-cyan"
							href={item.href.split('?')[0] ?? item.href}
						>
							Open related COSMOS view
						</AppLink>
					{/if}
				</article>
			{/each}
		</div>
	{/if}
</section>

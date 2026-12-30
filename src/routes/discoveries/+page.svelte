<script lang="ts">
	import { onMount } from 'svelte';
	import StatusBanner from '#lib/components/ui/StatusBanner.svelte';
	import FavoriteButton from '#lib/components/ui/FavoriteButton.svelte';
	import { getRecentApod } from '#lib/data/providers/apod.js';
	import type { ApodItem, Result } from '#lib/types/models.js';

	let result = $state<Result<ApodItem[]> | null>(null);
	let active = $state<ApodItem | null>(null);

	onMount(async () => {
		result = await getRecentApod(12);
		const items = result.ok ? result.data : (result.fallback ?? []);
		active = items[0] ?? null;
	});

	const items = $derived(result ? (result.ok ? result.data : (result.fallback ?? [])) : []);
</script>

<section class="mx-auto max-w-6xl px-4 py-8">
	<p class="text-xs tracking-[0.2em] text-cyan">DAILY SKY</p>
	<h1 class="mt-2 text-4xl font-semibold">Discoveries</h1>
	<p class="mt-3 max-w-2xl text-muted">
		Recent Astronomy Picture of the Day entries from the current NASA Science endpoint. Credits
		belong to the named creators.
	</p>

	{#if result && !result.ok}
		<div class="mt-4">
			<StatusBanner
				tone="warning"
				title="Live discoveries unavailable"
				message="Showing labeled sample content."
			/>
		</div>
	{/if}

	{#if !result}
		<p class="mt-6 text-sm text-muted">Loading recent discoveries…</p>
	{/if}

	{#if active}
		<article class="glass mt-6 overflow-hidden rounded-3xl">
			{#if active.imageUrl}
				<img
					src={active.imageUrl}
					alt={active.alt ?? active.title}
					class="max-h-[480px] w-full object-cover"
				/>
			{/if}
			<div class="p-5">
				<div class="flex items-start justify-between gap-3">
					<div>
						<p class="text-xs text-muted">{active.date}</p>
						<h2 class="text-2xl font-semibold">{active.title}</h2>
					</div>
					<FavoriteButton
						id={`apod:${active.date}`}
						kind="apod"
						title={active.title}
						href="/discoveries"
					/>
				</div>
				<p class="mt-3 text-sm leading-6 text-muted">{active.explanation}</p>
				<p class="mt-3 text-xs text-muted">Credit: {active.credit ?? 'Unavailable'}</p>
			</div>
		</article>
	{/if}

	<div class="mt-6 grid gap-3 md:grid-cols-3">
		{#each items as item (item.date)}
			<button class="glass rounded-2xl p-3 text-left" onclick={() => (active = item)}>
				<p class="text-xs text-muted">{item.date}</p>
				<p class="mt-1 text-sm">{item.title}</p>
			</button>
		{/each}
	</div>
</section>

<script lang="ts">
	import { onMount } from 'svelte';
	import { page } from '$app/state';
	import StatusBanner from '#lib/components/ui/StatusBanner.svelte';
	import FavoriteButton from '#lib/components/ui/FavoriteButton.svelte';
	import { filterExoplanets, getExoplanetCatalog } from '#lib/data/providers/exoplanets.js';
	import { exoplanetId } from '#lib/data/mappers/exoplanet.js';
	import type { Exoplanet, Result } from '#lib/types/models.js';
	import { formatNumber, missingLabel } from '#lib/utils/format.js';
	import MethodChart from '#lib/components/charts/MethodChart.svelte';

	let result = $state<Result<Exoplanet[]> | null>(null);
	let query = $state('');
	let method = $state('');
	let year = $state('');
	let visible = $state(40);

	onMount(async () => {
		query =
			page.url.searchParams.get('q') ?? sessionStorage.getItem('cosmos.exoplanet-query') ?? '';
		sessionStorage.removeItem('cosmos.exoplanet-query');
		result = await getExoplanetCatalog();
	});

	const catalog = $derived(result ? (result.ok ? result.data : (result.fallback ?? [])) : []);
	const methods = $derived([
		...new Set(catalog.map((item) => item.method).filter(Boolean))
	] as string[]);
	const years = $derived(
		[
			...new Set(
				catalog.map((item) => item.discoveryYear).filter((value): value is number => value !== null)
			)
		].sort((a, b) => b - a)
	);
	const filtered = $derived(filterExoplanets(catalog, query, method, year));
</script>

<section class="mx-auto max-w-6xl px-4 py-8">
	<p class="text-xs tracking-[0.2em] text-cyan">CONFIRMED WORLDS</p>
	<h1 class="mt-2 text-4xl font-semibold">Exoplanet explorer</h1>
	<p class="mt-3 max-w-2xl text-muted">
		Search confirmed exoplanets from the NASA Exoplanet Archive. Missing measurements are labeled.
		Any planet artwork in COSMOS is illustrative, not a photograph.
	</p>

	{#if result && !result.ok}
		<div class="mt-4">
			<StatusBanner tone="error" title="Catalog unavailable" message={result.error.message} />
		</div>
	{:else if result?.ok && result.origin === 'snapshot'}
		<div class="mt-4">
			<StatusBanner
				tone="warning"
				title="Using a dated archive snapshot"
				message="The Exoplanet Archive TAP service does not allow browser CORS requests from this static app. COSMOS loads a bundled 2026-12-30 snapshot of confirmed planets."
			/>
		</div>
	{/if}

	<div class="mt-6 grid gap-3 md:grid-cols-3">
		<label class="text-sm">
			Search
			<input
				class="mt-1 min-h-11 w-full rounded-xl border border-line bg-deep px-3"
				bind:value={query}
			/>
		</label>
		<label class="text-sm">
			Discovery method
			<select
				class="mt-1 min-h-11 w-full rounded-xl border border-line bg-deep px-3"
				bind:value={method}
			>
				<option value="">All methods</option>
				{#each methods as item (item)}
					<option value={item}>{item}</option>
				{/each}
			</select>
		</label>
		<label class="text-sm">
			Year
			<select
				class="mt-1 min-h-11 w-full rounded-xl border border-line bg-deep px-3"
				bind:value={year}
			>
				<option value="">All years</option>
				{#each years as item (item)}
					<option value={String(item)}>{item}</option>
				{/each}
			</select>
		</label>
	</div>

	{#if catalog.length}
		<div class="mt-6">
			<MethodChart planets={filtered} />
		</div>
	{/if}

	{#if !result}
		<p class="mt-4 text-sm text-muted">Loading the confirmed-planet catalog…</p>
	{:else}
		<p class="mt-4 text-sm text-muted">{filtered.length} matching planets</p>
	{/if}
	<div class="mt-4 grid gap-3">
		{#each filtered.slice(0, visible) as planet (planet.name)}
			<article
				class="glass flex flex-col gap-3 rounded-2xl p-4 md:flex-row md:items-center md:justify-between"
			>
				<div>
					<h2 class="text-lg font-medium">{planet.name}</h2>
					<p class="text-sm text-muted">Host star {planet.host} · {missingLabel(planet.method)}</p>
					<p class="mt-2 text-sm">
						Radius {planet.radiusEarth === null
							? 'Not reported'
							: `${formatNumber(planet.radiusEarth, 2)} R⊕`}
						· Mass {planet.massEarth === null
							? 'Not reported'
							: `${formatNumber(planet.massEarth, 2)} M⊕`}
						· Period {planet.orbitalPeriodDays === null
							? 'Not reported'
							: `${formatNumber(planet.orbitalPeriodDays, 2)} d`}
					</p>
				</div>
				<FavoriteButton
					id={exoplanetId(planet.name)}
					kind="exoplanet"
					title={planet.name}
					href="/exoplanets"
					subtitle={planet.host}
				/>
			</article>
		{/each}
	</div>
	{#if visible < filtered.length}
		<button
			class="mt-4 min-h-11 rounded-full border border-line px-4 text-sm"
			onclick={() => (visible += 40)}
		>
			Show more
		</button>
	{/if}
</section>

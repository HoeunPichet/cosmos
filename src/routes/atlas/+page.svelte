<script lang="ts">
	import { onMount } from 'svelte';
	import { searchAtlas } from '#lib/constants/atlas.js';
	import AppLink from '#lib/components/ui/AppLink.svelte';
	import { resolve } from '$app/paths';
	import { unlockAchievement } from '#lib/storage/achievements.js';
	import { searchExoplanetsInWorker, type ExoplanetSearchHit } from '#lib/workers/client.js';
	import { EXOPLANET_SNAPSHOT } from '#lib/constants/site.js';

	let query = $state('');
	let kind = $state('all');
	let exoHits = $state<ExoplanetSearchHit[]>([]);
	const results = $derived(
		searchAtlas(query).filter((item) => kind === 'all' || item.kind === kind)
	);

	onMount(async () => {
		await unlockAchievement('atlas-reader');
	});

	async function searchRemote() {
		const rows = (await fetch(EXOPLANET_SNAPSHOT).then((response) => response.json())) as unknown[];
		exoHits = query.trim() ? await searchExoplanetsInWorker(rows, query, 8) : [];
	}
</script>

<section class="mx-auto max-w-6xl px-4 py-8">
	<p class="text-xs tracking-[0.2em] text-cyan">SEARCHABLE SKY</p>
	<h1 class="mt-2 text-4xl font-semibold">Cosmic Atlas</h1>
	<p class="mt-3 max-w-2xl text-muted">
		Explore connected Solar System worlds, moons, phenomena, journey regions, and confirmed
		exoplanets. Artistic renders are not photographs.
	</p>
	<div class="mt-6 grid gap-3 md:grid-cols-[1fr_12rem_auto]">
		<label class="text-sm">
			Search
			<input
				class="mt-1 min-h-11 w-full rounded-xl border border-line bg-deep px-3"
				bind:value={query}
				oninput={searchRemote}
			/>
		</label>
		<label class="text-sm">
			Kind
			<select
				class="mt-1 min-h-11 w-full rounded-xl border border-line bg-deep px-3"
				bind:value={kind}
			>
				<option value="all">All</option>
				<option value="planet">Planets</option>
				<option value="star">Stars</option>
				<option value="moon">Moons</option>
				<option value="phenomenon">Phenomena</option>
				<option value="region">Regions</option>
			</select>
		</label>
	</div>
	<p class="mt-4 text-sm text-muted">{results.length} atlas objects</p>
	<div class="mt-4 grid gap-3 md:grid-cols-2 xl:grid-cols-3">
		{#each results as item (`${item.kind}:${item.slug}`)}
			<AppLink class="glass rounded-2xl p-4 hover:bg-white/5" href={item.href}>
				<p class="text-xs tracking-[0.18em] text-cyan">{item.kind.toUpperCase()}</p>
				<h2 class="mt-2 text-xl font-medium">{item.name}</h2>
				<p class="mt-2 text-sm text-muted">{item.tagline}</p>
			</AppLink>
		{/each}
	</div>
	{#if exoHits.length}
		<h2 class="mt-8 text-xl font-semibold">Exoplanet matches</h2>
		<ul class="mt-3 grid gap-2">
			{#each exoHits as hit (hit.name)}
				<li>
					<a
						class="text-sm text-cyan"
						href={resolve('/exoplanets')}
						onclick={() => sessionStorage.setItem('cosmos.exoplanet-query', hit.name)}
					>
						{hit.name} · {hit.host}
					</a>
				</li>
			{/each}
		</ul>
	{/if}
</section>

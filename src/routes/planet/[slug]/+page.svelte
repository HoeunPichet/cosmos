<script lang="ts">
	import { onMount } from 'svelte';
	import SceneCanvas from '#lib/engine/core/SceneCanvas.svelte';
	import FavoriteButton from '#lib/components/ui/FavoriteButton.svelte';
	import ExperienceTools from '#lib/components/experience/ExperienceTools.svelte';
	import { unlockAchievement } from '#lib/storage/achievements.js';
	import { PLANETS } from '#lib/constants/planets.js';
	import { searchGallery } from '#lib/data/providers/gallery.js';
	import { recordHistory } from '#lib/storage/history.js';
	import { formatMass, formatNumber } from '#lib/utils/format.js';
	import type { GalleryItem } from '#lib/types/models.js';
	import type { PageProps } from './$types';
	import { resolve } from '$app/paths';

	let { data }: PageProps = $props();
	let images = $state<GalleryItem[]>([]);
	let PlanetScene = $state<
		typeof import('#lib/features/planets/PlanetScene.svelte').default | null
	>(null);

	onMount(async () => {
		PlanetScene = (await import('#lib/features/planets/PlanetScene.svelte')).default;
		await recordHistory({
			id: `${data.body.kind}:${data.body.slug}`,
			kind: data.body.kind,
			title: data.body.name,
			href: `/planet/${data.body.slug}`
		});
		const result = await searchGallery(data.body.name);
		images = (result.ok ? result.data : (result.fallback ?? [])).slice(0, 4);
		try {
			const key = 'cosmos.visited-worlds';
			const visited = JSON.parse(localStorage.getItem(key) ?? '[]') as string[];
			if (!visited.includes(data.body.slug)) visited.push(data.body.slug);
			localStorage.setItem(key, JSON.stringify(visited));
			if (visited.length >= 3) await unlockAchievement('world-hopper');
		} catch {
			/* storage may be unavailable */
		}
	});
</script>

<section class="mx-auto grid max-w-6xl gap-6 px-4 py-6 lg:grid-cols-[1.1fr_0.9fr]">
	<div class="glass relative min-h-[420px] overflow-hidden rounded-3xl">
		<SceneCanvas>
			{#if PlanetScene}
				<PlanetScene body={data.body} />
			{/if}
		</SceneCanvas>
		<p class="absolute bottom-3 left-3 rounded-full bg-void/70 px-3 py-1 text-xs text-muted">
			Procedural visualization, not a photograph
		</p>
	</div>

	<div>
		<div class="flex items-start justify-between gap-3">
			<div>
				<p class="text-xs tracking-[0.2em] text-cyan">{data.body.kind.toUpperCase()}</p>
				<h1 class="text-4xl font-semibold">{data.body.name}</h1>
				<p class="mt-2 text-muted">{data.body.tagline}</p>
			</div>
			<FavoriteButton
				id={`${data.body.kind}:${data.body.slug}`}
				kind={data.body.kind}
				title={data.body.name}
				href={`/planet/${data.body.slug}`}
			/>
		</div>
		<p class="mt-4 text-sm leading-6 text-muted">{data.body.summary}</p>
		<dl class="mt-6 grid grid-cols-2 gap-3 text-sm">
			<div class="rounded-xl border border-line p-3">
				<dt class="text-muted">Radius</dt>
				<dd>{formatNumber(data.body.radiusKm, 1)} km</dd>
			</div>
			<div class="rounded-xl border border-line p-3">
				<dt class="text-muted">Mass</dt>
				<dd>{formatMass(data.body.massKg)}</dd>
			</div>
			<div class="rounded-xl border border-line p-3">
				<dt class="text-muted">Gravity</dt>
				<dd>{data.body.gravityMs2 ?? '—'} m/s²</dd>
			</div>
			<div class="rounded-xl border border-line p-3">
				<dt class="text-muted">Day length</dt>
				<dd>{data.body.dayHours ?? '—'} h</dd>
			</div>
			<div class="rounded-xl border border-line p-3">
				<dt class="text-muted">Orbital period</dt>
				<dd>{data.body.orbitalPeriodDays ?? '—'} days</dd>
			</div>
			<div class="rounded-xl border border-line p-3">
				<dt class="text-muted">Moons</dt>
				<dd>{data.body.moons}</dd>
			</div>
		</dl>
		<p class="mt-3 text-xs text-muted">
			Source: {data.body.source}. Values are published reference figures.
		</p>
		<div class="mt-4">
			<ExperienceTools photoName={`cosmos-${data.body.slug}.png`} />
		</div>
		<a class="mt-4 inline-block text-sm text-cyan" href={resolve('/solar-system')}>
			Back to Solar System
		</a>
	</div>
</section>

<section class="mx-auto max-w-6xl px-4 pb-12">
	<h2 class="text-xl font-semibold">Related imagery</h2>
	<p class="mt-1 text-sm text-muted">
		Images from the NASA Image and Video Library, with original credits.
	</p>
	<div class="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
		{#each images as image (image.id)}
			<a class="glass overflow-hidden rounded-2xl" href={image.href} rel="external noreferrer">
				{#if image.thumbUrl}
					<img src={image.thumbUrl} alt={image.title} class="h-36 w-full object-cover" />
				{:else}
					<div class="flex h-36 items-center justify-center text-sm text-muted">
						Image unavailable
					</div>
				{/if}
				<div class="p-3">
					<p class="text-sm">{image.title}</p>
					<p class="mt-1 text-xs text-muted">{image.credit}</p>
				</div>
			</a>
		{/each}
	</div>
	<div class="mt-8 flex flex-wrap gap-2">
		{#each PLANETS as planet (planet.slug)}
			<a
				class="rounded-full border border-line px-3 py-2 text-sm text-muted hover:text-soft"
				href={resolve('/planet/[slug]', { slug: planet.slug })}
			>
				{planet.name}
			</a>
		{/each}
	</div>
</section>

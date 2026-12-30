<script lang="ts">
	import { onMount } from 'svelte';
	import SceneCanvas from '#lib/engine/core/SceneCanvas.svelte';
	import FavoriteButton from '#lib/components/ui/FavoriteButton.svelte';
	import ExperienceTools from '#lib/components/experience/ExperienceTools.svelte';
	import { getAtlasObject } from '#lib/constants/atlas.js';
	import { recordHistory } from '#lib/storage/history.js';
	import AppLink from '#lib/components/ui/AppLink.svelte';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
	let ObjectScene = $state<typeof import('#lib/features/atlas/ObjectScene.svelte').default | null>(
		null
	);
	const relatedObjects = $derived(
		data.object.related
			.map((slug) => getAtlasObject(slug))
			.filter((item): item is NonNullable<typeof item> => Boolean(item))
	);

	onMount(async () => {
		ObjectScene = (await import('#lib/features/atlas/ObjectScene.svelte')).default;
		await recordHistory({
			id: `${data.object.kind}:${data.object.slug}`,
			kind: data.object.kind,
			title: data.object.name,
			href: data.object.href
		});
	});
</script>

<section class="mx-auto grid max-w-6xl gap-6 px-4 py-6 lg:grid-cols-[1.1fr_0.9fr]">
	<div class="glass relative min-h-[420px] overflow-hidden rounded-3xl">
		<SceneCanvas>
			{#if ObjectScene}
				<ObjectScene object={data.object} />
			{/if}
		</SceneCanvas>
		<p class="absolute bottom-3 left-3 rounded-full bg-void/70 px-3 py-1 text-xs text-muted">
			Procedural visualization, not a photograph
		</p>
	</div>
	<div>
		<div class="flex items-start justify-between gap-3">
			<div>
				<p class="text-xs tracking-[0.2em] text-cyan">{data.object.kind.toUpperCase()}</p>
				<h1 class="text-4xl font-semibold">{data.object.name}</h1>
				<p class="mt-2 text-muted">{data.object.tagline}</p>
			</div>
			<FavoriteButton
				id={`${data.object.kind}:${data.object.slug}`}
				kind={data.object.kind}
				title={data.object.name}
				href={data.object.href}
			/>
		</div>
		<p class="mt-4 text-sm leading-6 text-muted">{data.object.summary}</p>
		<dl class="mt-6 grid gap-3 text-sm">
			{#each data.object.facts as fact (fact.label)}
				<div class="rounded-xl border border-line p-3">
					<dt class="text-muted">{fact.label}</dt>
					<dd>{fact.value}</dd>
				</div>
			{/each}
		</dl>
		<p class="mt-3 text-xs text-muted">Source: {data.object.source}</p>
		<div class="mt-4">
			<ExperienceTools photoName={`cosmos-${data.object.slug}.png`} />
		</div>
		<div class="mt-6 flex flex-wrap gap-2">
			{#each relatedObjects as related (related.slug)}
				<AppLink class="rounded-full border border-line px-3 py-2 text-sm" href={related.href}>
					{related.name}
				</AppLink>
			{/each}
		</div>
	</div>
</section>

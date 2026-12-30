<script lang="ts">
	import { onMount } from 'svelte';
	import { page } from '$app/state';
	import SceneCanvas from '#lib/engine/core/SceneCanvas.svelte';
	import Button from '#lib/components/ui/Button.svelte';
	import FavoriteButton from '#lib/components/ui/FavoriteButton.svelte';
	import ExperienceTools from '#lib/components/experience/ExperienceTools.svelte';
	import { CELESTIAL_BODIES, getBody } from '#lib/constants/planets.js';
	import { preferences, updatePreferences } from '#lib/stores/preferences.svelte.js';
	import { recordHistory } from '#lib/storage/history.js';
	import { unlockAchievement } from '#lib/storage/achievements.js';
	import { formatNumber } from '#lib/utils/format.js';
	import { resolve } from '$app/paths';

	let selected = $state('system');
	let playing = $state(true);
	let speed = $state(1);
	let SolarSystemScene = $state<
		typeof import('#lib/features/solar-system/SolarSystemScene.svelte').default | null
	>(null);
	const body = $derived(selected === 'system' ? null : getBody(selected));

	onMount(async () => {
		const object = page.url.searchParams.get('object');
		const mode = page.url.searchParams.get('mode');
		if (object && (object === 'system' || getBody(object))) selected = object;
		if (mode === 'scientific' || mode === 'cinematic') updatePreferences({ scaleMode: mode });
		SolarSystemScene = (await import('#lib/features/solar-system/SolarSystemScene.svelte')).default;
		await unlockAchievement('first-orbit');
	});

	function syncUrl(slug: string) {
		const object = slug === 'system' ? '' : `object=${slug}&`;
		history.replaceState(
			{},
			'',
			`${resolve('/solar-system')}?${object}mode=${preferences.scaleMode}`
		);
	}

	async function select(slug: string) {
		selected = slug;
		syncUrl(slug);
		const item = getBody(slug);
		if (item) {
			await recordHistory({
				id: `${item.kind}:${item.slug}`,
				kind: item.kind,
				title: item.name,
				href: `/planet/${item.slug}`
			});
		}
	}
</script>

<section class="relative min-h-[calc(100vh-var(--header-h))]">
	<div class="absolute inset-0">
		<SceneCanvas>
			{#if SolarSystemScene}
				<SolarSystemScene
					{selected}
					{playing}
					{speed}
					mode={preferences.scaleMode}
					onselect={select}
				/>
			{/if}
		</SceneCanvas>
	</div>

	<div
		class="relative z-10 flex min-h-[calc(100vh-var(--header-h))] flex-col justify-between gap-4 p-4 lg:flex-row"
	>
		<div class="glass max-h-[40vh] w-full overflow-auto rounded-2xl p-3 lg:max-h-none lg:w-56">
			<p class="px-2 text-xs tracking-[0.2em] text-muted">OBJECTS</p>
			<button
				class="mt-2 w-full rounded-xl px-3 py-2 text-left text-sm hover:bg-white/5"
				onclick={() => {
					selected = 'system';
					syncUrl('system');
				}}
			>
				System overview
			</button>
			{#each CELESTIAL_BODIES as item (item.slug)}
				<button
					class={[
						'w-full rounded-xl px-3 py-2 text-left text-sm hover:bg-white/5',
						selected === item.slug && 'bg-white/10'
					]}
					onclick={() => select(item.slug)}
				>
					{item.name}
				</button>
			{/each}
		</div>

		<div class="flex flex-1 flex-col justify-end gap-3 lg:items-end">
			<div class="glass flex flex-wrap items-center gap-2 rounded-2xl p-3">
				<Button variant="ghost" onclick={() => (playing = !playing)}>
					{playing ? 'Pause' : 'Play'}
				</Button>
				<label class="flex items-center gap-2 text-sm text-muted">
					Speed
					<input type="range" min="0.2" max="4" step="0.1" bind:value={speed} />
				</label>
				<Button
					variant="ghost"
					onclick={() => {
						updatePreferences({
							scaleMode: preferences.scaleMode === 'cinematic' ? 'scientific' : 'cinematic'
						});
						syncUrl(selected);
					}}
				>
					{preferences.scaleMode === 'cinematic' ? 'Cinematic' : 'Scientific'} mode
				</Button>
			</div>
			<div class="glass w-full max-w-md rounded-2xl p-3">
				<ExperienceTools photoName="cosmos-solar-system.png" />
			</div>

			<div class="glass w-full max-w-md rounded-2xl p-4">
				{#if body}
					<div class="flex items-start justify-between gap-3">
						<div>
							<p class="text-xs tracking-[0.2em] text-cyan">{body.kind.toUpperCase()}</p>
							<h1 class="text-2xl font-semibold">{body.name}</h1>
						</div>
						<FavoriteButton
							id={`${body.kind}:${body.slug}`}
							kind={body.kind}
							title={body.name}
							href={`/planet/${body.slug}`}
							subtitle={body.tagline}
						/>
					</div>
					<p class="mt-2 text-sm text-muted">{body.summary}</p>
					<dl class="mt-3 grid grid-cols-2 gap-2 text-sm">
						<div>
							<dt class="text-muted">Radius</dt>
							<dd>{formatNumber(body.radiusKm, 1)} km</dd>
						</div>
						<div>
							<dt class="text-muted">Distance</dt>
							<dd>{body.distanceAu} AU</dd>
						</div>
					</dl>
					<div class="mt-3 flex flex-wrap gap-3 text-sm">
						<a class="text-cyan" href={resolve('/planet/[slug]', { slug: body.slug })}>
							Open detail view
						</a>
						<a
							class="text-cyan"
							href={resolve('/compare')}
							onclick={() => {
								sessionStorage.setItem('cosmos.compare-a', body.slug);
								sessionStorage.setItem('cosmos.compare-b', 'earth');
							}}
						>
							Compare
						</a>
					</div>
				{:else}
					<h1 class="text-2xl font-semibold">Solar System</h1>
					<p class="mt-2 text-sm text-muted">
						Select a world from the list or the scene. Distances, sizes, and orbital periods cannot
						be shown truthfully at the same scale. Cinematic mode favors legibility. Scientific mode
						uses compressed, labeled transforms rather than a true-scale model. The asteroid belt is
						an illustrative particle band, not a catalog of known asteroids.
					</p>
				{/if}
			</div>
		</div>
	</div>
</section>

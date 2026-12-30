<script lang="ts">
	import { onMount } from 'svelte';
	import { page } from '$app/state';
	import { resolve } from '$app/paths';
	import SceneCanvas from '#lib/engine/core/SceneCanvas.svelte';
	import { CELESTIAL_BODIES } from '#lib/constants/planets.js';
	import { captureDiscoveryCard, captureScenePhoto } from '#lib/utils/photo.js';
	import { copyShareLink } from '#lib/utils/share.js';
	import { preferences, updatePreferences } from '#lib/stores/preferences.svelte.js';
	import { unlockAchievement } from '#lib/storage/achievements.js';
	import { consumeShareQuery } from '#lib/utils/share-query.js';

	let slug = $state('earth');
	let preset = $state<'studio' | 'rim' | 'night'>('studio');
	let labels = $state(true);
	let status = $state('');
	let distance = $state(5.4);
	let yaw = $state(0);
	let PhotographerScene = $state<
		typeof import('#lib/features/photographer/PhotographerScene.svelte').default | null
	>(null);
	function resolveBody(next: string) {
		const found =
			CELESTIAL_BODIES.find((item) => item.slug === next) ??
			CELESTIAL_BODIES.find((item) => item.slug === 'earth');
		if (!found) throw new Error('Celestial catalog is empty');
		return found;
	}
	const body = $derived(resolveBody(slug));

	onMount(async () => {
		const pending = consumeShareQuery('/photographer');
		const requested = page.url.searchParams.get('object') ?? pending?.get('object') ?? null;
		const requestedPreset = page.url.searchParams.get('preset') ?? pending?.get('preset') ?? null;
		if (requested && CELESTIAL_BODIES.some((item) => item.slug === requested)) slug = requested;
		if (requestedPreset === 'rim' || requestedPreset === 'night' || requestedPreset === 'studio') {
			preset = requestedPreset;
		}
		PhotographerScene = (await import('#lib/features/photographer/PhotographerScene.svelte'))
			.default;
	});

	function sync() {
		history.replaceState(
			{},
			'',
			`${resolve('/photographer')}?object=${slug}&preset=${preset}&zoom=${distance.toFixed(1)}`
		);
	}

	async function capture(highRes: boolean) {
		const ok = captureScenePhoto(`cosmos-${slug}.png`, highRes ? 2 : 1);
		status = ok ? 'Photograph saved' : 'Capture unavailable in this browser';
		if (ok) await unlockAchievement('photographer');
	}

	function card() {
		const ok = captureDiscoveryCard({
			title: body.name,
			subtitle: `${body.tagline} · ${body.source}`,
			filename: `cosmos-${slug}-card.png`
		});
		status = ok ? 'Discovery card saved' : 'Card capture unavailable';
	}
</script>

<section class="relative min-h-[calc(100vh-var(--header-h))]">
	<div class="absolute inset-0">
		<SceneCanvas>
			{#if PhotographerScene}
				<PhotographerScene {slug} {preset} {distance} {yaw} />
			{/if}
		</SceneCanvas>
	</div>
	{#if labels}
		<p class="absolute top-24 left-6 z-10 rounded-full bg-void/70 px-3 py-1 text-sm">{body.name}</p>
	{/if}
	<div class="relative z-10 flex min-h-[calc(100vh-var(--header-h))] flex-col justify-end p-4">
		<div class="glass mx-auto w-full max-w-3xl rounded-2xl p-4">
			<p class="text-xs tracking-[0.2em] text-cyan">COSMIC PHOTOGRAPHER</p>
			<h1 class="mt-2 text-3xl font-semibold">Frame a world</h1>
			<p class="mt-2 text-sm text-muted">
				Orbit, zoom, and light the scene, then capture a high-resolution still or a discovery card.
				Planet surfaces remain procedural visualizations.
			</p>
			<div class="mt-4 grid gap-3 md:grid-cols-3">
				<label class="text-sm">
					Object
					<select
						class="mt-1 min-h-11 w-full rounded-xl border border-line bg-deep px-3"
						bind:value={slug}
						onchange={sync}
					>
						{#each CELESTIAL_BODIES as item (item.slug)}
							<option value={item.slug}>{item.name}</option>
						{/each}
					</select>
				</label>
				<label class="text-sm">
					Lighting
					<select
						class="mt-1 min-h-11 w-full rounded-xl border border-line bg-deep px-3"
						bind:value={preset}
						onchange={sync}
					>
						<option value="studio">Studio</option>
						<option value="rim">Rim light</option>
						<option value="night">Night</option>
					</select>
				</label>
				<label class="flex items-center gap-2 text-sm">
					<input type="checkbox" bind:checked={labels} />
					Show object label
				</label>
			</div>
			<div class="mt-3 grid gap-3 md:grid-cols-2">
				<label class="text-sm">
					Zoom and framing
					<input
						class="mt-2 w-full"
						type="range"
						min="3.2"
						max="9"
						step="0.1"
						bind:value={distance}
						oninput={sync}
					/>
				</label>
				<label class="text-sm">
					Camera rotation
					<input class="mt-2 w-full" type="range" min="-180" max="180" step="1" bind:value={yaw} />
				</label>
			</div>
			<div class="mt-4 flex flex-wrap gap-2">
				<button
					class="min-h-11 rounded-full bg-blue px-4 text-sm text-white"
					onclick={() => capture(true)}
				>
					Capture high-resolution still
				</button>
				<button class="min-h-11 rounded-full border border-line px-4 text-sm" onclick={card}>
					Save discovery card
				</button>
				<button
					class="min-h-11 rounded-full border border-line px-4 text-sm"
					onclick={() => updatePreferences({ cinematicUi: !preferences.cinematicUi })}
				>
					{preferences.cinematicUi ? 'Show interface' : 'Hide interface'}
				</button>
				<button
					class="min-h-11 rounded-full border border-line px-4 text-sm"
					onclick={async () => {
						status = (await copyShareLink()) ? 'Link copied' : 'Could not copy link';
					}}
				>
					Copy share link
				</button>
			</div>
			{#if status}
				<p class="mt-2 text-xs text-muted">{status}</p>
			{/if}
		</div>
	</div>
</section>

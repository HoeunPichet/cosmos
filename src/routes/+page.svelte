<script lang="ts">
	import { onMount } from 'svelte';
	import SceneCanvas from '#lib/engine/core/SceneCanvas.svelte';
	import Button from '#lib/components/ui/Button.svelte';
	import StatusBanner from '#lib/components/ui/StatusBanner.svelte';
	import { getTodayApod } from '#lib/data/providers/apod.js';
	import type { ApodItem, Result } from '#lib/types/models.js';
	import { SITE } from '#lib/constants/site.js';
	import { reducedMotionEnabled } from '#lib/stores/preferences.svelte.js';

	let apod = $state<Result<ApodItem> | null>(null);
	let HomeScene = $state<typeof import('#lib/features/universe/HomeScene.svelte').default | null>(
		null
	);

	onMount(async () => {
		HomeScene = (await import('#lib/features/universe/HomeScene.svelte')).default;
		apod = await getTodayApod();
		if (!reducedMotionEnabled()) {
			const { gsap } = await import('gsap');
			gsap.from('.fade-up', {
				y: 16,
				opacity: 0,
				stagger: 0.08,
				duration: 0.55,
				ease: 'power2.out'
			});
		}
	});

	const featured = $derived(apod ? (apod.ok ? apod.data : apod.fallback) : null);
</script>

<section class="relative min-h-[calc(100vh-var(--header-h))]">
	<div class="absolute inset-0">
		<SceneCanvas>
			{#if HomeScene}
				<HomeScene />
			{/if}
		</SceneCanvas>
		<div class="scene-scrim pointer-events-none absolute inset-0"></div>
	</div>

	<div
		class="relative z-10 mx-auto flex min-h-[calc(100vh-var(--header-h))] max-w-6xl flex-col justify-end gap-8 px-4 py-10 lg:flex-row lg:items-end lg:justify-between"
	>
		<div class="fade-up max-w-xl">
			<p class="text-xs tracking-[0.28em] text-cyan">INTERACTIVE UNIVERSE EXPLORER</p>
			<h1 class="mt-3 text-5xl font-semibold tracking-tight md:text-7xl">{SITE.name}</h1>
			<p class="mt-4 max-w-md text-lg text-muted">{SITE.tagline}</p>
			<div class="mt-6 flex flex-wrap gap-3">
				<Button href="/solar-system">Enter the Solar System</Button>
				<Button href="/light-time" variant="ghost">Travel by light-time</Button>
				<Button href="/scale" variant="ghost">Explore cosmic scale</Button>
			</div>
			<p class="mt-4 text-xs text-muted">
				Press Ctrl/Cmd + K to search. The 3D Earth is an artistic visualization.
			</p>
		</div>

		<aside class="glass fade-up w-full max-w-md rounded-2xl p-4">
			<p class="text-xs tracking-[0.2em] text-muted">ASTRONOMY PICTURE OF THE DAY</p>
			{#if !apod}
				<p class="mt-3 text-sm text-muted">Loading today’s NASA Science APOD…</p>
			{:else if featured}
				{#if !apod.ok}
					<div class="mt-3">
						<StatusBanner
							tone="warning"
							title="Live APOD unavailable"
							message="Showing clearly labeled sample content so the page remains usable."
						/>
					</div>
				{/if}
				{#if featured.imageUrl}
					<img
						src={featured.imageUrl}
						alt={featured.alt ?? featured.title}
						class="mt-3 h-40 w-full rounded-xl object-cover"
					/>
				{/if}
				<h2 class="mt-3 text-lg font-medium">{featured.title}</h2>
				<p class="mt-2 line-clamp-4 text-sm text-muted">{featured.explanation}</p>
				<p class="mt-2 text-xs text-muted">
					{featured.date} · {featured.credit ?? 'Credit unavailable'}
					{#if apod.ok}
						· {apod.origin}{/if}
				</p>
				<a
					class="mt-3 inline-block text-sm text-cyan"
					href={featured.pageUrl}
					rel="external noreferrer"
				>
					Open source page
				</a>
			{/if}
		</aside>
	</div>
</section>

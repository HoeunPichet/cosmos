<script lang="ts">
	import { onMount } from 'svelte';
	import { Dialog } from 'bits-ui';
	import StatusBanner from '#lib/components/ui/StatusBanner.svelte';
	import FavoriteButton from '#lib/components/ui/FavoriteButton.svelte';
	import { searchGallery } from '#lib/data/providers/gallery.js';
	import type { GalleryItem, Result } from '#lib/types/models.js';

	let query = $state('nebula');
	let result = $state<Result<GalleryItem[]> | null>(null);
	let active = $state<GalleryItem | null>(null);

	async function load() {
		result = await searchGallery(query);
	}

	onMount(load);

	const items = $derived(result ? (result.ok ? result.data : (result.fallback ?? [])) : []);
</script>

<section class="mx-auto max-w-6xl px-4 py-8">
	<p class="text-xs tracking-[0.2em] text-cyan">NASA IMAGE LIBRARY</p>
	<h1 class="mt-2 text-4xl font-semibold">Cosmic gallery</h1>
	<form
		class="mt-4 flex flex-col gap-2 sm:flex-row"
		onsubmit={(event) => {
			event.preventDefault();
			void load();
		}}
	>
		<label class="sr-only" for="gallery-q">Search gallery</label>
		<input
			id="gallery-q"
			class="min-h-11 flex-1 rounded-xl border border-line bg-deep px-3"
			bind:value={query}
		/>
		<button class="min-h-11 rounded-full bg-blue px-4 text-sm text-white" type="submit">
			Search
		</button>
	</form>

	{#if result && !result.ok}
		<div class="mt-4">
			<StatusBanner
				tone="warning"
				title="Gallery fallback"
				message="Live NASA imagery could not be loaded."
			/>
		</div>
	{/if}

	{#if !result}
		<p class="mt-6 text-sm text-muted">Loading NASA imagery…</p>
	{/if}

	<div class="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
		{#each items as item (item.id)}
			<button class="glass overflow-hidden rounded-2xl text-left" onclick={() => (active = item)}>
				{#if item.thumbUrl}
					<img src={item.thumbUrl} alt={item.title} class="h-44 w-full object-cover" />
				{:else}
					<div class="flex h-44 items-center justify-center text-sm text-muted">
						Image unavailable
					</div>
				{/if}
				<div class="p-3">
					<p class="text-sm">{item.title}</p>
					<p class="mt-1 text-xs text-muted">{item.credit}</p>
				</div>
			</button>
		{/each}
	</div>
</section>

<Dialog.Root
	open={active !== null}
	onOpenChange={(open) => {
		if (!open) active = null;
	}}
>
	<Dialog.Portal>
		<Dialog.Overlay class="fixed inset-0 z-50 bg-void/80" />
		<Dialog.Content
			class="glass fixed top-1/2 left-1/2 z-50 max-h-[90vh] w-[min(48rem,calc(100%-2rem))] -translate-x-1/2 -translate-y-1/2 overflow-auto rounded-3xl"
		>
			{#if active}
				{#if active.imageUrl}
					<img
						src={active.imageUrl}
						alt={active.title}
						class="max-h-[50vh] w-full bg-black object-contain"
					/>
				{/if}
				<div class="p-5">
					<div class="flex items-start justify-between gap-3">
						<Dialog.Title class="text-2xl font-semibold">{active.title}</Dialog.Title>
						<div class="flex items-center gap-2">
							<FavoriteButton id={active.id} kind="gallery" title={active.title} href="/gallery" />
							<Dialog.Close
								class="inline-flex min-h-11 items-center rounded-full border border-line px-3 text-sm text-muted hover:text-soft"
							>
								Close
							</Dialog.Close>
						</div>
					</div>
					<Dialog.Description class="mt-3 text-sm text-muted">
						{active.description || 'No description provided.'}
					</Dialog.Description>
					<p class="mt-3 text-xs text-muted">
						{active.date ?? 'Date unavailable'} · {active.center ?? 'NASA'} · Credit: {active.credit ??
							'Unavailable'}
					</p>
					<a
						class="mt-3 inline-block text-sm text-cyan"
						href={active.href}
						rel="external noreferrer"
					>
						Open NASA record
					</a>
				</div>
			{/if}
		</Dialog.Content>
	</Dialog.Portal>
</Dialog.Root>

<script lang="ts">
	import { goto } from '$app/navigation';
	import { resolve } from '$app/paths';
	import { Dialog } from 'bits-ui';
	import LucideIcon from '#lib/components/ui/LucideIcon.svelte';
	import { searchLocal } from '#lib/data/search.js';
	import { splitHref } from '#lib/utils/href.js';
	import { rememberShareHref } from '#lib/utils/share-query.js';
	import { searchExoplanetsInWorker } from '#lib/workers/client.js';
	import { EXOPLANET_SNAPSHOT } from '#lib/constants/site.js';
	import type { SearchHit } from '#lib/types/models.js';

	let { open = $bindable(false) }: { open?: boolean } = $props();
	let query = $state('');
	let remoteHits = $state<SearchHit[]>([]);
	const hits = $derived([...searchLocal(query), ...remoteHits].slice(0, 16));

	function close() {
		open = false;
		query = '';
		remoteHits = [];
	}

	async function go(href: string) {
		close();
		rememberShareHref(href);
		const { path, query: search } = splitHref(href);
		if (path.startsWith('/planet/')) {
			await goto(resolve('/planet/[slug]', { slug: path.slice(8) }));
			return;
		}
		if (path.startsWith('/object/')) {
			await goto(resolve('/object/[slug]', { slug: path.slice(8) }));
			return;
		}
		if (path.startsWith('/phenomena/') && path !== '/phenomena') {
			await goto(resolve('/phenomena/[slug]', { slug: path.slice(11) }));
			return;
		}
		if (path === '/solar-system') return goto(resolve('/solar-system'));
		if (path === '/journey') {
			if (search) sessionStorage.setItem('cosmos.journey-stop', search.replace('?stop=', ''));
			return goto(resolve('/journey'));
		}
		if (path === '/atlas') return goto(resolve('/atlas'));
		if (path === '/phenomena') return goto(resolve('/phenomena'));
		if (path === '/time-machine') return goto(resolve('/time-machine'));
		if (path === '/earth') return goto(resolve('/earth'));
		if (path === '/exoplanets') {
			const q = decodeURIComponent(search.replace('?q=', ''));
			if (q) sessionStorage.setItem('cosmos.exoplanet-query', q);
			return goto(resolve('/exoplanets'));
		}
		if (path === '/asteroids') return goto(resolve('/asteroids'));
		if (path === '/discoveries') return goto(resolve('/discoveries'));
		if (path === '/gallery') return goto(resolve('/gallery'));
		if (path === '/missions') return goto(resolve('/missions'));
		if (path === '/compare') return goto(resolve('/compare'));
		if (path === '/collection') return goto(resolve('/collection'));
		if (path === '/light-time') return goto(resolve('/light-time'));
		if (path === '/scale') return goto(resolve('/scale'));
		if (path === '/playground') return goto(resolve('/playground'));
		if (path === '/radar') return goto(resolve('/radar'));
		if (path === '/observer') return goto(resolve('/observer'));
		if (path === '/photographer') return goto(resolve('/photographer'));
		if (path === '/passport') return goto(resolve('/passport'));
		await goto(resolve('/'));
	}

	function onKey(event: KeyboardEvent) {
		if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
			event.preventDefault();
			open = !open;
		}
	}

	$effect(() => {
		const needle = query.trim();
		if (needle.length < 2) {
			remoteHits = [];
			return;
		}
		let cancelled = false;
		void fetch(EXOPLANET_SNAPSHOT)
			.then((response) => response.json())
			.then((rows: unknown[]) => searchExoplanetsInWorker(rows, needle, 6))
			.then((items) => {
				if (cancelled) return;
				remoteHits = items.map((item) => ({
					id: `exoplanet:${item.name}`,
					title: item.name,
					subtitle: `Exoplanet · ${item.host}`,
					href: `/exoplanets?q=${encodeURIComponent(item.name)}`,
					kind: 'exoplanet' as const
				}));
			})
			.catch(() => {
				if (!cancelled) remoteHits = [];
			});
		return () => {
			cancelled = true;
		};
	});
</script>

<svelte:window onkeydown={onKey} />

<Dialog.Root bind:open onOpenChange={(next) => !next && close()}>
	<Dialog.Portal>
		<Dialog.Overlay class="fixed inset-0 z-50 bg-void/70" />
		<Dialog.Content
			class="glass fixed top-24 left-1/2 z-50 w-[min(36rem,calc(100%-2rem))] -translate-x-1/2 rounded-2xl p-3"
		>
			<Dialog.Title class="sr-only">Search COSMOS</Dialog.Title>
			<Dialog.Description class="sr-only">
				Find planets, routes, and COSMOS experiences.
			</Dialog.Description>
			<label class="flex items-center gap-2 rounded-xl border border-line bg-void/50 px-3">
				<span class="text-muted"><LucideIcon name="search" size={16} /></span>
				<input
					class="min-h-11 w-full bg-transparent text-sm outline-none"
					placeholder="Search planets, routes, and experiences"
					bind:value={query}
				/>
			</label>
			<ul class="mt-2 max-h-80 overflow-auto">
				{#each hits as hit (hit.id)}
					<li>
						<button
							class="flex w-full flex-col rounded-xl px-3 py-2 text-left hover:bg-white/5"
							onclick={() => go(hit.href)}
						>
							<span class="text-sm text-soft">{hit.title}</span>
							<span class="text-xs text-muted">{hit.subtitle}</span>
						</button>
					</li>
				{:else}
					<li class="px-3 py-4 text-sm text-muted">No matching objects.</li>
				{/each}
			</ul>
		</Dialog.Content>
	</Dialog.Portal>
</Dialog.Root>

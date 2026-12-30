<script lang="ts">
	import { onMount } from 'svelte';
	import { listFavorites, removeFavorite } from '#lib/storage/favorites.js';
	import { clearHistory, listHistory } from '#lib/storage/history.js';
	import { clearLocalDatabase } from '#lib/storage/db.js';
	import { preferences, updatePreferences } from '#lib/stores/preferences.svelte.js';
	import { listAchievements } from '#lib/storage/achievements.js';
	import { ACHIEVEMENT_DEFS } from '#lib/constants/achievements.js';
	import type { Achievement, FavoriteItem, HistoryItem } from '#lib/types/models.js';
	import AppLink from '#lib/components/ui/AppLink.svelte';

	let favorites = $state<FavoriteItem[]>([]);
	let history = $state<HistoryItem[]>([]);
	let achievements = $state<Achievement[]>([]);
	const achievementRows = $derived(
		ACHIEVEMENT_DEFS.map((def) => ({
			...def,
			unlocked: achievements.some((item) => item.id === def.id)
		}))
	);

	async function refresh() {
		favorites = await listFavorites();
		history = await listHistory();
		achievements = await listAchievements();
	}

	onMount(refresh);
</script>

<section class="mx-auto max-w-6xl px-4 py-8">
	<p class="text-xs tracking-[0.2em] text-cyan">THIS DEVICE</p>
	<h1 class="mt-2 text-4xl font-semibold">My collection</h1>
	<p class="mt-3 max-w-2xl text-muted">
		Favorites and history are stored in this browser with IndexedDB. They are not synced, backed up,
		or sent to a COSMOS server.
	</p>

	<div class="mt-6 grid gap-6 lg:grid-cols-2">
		<div class="glass rounded-2xl p-4">
			<h2 class="text-lg font-medium">Favorites</h2>
			{#if favorites.length === 0}
				<p class="mt-3 text-sm text-muted">
					No favorites yet. Save a planet, moon, image, or asteroid from its page.
				</p>
			{:else}
				<ul class="mt-3 grid gap-2">
					{#each favorites as item (item.id)}
						<li
							class="flex items-center justify-between gap-3 rounded-xl border border-line px-3 py-2"
						>
							<AppLink href={item.href} class="text-sm">{item.title}</AppLink>
							<button
								class="text-sm text-muted"
								onclick={async () => {
									await removeFavorite(item.id);
									await refresh();
								}}
							>
								Remove
							</button>
						</li>
					{/each}
				</ul>
			{/if}
		</div>
		<div class="glass rounded-2xl p-4">
			<div class="flex items-center justify-between">
				<h2 class="text-lg font-medium">Recently viewed</h2>
				<button
					class="text-sm text-muted"
					onclick={async () => {
						await clearHistory();
						await refresh();
					}}
				>
					Clear history
				</button>
			</div>
			<ul class="mt-3 grid gap-2">
				{#each history as item (item.id)}
					<li>
						<AppLink class="text-sm text-muted hover:text-soft" href={item.href}>
							{item.title}
						</AppLink>
					</li>
				{:else}
					<li class="text-sm text-muted">No recent objects yet.</li>
				{/each}
			</ul>
		</div>
	</div>

	<div class="glass mt-6 rounded-2xl p-4">
		<h2 class="text-lg font-medium">Exploration achievements</h2>
		<ul class="mt-3 grid gap-2 md:grid-cols-2">
			{#each achievementRows as row (row.id)}
				<li class="rounded-xl border border-line px-3 py-2 text-sm">
					<p class={row.unlocked ? 'text-soft' : 'text-muted'}>{row.title}</p>
					<p class="text-xs text-muted">{row.unlocked ? 'Unlocked' : row.description}</p>
				</li>
			{/each}
		</ul>
	</div>

	<div class="glass mt-6 rounded-2xl p-4">
		<h2 class="text-lg font-medium">Preferences</h2>
		<div class="mt-4 grid gap-4 md:grid-cols-3">
			<label class="text-sm">
				Visual quality
				<select
					class="mt-1 min-h-11 w-full rounded-xl border border-line bg-deep px-3"
					value={preferences.quality}
					onchange={(event) =>
						updatePreferences({ quality: event.currentTarget.value as typeof preferences.quality })}
				>
					<option value="low">Low</option>
					<option value="medium">Medium</option>
					<option value="high">High</option>
				</select>
			</label>
			<label class="text-sm">
				Motion
				<select
					class="mt-1 min-h-11 w-full rounded-xl border border-line bg-deep px-3"
					value={preferences.motion}
					onchange={(event) =>
						updatePreferences({ motion: event.currentTarget.value as typeof preferences.motion })}
				>
					<option value="system">Match system</option>
					<option value="reduced">Reduced</option>
					<option value="full">Full</option>
				</select>
			</label>
			<label class="text-sm">
				Ambient audio volume
				<input
					class="mt-2 w-full"
					type="range"
					min="0"
					max="1"
					step="0.05"
					value={preferences.audioVolume}
					oninput={(event) => updatePreferences({ audioVolume: Number(event.currentTarget.value) })}
				/>
			</label>
			<label class="flex items-center gap-2 text-sm">
				<input
					type="checkbox"
					checked={preferences.showFps}
					onchange={(event) => updatePreferences({ showFps: event.currentTarget.checked })}
				/>
				Show rendering frame rate
			</label>
			<label class="text-sm">
				Optional NASA API key
				<input
					class="mt-1 min-h-11 w-full rounded-xl border border-line bg-deep px-3"
					value={preferences.nasaApiKey}
					oninput={(event) => updatePreferences({ nasaApiKey: event.currentTarget.value })}
					placeholder="Visible in this browser"
				/>
			</label>
		</div>
		<button
			class="mt-4 min-h-11 rounded-full border border-line px-4 text-sm"
			onclick={async () => {
				await clearLocalDatabase();
				await refresh();
			}}
		>
			Clear locally stored data
		</button>
	</div>
</section>

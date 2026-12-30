<script lang="ts">
	import { onMount } from 'svelte';
	import { loadPassportStats, type PassportStats } from '#lib/storage/passport.js';
	import { clearLocalDatabase } from '#lib/storage/db.js';
	import { ACHIEVEMENT_DEFS } from '#lib/constants/achievements.js';
	import { listAchievements } from '#lib/storage/achievements.js';
	import type { Achievement } from '#lib/types/models.js';

	let stats = $state<PassportStats | null>(null);
	let achievements = $state<Achievement[]>([]);
	let status = $state('');

	async function refresh() {
		stats = await loadPassportStats();
		achievements = await listAchievements();
	}

	onMount(refresh);

	function downloadPassport() {
		if (!stats) return;
		const canvas = document.createElement('canvas');
		canvas.width = 1200;
		canvas.height = 760;
		const ctx = canvas.getContext('2d');
		if (!ctx) {
			status = 'Passport image unavailable in this browser';
			return;
		}
		ctx.fillStyle = '#08090d';
		ctx.fillRect(0, 0, canvas.width, canvas.height);
		ctx.fillStyle = '#35d9f2';
		ctx.font = '20px Inter, sans-serif';
		ctx.fillText('COSMOS EXPLORATION PASSPORT', 64, 80);
		ctx.fillStyle = '#e8ecf5';
		ctx.font = '600 48px Inter, sans-serif';
		ctx.fillText('Local explorer', 64, 150);
		ctx.font = '28px Inter, sans-serif';
		ctx.fillText(`Destinations explored: ${stats.explored}`, 64, 240);
		ctx.fillText(`Favorites: ${stats.favorites}`, 64, 290);
		ctx.fillText(`Missions completed: ${stats.completedMissions} / ${stats.missions}`, 64, 340);
		ctx.fillText(`Achievements: ${stats.achievements} / ${stats.achievementTotal}`, 64, 390);
		ctx.fillStyle = '#9aa6bf';
		ctx.font = '22px Inter, sans-serif';
		ctx.fillText(stats.recent.join(' · ') || 'No recent destinations yet', 64, 470);
		ctx.fillText('Stored only in this browser. No account required.', 64, 680);
		const link = document.createElement('a');
		link.href = canvas.toDataURL('image/png');
		link.download = 'cosmos-passport.png';
		link.click();
		status = 'Passport image saved';
	}
</script>

<section class="mx-auto max-w-6xl px-4 py-8">
	<p class="text-xs tracking-[0.2em] text-cyan">LOCAL ONLY</p>
	<h1 class="mt-2 text-4xl font-semibold">Exploration passport</h1>
	<p class="mt-3 max-w-3xl text-muted">
		This passport is assembled from destinations, favorites, missions, and achievements already
		stored in this browser. Nothing is uploaded.
	</p>

	{#if !stats}
		<p class="mt-6 text-sm text-muted">Reading local exploration data…</p>
	{:else}
		<div class="mt-6 grid gap-3 md:grid-cols-4">
			<div class="glass rounded-2xl p-4">
				<p class="text-xs text-muted">Explored</p>
				<p class="mt-2 text-3xl font-semibold">{stats.explored}</p>
			</div>
			<div class="glass rounded-2xl p-4">
				<p class="text-xs text-muted">Favorites</p>
				<p class="mt-2 text-3xl font-semibold">{stats.favorites}</p>
			</div>
			<div class="glass rounded-2xl p-4">
				<p class="text-xs text-muted">Missions completed</p>
				<p class="mt-2 text-3xl font-semibold">{stats.completedMissions}</p>
			</div>
			<div class="glass rounded-2xl p-4">
				<p class="text-xs text-muted">Achievements</p>
				<p class="mt-2 text-3xl font-semibold">{stats.achievements}/{stats.achievementTotal}</p>
			</div>
		</div>
		<div class="glass mt-6 rounded-2xl p-4">
			<h2 class="text-lg font-medium">Recent destinations</h2>
			<ul class="mt-3 grid gap-2 text-sm text-muted">
				{#each stats.recent as title (title)}
					<li>{title}</li>
				{:else}
					<li>No destinations recorded yet. Open a planet, moon, or new experience.</li>
				{/each}
			</ul>
		</div>
		<div class="glass mt-6 rounded-2xl p-4">
			<h2 class="text-lg font-medium">Achievements</h2>
			<ul class="mt-3 grid gap-2 md:grid-cols-2">
				{#each ACHIEVEMENT_DEFS as def (def.id)}
					<li class="rounded-xl border border-line px-3 py-2 text-sm">
						<p>{def.title}</p>
						<p class="text-xs text-muted">
							{achievements.some((item) => item.id === def.id) ? 'Unlocked' : def.description}
						</p>
					</li>
				{/each}
			</ul>
		</div>
		<div class="mt-6 flex flex-wrap gap-2">
			<button
				class="min-h-11 rounded-full bg-blue px-4 text-sm text-white"
				onclick={downloadPassport}
			>
				Download passport card
			</button>
			<button
				class="min-h-11 rounded-full border border-line px-4 text-sm"
				onclick={async () => {
					await clearLocalDatabase();
					await refresh();
					status = 'Local exploration data cleared';
				}}
			>
				Clear personal exploration data
			</button>
		</div>
		{#if status}
			<p class="mt-2 text-xs text-muted">{status}</p>
		{/if}
	{/if}
</section>

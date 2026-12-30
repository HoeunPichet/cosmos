<script lang="ts">
	import { onMount } from 'svelte';
	import {
		addMissionDiscovery,
		addMissionTarget,
		createMission,
		deleteMission,
		listMissions,
		markMissionVisit,
		missionProgress
	} from '#lib/storage/missions.js';
	import { ATLAS_OBJECTS } from '#lib/constants/atlas.js';
	import { unlockAchievement } from '#lib/storage/achievements.js';
	import type { SpaceMission } from '#lib/types/models.js';
	import AppLink from '#lib/components/ui/AppLink.svelte';

	let missions = $state<SpaceMission[]>([]);
	let name = $state('');
	let goal = $state('');
	let activeId = $state('');
	let target = $state('/planet/mars');
	let note = $state('');

	async function refresh() {
		missions = await listMissions();
		if (!activeId && missions[0]) activeId = missions[0].id;
	}

	onMount(refresh);

	const active = $derived(missions.find((mission) => mission.id === activeId) ?? null);

	async function create() {
		const mission = await createMission(name, goal);
		if (!mission) return;
		name = '';
		goal = '';
		activeId = mission.id;
		await unlockAchievement('mission-lead');
		await refresh();
	}
</script>

<section class="mx-auto max-w-6xl px-4 py-8">
	<p class="text-xs tracking-[0.2em] text-cyan">LOCAL ONLY</p>
	<h1 class="mt-2 text-4xl font-semibold">Personal space missions</h1>
	<p class="mt-3 max-w-2xl text-muted">
		Create exploration missions, record discoveries, and track progress in this browser. Nothing is
		uploaded and no account is required.
	</p>

	<form
		class="glass mt-6 grid gap-3 rounded-2xl p-4 md:grid-cols-[1fr_1fr_auto]"
		onsubmit={(event) => {
			event.preventDefault();
			void create();
		}}
	>
		<label class="text-sm">
			Mission name
			<input
				class="mt-1 min-h-11 w-full rounded-xl border border-line bg-deep px-3"
				bind:value={name}
			/>
		</label>
		<label class="text-sm">
			Goal
			<input
				class="mt-1 min-h-11 w-full rounded-xl border border-line bg-deep px-3"
				bind:value={goal}
			/>
		</label>
		<button class="min-h-11 self-end rounded-full bg-blue px-4 text-sm text-white" type="submit">
			Create mission
		</button>
	</form>

	<div class="mt-6 grid gap-6 lg:grid-cols-[16rem_1fr]">
		<div class="glass rounded-2xl p-3">
			{#each missions as mission (mission.id)}
				<button
					class={[
						'mb-1 w-full rounded-xl px-3 py-2 text-left text-sm',
						activeId === mission.id && 'bg-white/10'
					]}
					onclick={() => (activeId = mission.id)}
				>
					{mission.name}
				</button>
			{:else}
				<p class="px-2 py-3 text-sm text-muted">No missions yet.</p>
			{/each}
		</div>

		{#if active}
			<div class="glass rounded-2xl p-4">
				<div class="flex items-start justify-between gap-3">
					<div>
						<h2 class="text-2xl font-semibold">{active.name}</h2>
						<p class="mt-1 text-sm text-muted">{active.goal}</p>
					</div>
					<button
						class="text-sm text-muted"
						onclick={async () => {
							await deleteMission(active.id);
							activeId = '';
							await refresh();
						}}
					>
						Delete
					</button>
				</div>
				<p class="mt-3 text-sm">Progress: {missionProgress(active)}%</p>
				<div class="mt-4 grid gap-3 md:grid-cols-[1fr_auto]">
					<label class="text-sm">
						Add target
						<select
							class="mt-1 min-h-11 w-full rounded-xl border border-line bg-deep px-3"
							bind:value={target}
						>
							{#each ATLAS_OBJECTS as item (`${item.kind}:${item.slug}`)}
								<option value={item.href}>{item.name}</option>
							{/each}
						</select>
					</label>
					<button
						class="min-h-11 self-end rounded-full border border-line px-4 text-sm"
						onclick={async () => {
							await addMissionTarget(active.id, target);
							await refresh();
						}}
					>
						Add target
					</button>
				</div>
				<ul class="mt-4 grid gap-2">
					{#each active.targets as href (href)}
						<li
							class="flex items-center justify-between gap-3 rounded-xl border border-line px-3 py-2"
						>
							<AppLink class="text-sm" {href}>{href}</AppLink>
							<button
								class="text-sm text-cyan"
								onclick={async () => {
									await markMissionVisit(active.id, href);
									await refresh();
								}}
							>
								{active.visited.includes(href) ? 'Visited' : 'Mark visited'}
							</button>
						</li>
					{/each}
				</ul>
				<label class="mt-4 block text-sm">
					Discovery note
					<textarea
						class="mt-1 min-h-24 w-full rounded-xl border border-line bg-deep px-3 py-2"
						bind:value={note}></textarea>
				</label>
				<button
					class="mt-2 min-h-11 rounded-full border border-line px-4 text-sm"
					onclick={async () => {
						if (!note.trim()) return;
						await addMissionDiscovery(active.id, {
							title: active.name,
							href: active.targets[0] ?? '/missions',
							note
						});
						note = '';
						await refresh();
					}}
				>
					Record discovery
				</button>
				<ul class="mt-4 grid gap-2 text-sm text-muted">
					{#each active.discoveries as discovery (discovery.id)}
						<li>{discovery.note}</li>
					{/each}
				</ul>
			</div>
		{/if}
	</div>
</section>

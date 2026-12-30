<script lang="ts">
	import { page } from '$app/state';
	import LucideIcon from '#lib/components/ui/LucideIcon.svelte';
	import { MORE_NAV_ITEMS, NAV_ITEMS } from '#lib/constants/navigation.js';
	import CommandPalette from '#lib/components/navigation/CommandPalette.svelte';
	import { resolve } from '$app/paths';
	import { preferences, updatePreferences } from '#lib/stores/preferences.svelte.js';
	import { startAmbient, stopAmbient } from '#lib/audio/ambient.js';
	import KeyboardShortcuts from '#lib/components/navigation/KeyboardShortcuts.svelte';

	let menuOpen = $state(false);
	let moreOpen = $state(false);
	let searchOpen = $state(false);
	let shortcutsOpen = $state(false);

	function isActive(href: string) {
		return page.url.pathname === href;
	}

	async function toggleAudio() {
		const next = !preferences.audioEnabled;
		updatePreferences({ audioEnabled: next });
		if (next) await startAmbient(preferences.audioVolume);
		else stopAmbient();
	}
</script>

{#if !preferences.cinematicUi}
	<header class="pointer-events-none fixed inset-x-0 top-0 z-40 px-4 pt-4">
		<div
			class="glass pointer-events-auto mx-auto flex max-w-6xl items-center justify-between rounded-full px-3 py-2"
		>
			<a
				href={resolve('/')}
				class="flex items-center gap-2 px-2 text-sm font-semibold tracking-[0.22em]"
			>
				<span class="h-2.5 w-2.5 rounded-full bg-cyan shadow-[0_0_16px_#35d9f2]"></span>
				COSMOS
			</a>
			<nav class="hidden items-center gap-1 xl:flex" aria-label="Primary">
				{#each NAV_ITEMS as item (item.href)}
					<a
						href={resolve(item.href)}
						class={[
							'rounded-full px-3 py-2 text-sm',
							isActive(item.href) ? 'bg-white/10 text-soft' : 'text-muted hover:text-soft'
						]}
						aria-current={isActive(item.href) ? 'page' : undefined}
					>
						{item.label}
					</a>
				{/each}
				<div class="relative">
					<button
						class="rounded-full px-3 py-2 text-sm text-muted hover:text-soft"
						onclick={() => (moreOpen = !moreOpen)}
						aria-expanded={moreOpen}
						aria-haspopup="true"
					>
						Explore
					</button>
					{#if moreOpen}
						<div class="glass absolute top-12 right-0 grid min-w-48 gap-1 rounded-2xl p-2">
							{#each MORE_NAV_ITEMS as item (item.href)}
								<a
									class="rounded-xl px-3 py-2 text-sm text-soft hover:bg-white/5"
									href={resolve(item.href)}
									onclick={() => (moreOpen = false)}
								>
									{item.label}
								</a>
							{/each}
						</div>
					{/if}
				</div>
			</nav>
			<div class="flex items-center gap-1">
				<button
					class="inline-flex min-h-11 min-w-11 items-center justify-center rounded-full text-muted hover:text-soft"
					onclick={toggleAudio}
					aria-pressed={preferences.audioEnabled}
					aria-label={preferences.audioEnabled ? 'Mute ambient audio' : 'Play ambient audio'}
				>
					{preferences.audioEnabled ? 'Mute' : 'Audio'}
				</button>
				<button
					class="inline-flex min-h-11 min-w-11 items-center justify-center rounded-full text-muted hover:text-soft"
					onclick={() => (searchOpen = true)}
					aria-label="Search"
				>
					<LucideIcon name="search" />
				</button>
				<button
					class="inline-flex min-h-11 min-w-11 items-center justify-center rounded-full text-muted hover:text-soft xl:hidden"
					onclick={() => (menuOpen = !menuOpen)}
					aria-expanded={menuOpen}
					aria-label="Open menu"
				>
					{#if menuOpen}<LucideIcon name="x" />{:else}<LucideIcon name="menu" />{/if}
				</button>
			</div>
		</div>
		{#if menuOpen}
			<nav
				class="glass pointer-events-auto mx-auto mt-2 grid max-w-6xl gap-1 rounded-2xl p-2 xl:hidden"
				aria-label="Mobile"
			>
				{#each [...NAV_ITEMS, ...MORE_NAV_ITEMS] as item (item.href)}
					<a
						class="rounded-xl px-3 py-3 text-sm text-soft hover:bg-white/5"
						href={resolve(item.href)}
						onclick={() => (menuOpen = false)}
					>
						{item.label}
					</a>
				{/each}
			</nav>
		{/if}
	</header>
{:else}
	<div class="fixed top-4 right-4 z-40">
		<button
			class="glass min-h-11 rounded-full px-4 text-sm"
			onclick={() => updatePreferences({ cinematicUi: false })}
		>
			Exit cinematic mode
		</button>
	</div>
{/if}

<CommandPalette bind:open={searchOpen} />
<KeyboardShortcuts bind:open={shortcutsOpen} onSearch={() => (searchOpen = true)} />

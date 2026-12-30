<script lang="ts">
	import { unlockAchievement } from '#lib/storage/achievements.js';
	import { captureScenePhoto } from '#lib/utils/photo.js';
	import { copyShareLink } from '#lib/utils/share.js';
	import { preferences, updatePreferences } from '#lib/stores/preferences.svelte.js';

	let { photoName = 'cosmos-scene.png' }: { photoName?: string } = $props();
	let status = $state('');

	async function share() {
		status = (await copyShareLink()) ? 'Link copied' : 'Could not copy link';
	}

	async function photo() {
		const ok = captureScenePhoto(photoName);
		status = ok ? 'Photo saved' : 'Photo capture unavailable';
		if (ok) await unlockAchievement('photographer');
	}
</script>

<div class="flex flex-wrap items-center gap-2">
	<button class="min-h-11 rounded-full border border-line px-3 text-sm" onclick={share}>
		Copy share link
	</button>
	<button class="min-h-11 rounded-full border border-line px-3 text-sm" onclick={photo}>
		Photo mode
	</button>
	<button
		class="min-h-11 rounded-full border border-line px-3 text-sm"
		onclick={() => updatePreferences({ cinematicUi: !preferences.cinematicUi })}
	>
		{preferences.cinematicUi ? 'Show interface' : 'Hide interface'}
	</button>
	{#if status}
		<span class="text-xs text-muted">{status}</span>
	{/if}
</div>

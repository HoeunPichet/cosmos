<script lang="ts">
	import LucideIcon from '#lib/components/ui/LucideIcon.svelte';
	import { onMount } from 'svelte';
	import { isFavorite, toggleFavorite } from '#lib/storage/favorites.js';
	import { unlockAchievement } from '#lib/storage/achievements.js';
	import type { CelestialKind } from '#lib/types/models.js';

	let {
		id,
		kind,
		title,
		href,
		subtitle
	}: {
		id: string;
		kind: CelestialKind;
		title: string;
		href: string;
		subtitle?: string;
	} = $props();

	let saved = $state(false);

	onMount(async () => {
		saved = await isFavorite(id);
	});

	async function toggle() {
		saved = await toggleFavorite({ id, kind, title, href, subtitle });
		if (saved) await unlockAchievement('archivist');
	}
</script>

<button
	class="inline-flex min-h-11 min-w-11 items-center justify-center rounded-full border border-line bg-white/5 text-soft hover:bg-white/10"
	onclick={toggle}
	aria-pressed={saved}
	aria-label={saved ? `Remove ${title} from favorites` : `Save ${title} to favorites`}
>
	<LucideIcon name="star" fill={saved ? 'currentColor' : 'none'} />
</button>

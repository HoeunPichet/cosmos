<script lang="ts">
	import './layout.css';
	import favicon from '#lib/assets/favicon.svg';
	import AppHeader from '#lib/components/navigation/AppHeader.svelte';
	import AppFooter from '#lib/components/layout/AppFooter.svelte';
	import { hydratePreferences, preferences } from '#lib/stores/preferences.svelte.js';
	import { onMount } from 'svelte';
	import { afterNavigate } from '$app/navigation';
	import { reducedMotionEnabled } from '#lib/stores/preferences.svelte.js';
	import type { LayoutProps } from './$types';

	let { children }: LayoutProps = $props();
	let entered = $state(false);

	onMount(() => {
		hydratePreferences();
		entered = true;
	});

	afterNavigate(() => {
		entered = false;
		requestAnimationFrame(() => {
			entered = true;
		});
	});
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
	<link rel="manifest" href="/manifest.webmanifest" />
	<title>COSMOS — Interactive Universe Explorer</title>
</svelte:head>

<a class="skip-link" href="#main">Skip to content</a>
<AppHeader />
<main
	id="main"
	class={[
		'min-h-screen',
		preferences.cinematicUi ? 'pt-0' : 'pt-[var(--header-h)]',
		entered || reducedMotionEnabled() ? 'opacity-100' : 'opacity-0',
		'transition-opacity duration-300'
	]}
>
	{@render children()}
</main>
{#if !preferences.cinematicUi}
	<AppFooter />
{/if}

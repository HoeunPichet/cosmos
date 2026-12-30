<script lang="ts">
	import type { Snippet } from 'svelte';
	import { resolve } from '$app/paths';
	import { rememberShareHref } from '#lib/utils/share-query.js';

	let {
		href,
		class: className = '',
		ariaLabel,
		children
	}: {
		href: string;
		class?: string;
		ariaLabel?: string;
		children: Snippet;
	} = $props();

	const path = $derived(href.split('?')[0] ?? href);
	const slug = $derived(path.split('/').filter(Boolean).at(-1) ?? '');

	function rememberQuery() {
		rememberShareHref(href);
		if (!href.includes('?')) return;
		const stop = href.split('stop=')[1];
		if (stop) sessionStorage.setItem('cosmos.journey-stop', stop);
	}
</script>

{#if path.startsWith('/planet/')}
	<a href={resolve('/planet/[slug]', { slug })} class={className} aria-label={ariaLabel}>
		{@render children()}
	</a>
{:else if path.startsWith('/object/')}
	<a href={resolve('/object/[slug]', { slug })} class={className} aria-label={ariaLabel}>
		{@render children()}
	</a>
{:else if path.startsWith('/phenomena/') && path !== '/phenomena'}
	<a href={resolve('/phenomena/[slug]', { slug })} class={className} aria-label={ariaLabel}>
		{@render children()}
	</a>
{:else if path === '/solar-system'}
	<a href={resolve('/solar-system')} class={className} aria-label={ariaLabel}>
		{@render children()}
	</a>
{:else if path === '/journey'}
	<a href={resolve('/journey')} class={className} aria-label={ariaLabel} onclick={rememberQuery}>
		{@render children()}
	</a>
{:else if path === '/atlas'}
	<a href={resolve('/atlas')} class={className} aria-label={ariaLabel}>{@render children()}</a>
{:else if path === '/phenomena'}
	<a href={resolve('/phenomena')} class={className} aria-label={ariaLabel}>{@render children()}</a>
{:else if path === '/time-machine'}
	<a href={resolve('/time-machine')} class={className} aria-label={ariaLabel}>
		{@render children()}
	</a>
{:else if path === '/earth'}
	<a href={resolve('/earth')} class={className} aria-label={ariaLabel}>{@render children()}</a>
{:else if path === '/exoplanets'}
	<a href={resolve('/exoplanets')} class={className} aria-label={ariaLabel}>{@render children()}</a>
{:else if path === '/asteroids'}
	<a href={resolve('/asteroids')} class={className} aria-label={ariaLabel}>{@render children()}</a>
{:else if path === '/discoveries'}
	<a href={resolve('/discoveries')} class={className} aria-label={ariaLabel}>
		{@render children()}
	</a>
{:else if path === '/gallery'}
	<a href={resolve('/gallery')} class={className} aria-label={ariaLabel}>{@render children()}</a>
{:else if path === '/missions'}
	<a href={resolve('/missions')} class={className} aria-label={ariaLabel}>{@render children()}</a>
{:else if path === '/compare'}
	<a href={resolve('/compare')} class={className} aria-label={ariaLabel}>{@render children()}</a>
{:else if path === '/collection'}
	<a href={resolve('/collection')} class={className} aria-label={ariaLabel}>{@render children()}</a>
{:else if path === '/light-time'}
	<a href={resolve('/light-time')} class={className} aria-label={ariaLabel} onclick={rememberQuery}>
		{@render children()}
	</a>
{:else if path === '/scale'}
	<a href={resolve('/scale')} class={className} aria-label={ariaLabel} onclick={rememberQuery}>
		{@render children()}
	</a>
{:else if path === '/playground'}
	<a href={resolve('/playground')} class={className} aria-label={ariaLabel}>{@render children()}</a>
{:else if path === '/radar'}
	<a href={resolve('/radar')} class={className} aria-label={ariaLabel}>{@render children()}</a>
{:else if path === '/observer'}
	<a href={resolve('/observer')} class={className} aria-label={ariaLabel} onclick={rememberQuery}>
		{@render children()}
	</a>
{:else if path === '/photographer'}
	<a
		href={resolve('/photographer')}
		class={className}
		aria-label={ariaLabel}
		onclick={rememberQuery}
	>
		{@render children()}
	</a>
{:else if path === '/passport'}
	<a href={resolve('/passport')} class={className} aria-label={ariaLabel}>{@render children()}</a>
{:else}
	<a href={resolve('/')} class={className} aria-label={ariaLabel}>{@render children()}</a>
{/if}

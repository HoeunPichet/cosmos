<script lang="ts">
	import type { Snippet } from 'svelte';
	import AppLink from '#lib/components/ui/AppLink.svelte';

	let {
		children,
		href,
		variant = 'primary',
		type = 'button',
		disabled = false,
		onclick,
		ariaLabel
	}: {
		children: Snippet;
		href?: string;
		variant?: 'primary' | 'ghost' | 'quiet';
		type?: 'button' | 'submit';
		disabled?: boolean;
		onclick?: () => void;
		ariaLabel?: string;
	} = $props();

	const classes = $derived(
		[
			'inline-flex min-h-11 items-center justify-center gap-2 rounded-full px-4 text-sm font-medium transition',
			variant === 'primary' && 'bg-blue text-white hover:bg-blue/90',
			variant === 'ghost' && 'border border-line bg-white/5 text-soft hover:bg-white/10',
			variant === 'quiet' && 'text-muted hover:text-soft',
			disabled && 'pointer-events-none opacity-50'
		]
			.filter(Boolean)
			.join(' ')
	);
</script>

{#if href}
	<AppLink {href} class={classes} {ariaLabel}>{@render children()}</AppLink>
{:else}
	<button {type} class={classes} {disabled} {onclick} aria-label={ariaLabel}>
		{@render children()}
	</button>
{/if}

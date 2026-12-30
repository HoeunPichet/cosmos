<script lang="ts">
	let {
		name,
		size = 18,
		fill = 'none'
	}: {
		name: 'menu' | 'search' | 'x' | 'star';
		size?: number;
		fill?: string;
	} = $props();

	const paths: Record<typeof name, string[]> = {
		menu: ['M4 5h16', 'M4 12h16', 'M4 19h16'],
		search: ['m21 21-4.3-4.3'],
		x: ['M18 6 6 18', 'm6 6 12 12'],
		star: [
			'M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.12 2.12 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.12 2.12 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.12 2.12 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.12 2.12 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.12 2.12 0 0 0 1.597-1.16z'
		]
	};
</script>

<svg
	xmlns="http://www.w3.org/2000/svg"
	width={size}
	height={size}
	viewBox="0 0 24 24"
	{fill}
	stroke="currentColor"
	stroke-width="2"
	stroke-linecap="round"
	stroke-linejoin="round"
	aria-hidden="true"
>
	{#each paths[name] as d (d)}
		<path {d} />
	{/each}
	{#if name === 'search'}
		<circle cx="11" cy="11" r="8" fill="none" />
	{/if}
</svg>

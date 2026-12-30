<script lang="ts">
	import { PHENOMENA } from '#lib/constants/phenomena.js';
	import { resolve } from '$app/paths';
</script>

<section class="mx-auto max-w-6xl px-4 py-8">
	<p class="text-xs tracking-[0.2em] text-cyan">EDUCATIONAL SIMULATIONS</p>
	<h1 class="mt-2 text-4xl font-semibold">Cosmic phenomena</h1>
	<p class="mt-3 max-w-2xl text-muted">
		Interactive models of extreme astrophysical objects. Each simulation separates the scientific
		idea from the artistic choices used to draw it.
	</p>
	<div class="mt-6 grid gap-4 md:grid-cols-2">
		{#each PHENOMENA as item (item.slug)}
			<a class="glass rounded-2xl p-5" href={resolve('/phenomena/[slug]', { slug: item.slug })}>
				<h2 class="text-2xl font-medium">{item.name}</h2>
				<p class="mt-2 text-sm text-muted">{item.tagline}</p>
			</a>
		{/each}
	</div>
</section>

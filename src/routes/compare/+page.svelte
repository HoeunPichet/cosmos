<script lang="ts">
	import { page } from '$app/state';
	import { CELESTIAL_BODIES, getBody } from '#lib/constants/planets.js';
	import { formatMass, formatNumber } from '#lib/utils/format.js';
	import { onMount } from 'svelte';

	let left = $state('earth');
	let right = $state('mars');

	onMount(() => {
		left = page.url.searchParams.get('a') ?? sessionStorage.getItem('cosmos.compare-a') ?? 'earth';
		right = page.url.searchParams.get('b') ?? sessionStorage.getItem('cosmos.compare-b') ?? 'mars';
		sessionStorage.removeItem('cosmos.compare-a');
		sessionStorage.removeItem('cosmos.compare-b');
	});

	const a = $derived(getBody(left) ?? getBody('earth')!);
	const b = $derived(getBody(right) ?? getBody('mars')!);
</script>

<section class="mx-auto max-w-6xl px-4 py-8">
	<p class="text-xs tracking-[0.2em] text-cyan">SIDE BY SIDE</p>
	<h1 class="mt-2 text-4xl font-semibold">Compare worlds</h1>
	<p class="mt-3 max-w-2xl text-muted">
		Compare published reference facts. The values come from NASA fact sheets, not live telemetry.
	</p>
	<div class="mt-6 grid gap-3 md:grid-cols-2">
		<label class="text-sm">
			First world
			<select
				class="mt-1 min-h-11 w-full rounded-xl border border-line bg-deep px-3"
				bind:value={left}
			>
				{#each CELESTIAL_BODIES as body (body.slug)}
					<option value={body.slug}>{body.name}</option>
				{/each}
			</select>
		</label>
		<label class="text-sm">
			Second world
			<select
				class="mt-1 min-h-11 w-full rounded-xl border border-line bg-deep px-3"
				bind:value={right}
			>
				{#each CELESTIAL_BODIES as body (body.slug)}
					<option value={body.slug}>{body.name}</option>
				{/each}
			</select>
		</label>
	</div>
	<div class="mt-6 overflow-auto">
		<table class="w-full min-w-[32rem] text-left text-sm">
			<thead>
				<tr class="text-muted">
					<th class="py-2">Property</th>
					<th>{a.name}</th>
					<th>{b.name}</th>
				</tr>
			</thead>
			<tbody>
				<tr class="border-t border-line">
					<td class="py-2 text-muted">Radius</td>
					<td>{formatNumber(a.radiusKm, 1)} km</td>
					<td>{formatNumber(b.radiusKm, 1)} km</td>
				</tr>
				<tr class="border-t border-line">
					<td class="py-2 text-muted">Mass</td>
					<td>{formatMass(a.massKg)}</td>
					<td>{formatMass(b.massKg)}</td>
				</tr>
				<tr class="border-t border-line">
					<td class="py-2 text-muted">Gravity</td>
					<td>{a.gravityMs2 ?? 'Unavailable'} m/s²</td>
					<td>{b.gravityMs2 ?? 'Unavailable'} m/s²</td>
				</tr>
				<tr class="border-t border-line">
					<td class="py-2 text-muted">Day length</td>
					<td>{a.dayHours ?? 'Unavailable'} h</td>
					<td>{b.dayHours ?? 'Unavailable'} h</td>
				</tr>
				<tr class="border-t border-line">
					<td class="py-2 text-muted">Moons</td>
					<td>{a.moons}</td>
					<td>{b.moons}</td>
				</tr>
			</tbody>
		</table>
	</div>
</section>

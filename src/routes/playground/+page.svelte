<script lang="ts">
	import { onMount } from 'svelte';
	import SceneCanvas from '#lib/engine/core/SceneCanvas.svelte';
	import ExperienceTools from '#lib/components/experience/ExperienceTools.svelte';
	import StatusBanner from '#lib/components/ui/StatusBanner.svelte';
	import {
		circularVelocityMs,
		classifyOrbit,
		escapeVelocityMs,
		schwarzschildRadiusM,
		solarMassesToKg
	} from '#lib/science/playground.js';
	import { unlockAchievement } from '#lib/storage/achievements.js';

	type Lab = 'orbits' | 'black-hole' | 'lensing' | 'stars';
	let lab = $state<Lab>('orbits');
	let massEarth = $state(1);
	let speedFactor = $state(1);
	let distance = $state(3.2);
	let holeMass = $state(10);
	let lensMass = $state(1.2);
	let alignment = $state(0);
	let playing = $state(true);
	let OrbitScene = $state<
		typeof import('#lib/features/playground/OrbitPlaygroundScene.svelte').default | null
	>(null);
	let LensScene = $state<
		typeof import('#lib/features/playground/LensPlaygroundScene.svelte').default | null
	>(null);
	let PhenomenaScene = $state<
		typeof import('#lib/features/phenomena/PhenomenaScene.svelte').default | null
	>(null);

	const massKg = $derived(massEarth * 5.972e24);
	const radiusM = $derived(distance * 1_000_000);
	const circular = $derived(circularVelocityMs(massKg, radiusM));
	const escape = $derived(escapeVelocityMs(massKg, radiusM));
	const regime = $derived(classifyOrbit(circular * speedFactor, circular, escape));
	const horizonKm = $derived(schwarzschildRadiusM(solarMassesToKg(holeMass)) / 1000);

	onMount(async () => {
		OrbitScene = (await import('#lib/features/playground/OrbitPlaygroundScene.svelte')).default;
		LensScene = (await import('#lib/features/playground/LensPlaygroundScene.svelte')).default;
		PhenomenaScene = (await import('#lib/features/phenomena/PhenomenaScene.svelte')).default;
		await unlockAchievement('playground-experimenter');
	});
</script>

<section class="mx-auto max-w-6xl px-4 py-6">
	<p class="text-xs tracking-[0.2em] text-cyan">TEACHING LABORATORY</p>
	<h1 class="mt-2 text-4xl font-semibold">Cosmic Physics Playground</h1>
	<p class="mt-3 max-w-3xl text-muted">
		Change masses, speeds, and alignments to see how gravity organizes motion and light. These are
		educational models with stated limits, not research simulations.
	</p>
	<div class="mt-4 flex flex-wrap gap-2">
		{#each [['orbits', 'Gravity and orbits'], ['black-hole', 'Black hole'], ['lensing', 'Lensing'], ['stars', 'Supernova and neutron stars']] as item (item[0])}
			<button
				class={[
					'min-h-11 rounded-full px-4 text-sm',
					lab === item[0] ? 'bg-blue text-white' : 'border border-line'
				]}
				onclick={() => (lab = item[0] as Lab)}
			>
				{item[1]}
			</button>
		{/each}
	</div>
	<div class="mt-6 grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
		<div class="glass rounded-2xl p-4">
			{#if lab === 'orbits'}
				<label class="block text-sm">
					Central mass ({massEarth.toFixed(1)} Earth masses)
					<input
						class="mt-2 w-full"
						type="range"
						min="0.2"
						max="8"
						step="0.1"
						bind:value={massEarth}
					/>
				</label>
				<label class="mt-3 block text-sm">
					Orbital speed ({speedFactor.toFixed(2)} × circular)
					<input
						class="mt-2 w-full"
						type="range"
						min="0.3"
						max="1.6"
						step="0.05"
						bind:value={speedFactor}
					/>
				</label>
				<label class="mt-3 block text-sm">
					Distance
					<input
						class="mt-2 w-full"
						type="range"
						min="2.2"
						max="5"
						step="0.1"
						bind:value={distance}
					/>
				</label>
				<p class="mt-3 text-sm">Regime: {regime}</p>
				<p class="mt-1 text-xs text-muted">
					Circular speed {(circular / 1000).toFixed(2)} km/s · escape speed {(
						escape / 1000
					).toFixed(2)} km/s
				</p>
			{:else if lab === 'black-hole'}
				<label class="block text-sm">
					Black-hole mass ({holeMass} solar masses)
					<input class="mt-2 w-full" type="range" min="3" max="40" step="1" bind:value={holeMass} />
				</label>
				<p class="mt-3 text-sm">Schwarzschild radius ≈ {horizonKm.toFixed(1)} km</p>
			{:else if lab === 'lensing'}
				<label class="block text-sm">
					Lens mass
					<input
						class="mt-2 w-full"
						type="range"
						min="0.4"
						max="2.4"
						step="0.1"
						bind:value={lensMass}
					/>
				</label>
				<label class="mt-3 block text-sm">
					Alignment
					<input
						class="mt-2 w-full"
						type="range"
						min="-2"
						max="2"
						step="0.1"
						bind:value={alignment}
					/>
				</label>
			{:else}
				<p class="text-sm text-muted">
					Massive stars fuse heavier elements until the core can no longer support itself. A
					supernova can leave a neutron star or black hole. The animation shows expansion and
					compact remnants, not a full stellar-evolution calculation.
				</p>
			{/if}
			<div class="mt-4">
				<StatusBanner
					title="Assumptions and limits"
					message="Orbit classification uses Newtonian circular and escape speeds. Black-hole and lensing views use the Schwarzschild radius and a weak-looking deflection illustration. None of these views is a general-relativistic ray trace."
				/>
			</div>
			<button
				class="mt-3 min-h-11 rounded-full border border-line px-4 text-sm"
				onclick={() => (playing = !playing)}
			>
				{playing ? 'Pause' : 'Play'}
			</button>
			<div class="mt-4">
				<ExperienceTools photoName="cosmos-playground.png" />
			</div>
		</div>
		<div class="glass relative min-h-[420px] overflow-hidden rounded-3xl">
			<SceneCanvas>
				{#if lab === 'orbits' && OrbitScene}
					<OrbitScene {speedFactor} {distance} {regime} {playing} />
				{:else if lab === 'lensing' && LensScene}
					<LensScene mass={lensMass} {alignment} />
				{:else if PhenomenaScene}
					<PhenomenaScene
						slug={lab === 'stars' ? 'supernova' : 'black-hole'}
						intensity={lab === 'black-hole' ? holeMass / 10 : 1}
						{playing}
					/>
				{/if}
			</SceneCanvas>
		</div>
	</div>
</section>

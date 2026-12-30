<script lang="ts">
	import { page } from '$app/state';
	import { resolve } from '$app/paths';
</script>

<section class="mx-auto max-w-xl px-4 py-24 text-center">
	<p class="text-sm tracking-[0.2em] text-cyan">SIGNAL LOST</p>
	<h1 class="mt-3 text-4xl font-semibold">{page.status}</h1>
	<p class="mt-3 text-muted">{page.error?.message ?? 'This view could not be found.'}</p>
	<a
		class="mt-6 inline-flex min-h-11 items-center rounded-full bg-blue px-4 text-sm text-white"
		href={resolve('/')}
	>
		Return to the universe
	</a>
</section>

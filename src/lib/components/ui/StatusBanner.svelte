<script lang="ts">
	let {
		tone = 'info',
		title,
		message
	}: {
		tone?: 'info' | 'warning' | 'error';
		title: string;
		message: string;
	} = $props();
</script>

<div
	class={[
		'rounded-2xl border px-4 py-3 text-sm',
		tone === 'error' && 'border-danger/40 bg-danger/10',
		tone === 'warning' && 'border-violet/40 bg-violet/10',
		tone === 'info' && 'border-cyan/30 bg-cyan/10'
	]}
	role="status"
>
	<p class="font-medium text-soft">{title}</p>
	<p class="mt-1 text-muted">{message}</p>
</div>

<script lang="ts">
	import { Dialog } from 'bits-ui';

	let { open = $bindable(false), onSearch }: { open?: boolean; onSearch: () => void } = $props();

	function onKey(event: KeyboardEvent) {
		const target = event.target;
		const typing =
			target instanceof HTMLElement &&
			(target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.tagName === 'SELECT');
		if (typing) return;
		if (
			event.key === '/' ||
			((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k')
		) {
			event.preventDefault();
			onSearch();
		}
		if (event.key === '?' || (event.shiftKey && event.key === '/')) {
			event.preventDefault();
			open = !open;
		}
	}
</script>

<svelte:window onkeydown={onKey} />

<Dialog.Root bind:open>
	<Dialog.Portal>
		<Dialog.Overlay class="fixed inset-0 z-50 bg-void/70" />
		<Dialog.Content
			class="glass fixed top-24 left-1/2 z-50 w-[min(28rem,calc(100%-2rem))] -translate-x-1/2 rounded-2xl p-4"
		>
			<Dialog.Title class="text-lg font-medium">Keyboard shortcuts</Dialog.Title>
			<Dialog.Description class="mt-1 text-sm text-muted">
				These shortcuts work when you are not typing in a field.
			</Dialog.Description>
			<ul class="mt-4 grid gap-2 text-sm">
				<li>Ctrl/Cmd + K or / — open search</li>
				<li>? — show this list</li>
				<li>Escape — close dialogs</li>
				<li>Left / Right — scale journey stops, and journey stops where supported</li>
			</ul>
		</Dialog.Content>
	</Dialog.Portal>
</Dialog.Root>

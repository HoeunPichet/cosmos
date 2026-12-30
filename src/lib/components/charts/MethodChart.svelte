<script lang="ts">
	import type { Exoplanet } from '#lib/types/models.js';

	let { planets }: { planets: Exoplanet[] } = $props();
	let el = $state<HTMLDivElement | undefined>();

	$effect(() => {
		const current = planets;
		const node = el;
		if (!node) return;

		let disposed = false;
		let dispose: (() => void) | undefined;

		void (async () => {
			const echarts = await import('echarts');
			if (disposed || !node) return;
			const counts: Record<string, number> = {};
			for (const planet of current) {
				const key = planet.method ?? 'Not reported';
				counts[key] = (counts[key] ?? 0) + 1;
			}
			const rows = Object.entries(counts)
				.sort((a, b) => b[1] - a[1])
				.slice(0, 8);
			const chart = echarts.init(node, undefined, { renderer: 'svg' });
			chart.setOption({
				backgroundColor: 'transparent',
				textStyle: { color: '#E8ECF5', fontFamily: 'Inter' },
				tooltip: { trigger: 'axis' },
				grid: { left: 120, right: 16, top: 16, bottom: 24 },
				xAxis: {
					type: 'value',
					axisLabel: { color: '#9AA6BF' },
					splitLine: { lineStyle: { color: '#243049' } }
				},
				yAxis: {
					type: 'category',
					data: rows.map(([name]) => name).reverse(),
					axisLabel: { color: '#9AA6BF' }
				},
				series: [
					{
						type: 'bar',
						data: rows.map(([, count]) => count).reverse(),
						itemStyle: { color: '#3978FF', borderRadius: 6 }
					}
				]
			});
			const resize = () => chart.resize();
			window.addEventListener('resize', resize);
			dispose = () => {
				window.removeEventListener('resize', resize);
				chart.dispose();
			};
		})();

		return () => {
			disposed = true;
			dispose?.();
		};
	});
</script>

<div class="glass rounded-2xl p-4">
	<h2 class="text-lg font-medium">Discovery methods in the current results</h2>
	<p class="mt-1 text-sm text-muted">
		Counts come from the filtered archive records, including unlabeled methods.
	</p>
	<div
		class="mt-3 h-72"
		bind:this={el}
		role="img"
		aria-label="Bar chart of exoplanet discovery methods"
	></div>
</div>

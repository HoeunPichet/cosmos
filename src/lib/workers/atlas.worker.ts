interface SnapshotRow {
	pl_name: string;
	hostname?: string | null;
	disc_year?: number | null;
	discoverymethod?: string | null;
}

addEventListener(
	'message',
	(event: MessageEvent<{ rows: SnapshotRow[]; query: string; limit?: number }>) => {
		const needle = event.data.query.trim().toLowerCase();
		const limit = event.data.limit ?? 24;
		const hits = event.data.rows
			.filter((row) => {
				if (!needle) return true;
				return (
					row.pl_name.toLowerCase().includes(needle) ||
					(row.hostname ?? '').toLowerCase().includes(needle)
				);
			})
			.slice(0, limit)
			.map((row) => ({
				name: row.pl_name,
				host: row.hostname ?? 'Unknown host',
				year: row.disc_year ?? null,
				method: row.discoverymethod ?? null
			}));
		postMessage({ hits });
	}
);

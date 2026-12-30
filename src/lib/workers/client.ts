import type { HelioPosition } from '#lib/types/models.js';
import { positionsForDate } from '#lib/science/orbits.js';

export interface ExoplanetSearchHit {
	name: string;
	host: string;
	year: number | null;
	method: string | null;
}

export async function computePositionsInWorker(isoDate: string): Promise<HelioPosition[]> {
	if (typeof Worker === 'undefined') {
		return positionsForDate(new Date(`${isoDate}T12:00:00Z`));
	}
	try {
		const worker = new Worker(new URL('./orbits.worker.ts', import.meta.url), { type: 'module' });
		const result = await new Promise<HelioPosition[]>((resolve, reject) => {
			const timer = window.setTimeout(() => {
				worker.terminate();
				reject(new Error('Orbit worker timed out'));
			}, 4000);
			worker.onmessage = (event: MessageEvent<{ positions: HelioPosition[] }>) => {
				window.clearTimeout(timer);
				worker.terminate();
				resolve(event.data.positions);
			};
			worker.onerror = () => {
				window.clearTimeout(timer);
				worker.terminate();
				reject(new Error('Orbit worker failed'));
			};
			worker.postMessage({ isoDate });
		});
		return result;
	} catch {
		return positionsForDate(new Date(`${isoDate}T12:00:00Z`));
	}
}

export async function searchExoplanetsInWorker(
	rows: unknown[],
	query: string,
	limit = 24
): Promise<ExoplanetSearchHit[]> {
	if (typeof Worker === 'undefined') {
		return fallbackSearch(rows, query, limit);
	}
	try {
		const worker = new Worker(new URL('./atlas.worker.ts', import.meta.url), { type: 'module' });
		return await new Promise<ExoplanetSearchHit[]>((resolve, reject) => {
			const timer = window.setTimeout(() => {
				worker.terminate();
				reject(new Error('Atlas worker timed out'));
			}, 4000);
			worker.onmessage = (event: MessageEvent<{ hits: ExoplanetSearchHit[] }>) => {
				window.clearTimeout(timer);
				worker.terminate();
				resolve(event.data.hits);
			};
			worker.onerror = () => {
				window.clearTimeout(timer);
				worker.terminate();
				reject(new Error('Atlas worker failed'));
			};
			worker.postMessage({ rows, query, limit });
		});
	} catch {
		return fallbackSearch(rows, query, limit);
	}
}

function fallbackSearch(rows: unknown[], query: string, limit: number): ExoplanetSearchHit[] {
	const needle = query.trim().toLowerCase();
	return rows
		.filter(
			(
				row
			): row is {
				pl_name: string;
				hostname?: string | null;
				disc_year?: number | null;
				discoverymethod?: string | null;
			} => {
				return Boolean(row && typeof row === 'object' && 'pl_name' in row);
			}
		)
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
}

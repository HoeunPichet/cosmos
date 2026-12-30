import type { HistoryItem } from '#lib/types/models.js';
import { getDb } from '#lib/storage/db.js';

const MAX_HISTORY = 40;

export async function listHistory(): Promise<HistoryItem[]> {
	const db = getDb();
	if (!db) return [];
	try {
		return await db.history.orderBy('viewedAt').reverse().limit(MAX_HISTORY).toArray();
	} catch {
		return [];
	}
}

export async function recordHistory(item: Omit<HistoryItem, 'viewedAt'>): Promise<void> {
	const db = getDb();
	if (!db) return;
	try {
		await db.history.put({ ...item, viewedAt: new Date().toISOString() });
		const extra = await db.history.orderBy('viewedAt').reverse().offset(MAX_HISTORY).toArray();
		if (extra.length) await db.history.bulkDelete(extra.map((entry) => entry.id));
	} catch {
		/* ignore storage failures */
	}
}

export async function clearHistory(): Promise<void> {
	const db = getDb();
	if (!db) return;
	try {
		await db.history.clear();
	} catch {
		/* ignore */
	}
}

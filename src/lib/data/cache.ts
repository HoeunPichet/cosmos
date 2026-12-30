import { getDb } from '#lib/storage/db.js';

export async function readCache<T>(key: string): Promise<T | null> {
	const db = getDb();
	if (!db) return null;
	try {
		const record = await db.cache.get(key);
		if (!record) return null;
		if (record.expiresAt < Date.now()) {
			await db.cache.delete(key);
			return null;
		}
		return JSON.parse(record.payload) as T;
	} catch {
		return null;
	}
}

export async function writeCache(key: string, payload: unknown, ttlMs: number): Promise<void> {
	const db = getDb();
	if (!db) return;
	try {
		await db.cache.put({
			key,
			payload: JSON.stringify(payload),
			expiresAt: Date.now() + ttlMs
		});
	} catch {
		/* quota or private mode */
	}
}

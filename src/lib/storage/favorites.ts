import type { FavoriteItem } from '#lib/types/models.js';
import { getDb } from '#lib/storage/db.js';

export async function listFavorites(): Promise<FavoriteItem[]> {
	const db = getDb();
	if (!db) return [];
	try {
		return await db.favorites.orderBy('savedAt').reverse().toArray();
	} catch {
		return [];
	}
}

export async function isFavorite(id: string): Promise<boolean> {
	const db = getDb();
	if (!db) return false;
	try {
		return Boolean(await db.favorites.get(id));
	} catch {
		return false;
	}
}

export async function addFavorite(item: Omit<FavoriteItem, 'savedAt'>): Promise<boolean> {
	const db = getDb();
	if (!db) return false;
	try {
		await db.favorites.put({ ...item, savedAt: new Date().toISOString() });
		return true;
	} catch {
		return false;
	}
}

export async function removeFavorite(id: string): Promise<boolean> {
	const db = getDb();
	if (!db) return false;
	try {
		await db.favorites.delete(id);
		return true;
	} catch {
		return false;
	}
}

export async function toggleFavorite(item: Omit<FavoriteItem, 'savedAt'>): Promise<boolean> {
	if (await isFavorite(item.id)) {
		await removeFavorite(item.id);
		return false;
	}
	await addFavorite(item);
	return true;
}

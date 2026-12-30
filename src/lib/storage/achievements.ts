import { ACHIEVEMENT_DEFS, type AchievementId } from '#lib/constants/achievements.js';
import type { Achievement } from '#lib/types/models.js';
import { getDb } from '#lib/storage/db.js';

export async function listAchievements(): Promise<Achievement[]> {
	const db = getDb();
	if (!db) return [];
	try {
		return await db.achievements.orderBy('unlockedAt').reverse().toArray();
	} catch {
		return [];
	}
}

export async function unlockAchievement(id: AchievementId): Promise<Achievement | null> {
	const db = getDb();
	const def = ACHIEVEMENT_DEFS.find((item) => item.id === id);
	if (!db || !def) return null;
	try {
		const existing = await db.achievements.get(id);
		if (existing) return existing;
		const achievement: Achievement = {
			id,
			title: def.title,
			description: def.description,
			unlockedAt: new Date().toISOString()
		};
		await db.achievements.put(achievement);
		return achievement;
	} catch {
		return null;
	}
}

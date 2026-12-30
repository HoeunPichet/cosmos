import { ACHIEVEMENT_DEFS } from '#lib/constants/achievements.js';
import { listAchievements } from '#lib/storage/achievements.js';
import { listFavorites } from '#lib/storage/favorites.js';
import { listHistory } from '#lib/storage/history.js';
import { listMissions, missionProgress } from '#lib/storage/missions.js';

export interface PassportStats {
	explored: number;
	favorites: number;
	missions: number;
	completedMissions: number;
	achievements: number;
	achievementTotal: number;
	recent: string[];
}

export async function loadPassportStats(): Promise<PassportStats> {
	const [history, favorites, missions, achievements] = await Promise.all([
		listHistory(),
		listFavorites(),
		listMissions(),
		listAchievements()
	]);
	const explored = new Set(history.map((item) => item.id)).size;
	return {
		explored,
		favorites: favorites.length,
		missions: missions.length,
		completedMissions: missions.filter((mission) => missionProgress(mission) === 100).length,
		achievements: achievements.length,
		achievementTotal: ACHIEVEMENT_DEFS.length,
		recent: history.slice(0, 6).map((item) => item.title)
	};
}

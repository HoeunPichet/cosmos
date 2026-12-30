import Dexie, { type EntityTable } from 'dexie';
import type { Achievement, FavoriteItem, HistoryItem, SpaceMission } from '#lib/types/models.js';

export interface CacheRecord {
	key: string;
	payload: string;
	expiresAt: number;
}

class CosmosDatabase extends Dexie {
	favorites!: EntityTable<FavoriteItem, 'id'>;
	history!: EntityTable<HistoryItem, 'id'>;
	cache!: EntityTable<CacheRecord, 'key'>;
	missions!: EntityTable<SpaceMission, 'id'>;
	achievements!: EntityTable<Achievement, 'id'>;

	constructor() {
		super('cosmos');
		this.version(1).stores({
			favorites: 'id, kind, savedAt',
			history: 'id, viewedAt',
			cache: 'key, expiresAt'
		});
		this.version(2).stores({
			favorites: 'id, kind, savedAt',
			history: 'id, viewedAt',
			cache: 'key, expiresAt',
			missions: 'id, updatedAt',
			achievements: 'id, unlockedAt'
		});
	}
}

let db: CosmosDatabase | null = null;
let failed = false;

export function getDb(): CosmosDatabase | null {
	if (failed) return null;
	if (typeof indexedDB === 'undefined') {
		failed = true;
		return null;
	}
	try {
		db ??= new CosmosDatabase();
		return db;
	} catch {
		failed = true;
		return null;
	}
}

export async function clearLocalDatabase(): Promise<void> {
	const database = getDb();
	if (!database) return;
	await database.transaction(
		'rw',
		[
			database.favorites,
			database.history,
			database.cache,
			database.missions,
			database.achievements
		],
		async () => {
			await database.favorites.clear();
			await database.history.clear();
			await database.cache.clear();
			await database.missions.clear();
			await database.achievements.clear();
		}
	);
}

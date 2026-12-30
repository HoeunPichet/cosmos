import type { MissionDiscovery, SpaceMission } from '#lib/types/models.js';
import { getDb } from '#lib/storage/db.js';

export async function listMissions(): Promise<SpaceMission[]> {
	const db = getDb();
	if (!db) return [];
	try {
		return await db.missions.orderBy('updatedAt').reverse().toArray();
	} catch {
		return [];
	}
}

export async function saveMission(mission: SpaceMission): Promise<boolean> {
	const db = getDb();
	if (!db) return false;
	try {
		await db.missions.put({ ...mission, updatedAt: new Date().toISOString() });
		return true;
	} catch {
		return false;
	}
}

export async function createMission(name: string, goal: string): Promise<SpaceMission | null> {
	const mission: SpaceMission = {
		id: `mission:${crypto.randomUUID()}`,
		name: name.trim() || 'Untitled mission',
		goal: goal.trim() || 'Explore and record discoveries.',
		createdAt: new Date().toISOString(),
		updatedAt: new Date().toISOString(),
		targets: [],
		visited: [],
		discoveries: []
	};
	return (await saveMission(mission)) ? mission : null;
}

export async function deleteMission(id: string): Promise<void> {
	const db = getDb();
	if (!db) return;
	try {
		await db.missions.delete(id);
	} catch {
		/* ignore */
	}
}

export async function addMissionTarget(id: string, href: string): Promise<SpaceMission | null> {
	const db = getDb();
	if (!db) return null;
	const mission = await db.missions.get(id);
	if (!mission) return null;
	if (!mission.targets.includes(href)) mission.targets.push(href);
	await saveMission(mission);
	return mission;
}

export async function markMissionVisit(id: string, href: string): Promise<SpaceMission | null> {
	const db = getDb();
	if (!db) return null;
	const mission = await db.missions.get(id);
	if (!mission) return null;
	if (!mission.visited.includes(href)) mission.visited.push(href);
	await saveMission(mission);
	return mission;
}

export async function addMissionDiscovery(
	id: string,
	discovery: Omit<MissionDiscovery, 'id' | 'recordedAt'>
): Promise<SpaceMission | null> {
	const db = getDb();
	if (!db) return null;
	const mission = await db.missions.get(id);
	if (!mission) return null;
	mission.discoveries.unshift({
		...discovery,
		id: `discovery:${crypto.randomUUID()}`,
		recordedAt: new Date().toISOString()
	});
	await saveMission(mission);
	return mission;
}

export function missionProgress(mission: SpaceMission): number {
	if (mission.targets.length === 0) return 0;
	const visited = mission.targets.filter((target) => mission.visited.includes(target)).length;
	return Math.round((visited / mission.targets.length) * 100);
}

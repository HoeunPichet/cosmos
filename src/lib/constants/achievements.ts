export const ACHIEVEMENT_DEFS = [
	{
		id: 'first-orbit',
		title: 'First orbit',
		description: 'Open the Solar System explorer.'
	},
	{
		id: 'world-hopper',
		title: 'World hopper',
		description: 'Open three different planet detail pages.'
	},
	{
		id: 'deep-space',
		title: 'Deep space',
		description: 'Reach the final stop of the Deep Space Journey.'
	},
	{
		id: 'atlas-reader',
		title: 'Atlas reader',
		description: 'Open the Cosmic Atlas and inspect an object.'
	},
	{
		id: 'time-traveler',
		title: 'Time traveler',
		description: 'Compute planetary positions for a chosen date.'
	},
	{
		id: 'phenomenon-observer',
		title: 'Phenomenon observer',
		description: 'Run one Cosmic Phenomena simulation.'
	},
	{
		id: 'earth-watcher',
		title: 'Earth watcher',
		description: 'Load a NASA EPIC Earth observation.'
	},
	{
		id: 'mission-lead',
		title: 'Mission lead',
		description: 'Create a local exploration mission.'
	},
	{
		id: 'archivist',
		title: 'Archivist',
		description: 'Save a favorite to this browser.'
	},
	{
		id: 'photographer',
		title: 'Photographer',
		description: 'Capture a 3D scene in photo mode.'
	}
] as const;

export type AchievementId = (typeof ACHIEVEMENT_DEFS)[number]['id'];

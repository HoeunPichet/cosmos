import type { Result } from '#lib/types/models.js';

/**
 * Smallest contract for a COSMOS data provider.
 * Implement fetch + validate + cache + Result. Do not add a plugin runtime.
 */
export interface CosmosProvider<T> {
	id: string;
	attribution: string;
	load(): Promise<Result<T>>;
}

export function describeProvider<T>(provider: CosmosProvider<T>): string {
	return `${provider.id}: ${provider.attribution}`;
}

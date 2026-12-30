import type { DataOrigin, Result, ResultError, ResultErrorCode } from '#lib/types/models.js';

export function ok<T>(data: T, origin: DataOrigin, attribution: string): Result<T> {
	return { ok: true, data, origin, fetchedAt: new Date().toISOString(), attribution };
}

export function fail<T>(
	code: ResultErrorCode,
	message: string,
	retryable = true,
	fallback?: T,
	origin?: DataOrigin
): Result<T> {
	const error: ResultError = { code, message, retryable };
	return fallback === undefined ? { ok: false, error } : { ok: false, error, fallback, origin };
}

export function unwrap<T>(result: Result<T>): T | undefined {
	return result.ok ? result.data : result.fallback;
}

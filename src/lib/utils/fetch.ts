import { REQUEST_TIMEOUT_MS } from '#lib/constants/site.js';

export class HttpError extends Error {
	constructor(
		message: string,
		readonly status: number,
		readonly retryable: boolean
	) {
		super(message);
		this.name = 'HttpError';
	}
}

const inflight = new Map<string, Promise<unknown>>();

export async function fetchText(
	url: string,
	options: { timeoutMs?: number; retries?: number; headers?: HeadersInit } = {}
): Promise<string> {
	const existing = inflight.get(url);
	if (existing) return existing as Promise<string>;

	const task = requestTextWithRetry(url, options).finally(() => {
		inflight.delete(url);
	});
	inflight.set(url, task);
	return task;
}

export async function fetchJson<T>(
	url: string,
	options: { timeoutMs?: number; retries?: number; headers?: HeadersInit } = {}
): Promise<T> {
	const existing = inflight.get(url);
	if (existing) return existing as Promise<T>;

	const task = requestWithRetry<T>(url, options).finally(() => {
		inflight.delete(url);
	});
	inflight.set(url, task);
	return task;
}

async function requestWithRetry<T>(
	url: string,
	options: { timeoutMs?: number; retries?: number; headers?: HeadersInit }
): Promise<T> {
	const retries = options.retries ?? 2;
	let lastError: unknown;
	for (let attempt = 0; attempt <= retries; attempt += 1) {
		try {
			return await requestOnce<T>(url, options);
		} catch (error) {
			lastError = error;
			const retryable = error instanceof HttpError ? error.retryable : true;
			if (!retryable || attempt === retries) break;
			await wait(300 * 2 ** attempt);
		}
	}
	throw lastError;
}

async function requestTextWithRetry(
	url: string,
	options: { timeoutMs?: number; retries?: number; headers?: HeadersInit }
): Promise<string> {
	const retries = options.retries ?? 2;
	let lastError: unknown;
	for (let attempt = 0; attempt <= retries; attempt += 1) {
		try {
			return await requestTextOnce(url, options);
		} catch (error) {
			lastError = error;
			const retryable = error instanceof HttpError ? error.retryable : true;
			if (!retryable || attempt === retries) break;
			await wait(300 * 2 ** attempt);
		}
	}
	throw lastError;
}

async function requestTextOnce(
	url: string,
	options: { timeoutMs?: number; headers?: HeadersInit }
): Promise<string> {
	const controller = new AbortController();
	const timeout = setTimeout(() => controller.abort(), options.timeoutMs ?? REQUEST_TIMEOUT_MS);
	try {
		const response = await fetch(url, { signal: controller.signal, headers: options.headers });
		if (response.status === 429) {
			throw new HttpError('Rate limit reached', 429, true);
		}
		if (!response.ok) {
			throw new HttpError(
				`Request failed with ${response.status}`,
				response.status,
				response.status >= 500
			);
		}
		return await response.text();
	} catch (error) {
		if (error instanceof DOMException && error.name === 'AbortError') {
			throw new HttpError('Request timed out', 408, true);
		}
		throw error;
	} finally {
		clearTimeout(timeout);
	}
}

async function requestOnce<T>(
	url: string,
	options: { timeoutMs?: number; headers?: HeadersInit }
): Promise<T> {
	const controller = new AbortController();
	const timeout = setTimeout(() => controller.abort(), options.timeoutMs ?? REQUEST_TIMEOUT_MS);
	try {
		const response = await fetch(url, { signal: controller.signal, headers: options.headers });
		if (response.status === 429) {
			throw new HttpError('Rate limit reached', 429, true);
		}
		if (!response.ok) {
			throw new HttpError(
				`Request failed with ${response.status}`,
				response.status,
				response.status >= 500
			);
		}
		return (await response.json()) as T;
	} catch (error) {
		if (error instanceof DOMException && error.name === 'AbortError') {
			throw new HttpError('Request timed out', 408, true);
		}
		throw error;
	} finally {
		clearTimeout(timeout);
	}
}

function wait(ms: number): Promise<void> {
	return new Promise((resolve) => setTimeout(resolve, ms));
}

export function classifyFetchError(error: unknown): {
	code: 'network' | 'timeout' | 'rate-limit' | 'cors' | 'unknown';
	message: string;
} {
	if (error instanceof HttpError) {
		if (error.status === 429) return { code: 'rate-limit', message: error.message };
		if (error.status === 408) return { code: 'timeout', message: error.message };
		return { code: 'network', message: error.message };
	}
	if (error instanceof TypeError) {
		return { code: 'cors', message: 'The browser blocked or could not complete this request.' };
	}
	return { code: 'unknown', message: error instanceof Error ? error.message : 'Unknown error' };
}

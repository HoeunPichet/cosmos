/// <reference types="@sveltejs/kit" />
import { self } from '$app/service-worker';
import { version } from '$app/env';
import { assets, immutable, prerendered } from '$app/manifest';

const CACHE = `cosmos-${version}`;
const PRECACHE: string[] = [
	...immutable.map((item) => item.path),
	...assets.map((item) => item.path),
	...prerendered.map((item) => (typeof item === 'string' ? item : item.path))
];

self.addEventListener('install', (event) => {
	event.waitUntil(
		caches.open(CACHE).then(async (cache) => {
			for (const path of PRECACHE) {
				if (path.endsWith('.map')) continue;
				await cache.add(path);
			}
		})
	);
});

self.addEventListener('activate', (event) => {
	event.waitUntil(
		caches
			.keys()
			.then((keys) =>
				Promise.all(keys.filter((key) => key !== CACHE).map((key) => caches.delete(key)))
			)
	);
});

self.addEventListener('fetch', (event) => {
	if (event.request.method !== 'GET') return;
	event.respondWith(
		(async () => {
			const cache = await caches.open(CACHE);
			const cached = await cache.match(event.request);
			try {
				const response = await fetch(event.request);
				if (response.ok && new URL(event.request.url).origin === self.location.origin) {
					void cache.put(event.request, response.clone());
				}
				return response;
			} catch {
				return cached ?? new Response('Offline', { status: 503 });
			}
		})()
	);
});

# Architecture

COSMOS is a static SvelteKit application. There is no custom backend or database server. Dependencies and scripts are managed with pnpm.

## Layers

1. **Routes** render pages and compose feature UI.
2. **Components** present data and handle interaction.
3. **Providers** retrieve external or snapshot data.
4. **Schemas** validate payloads with Zod.
5. **Mappers** convert provider shapes into internal models.
6. **Storage** wraps IndexedDB and localStorage.
7. **3D engine** renders scenes without knowing which API supplied an object.

## Data flow

UI → provider → cache/network/snapshot → Zod schema → mapper → domain model → UI.

Accessible dialogs for search and gallery detail use Bits UI. Interface icons are local SVGs based on Lucide paths.

API failures return a `Result` with an error and, where possible, labeled fallback data. A failed request must not crash the 3D scene.

## Persistence

- Dexie/IndexedDB: favorites, history, API cache, missions, and achievements
- localStorage: quality, motion, scale mode, cinematic UI, audio, FPS, and an optional NASA key

## Static hosting

`adapter-static` prerenders known routes, including each planet, moon, and phenomenon slug. Client-side fetches load live astronomy data after hydration. Heavy 3D scenes are imported only on the routes that render them.

## Advanced systems

- Deep Space Journey, Phenomena, Time Machine, Atlas, Earth Observation, and Missions remain static routes.
- Orbital approximations and exoplanet snapshot search can run in Web Workers, with main-thread fallbacks.
- Dexie schema version 2 stores missions and achievements beside favorites, history, and cache.
- A service worker precaches the built app shell and static assets for offline reuse.
- Shareable URLs carry selected objects, journey stops, comparison pairs, Time Machine dates, light-time targets, scale stops, observer timestamps, and photographer presets.
- Light-Time Travel, Scale of the Universe, Physics Playground, Discovery Radar, Observer Mode, Photographer, and Passport are additional static routes.
- Discovery Radar combines NOAA SWPC, NASA news, APOD, NeoWs, NASA imagery, and the exoplanet catalog, labeling live, cache, snapshot, and sample origins.

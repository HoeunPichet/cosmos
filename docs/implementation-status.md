# COSMOS implementation status

Last updated: 2026-12-30

This checklist tracks the COSMOS master specification and the advanced experience expansion. Status values: `done`, `in progress`, `blocked`, `not started`.

## Phase 1 — Inspect

- [x] Inspect repository files, scripts, dependencies, and git status
- [x] Identify project state and preserve existing work
- [x] Check official docs and package compatibility
- [x] Verify public astronomy endpoints, CORS, and current APOD status
- [x] Write this implementation checklist

### Inspection notes

- Stack: Svelte 5 + SvelteKit 3, TypeScript, Tailwind CSS 4, Threlte 8, Three.js, Bits UI, GSAP, Zod, Dexie, ECharts, Vitest 4, Playwright.
- Package management uses pnpm 10.26.1, pinned by `packageManager`.
- NASA legacy APOD retired 2026-12-01. Current endpoint: `https://science.nasa.gov/wp-json/wp/v2/apod-basic`.
- NASA Image and Video Library is keyless with browser CORS.
- NASA NeoWs works with `DEMO_KEY` via GET.
- NASA Exoplanet Archive TAP returns JSON but sends no CORS headers. Fallback: dated bundled snapshot.
- JPL SSD/SBDB APIs send no CORS headers and JPL policy says they must not be embedded.
- NASA EPIC JSON API at `https://epic.gsfc.nasa.gov/api/natural` returned CORS `*` and live 2026-12-27 imagery during this expansion.
- EPIC archive JPEGs can be displayed in `<img>` tags. They are not used as WebGL textures because the archive does not send CORS headers.

## Phase 2 — Foundation

- [x] Scaffold SvelteKit, TypeScript, Tailwind, static adapter, lint, format, tests
- [x] Design tokens, typography, global styles, layout, navigation, responsive foundations
- [x] App runs locally before complex features
- [x] pnpm lockfile, CI, and documentation

## Phase 3 — Core experience

- [x] Reusable 3D engine
- [x] Universe home with starfield, navigation, search/command, featured astronomy content
- [x] Solar System explorer with Sun, eight planets, Moon, asteroid belt, selection, camera follow, pause/speed, cinematic/scientific modes
- [x] Planet detail routes with 3D presentation, facts, imagery, related navigation
- [x] WebGL fallback and useful first-load state
- [x] Deep Space Journey from Earth through the heliosphere, Milky Way, and a deep-field view

## Phase 4 — Real data

- [x] Provider adapters, Zod schemas, mappers, result/error model
- [x] Caching, request deduplication, timeouts, attribution, failure handling
- [x] Exoplanet explorer with search/filter and missing-data labels
- [x] Asteroid tracker with units, dates, and non-sensational close-approach copy
- [x] Cosmic gallery / discoveries with lightbox, credits, and image fallbacks
- [x] Earth Observation via NASA/NOAA EPIC
- [x] Clearly labeled local sample data when live sources fail

## Phase 5 — Persistence and polish

- [x] Dexie favorites, history, API cache, missions, and achievements with schema versioning
- [x] localStorage preferences: quality, motion, scale mode, cinematic UI, audio, FPS
- [x] Collection page with local-only explanation and clear-data controls
- [x] Mobile, keyboard, reduced-motion, offline, and storage-failure behavior
- [x] Performance: lazy 3D canvas load, quality tiers, pause when hidden, optional FPS meter

## Advanced experiences

- [x] Deep Space Journey
- [x] Cosmic Phenomena Simulator
- [x] Interactive Cosmic Atlas and moon/object details
- [x] Cosmic Time Machine with Keplerian approximations and a Web Worker
- [x] Personal Space Mission
- [x] Earth Observation
- [x] Command palette, cinematic mode, photo mode, ambient audio, comparison, shareable links
- [x] PWA manifest and service worker
- [x] Visual regression journeys for home and atlas chrome

## Phase 6 — Verify and document

- [x] Unit and integration tests
- [x] Playwright journeys
- [x] Format, lint, type-check, production build
- [x] README and supporting docs updated for the expanded product
- [x] GitHub CI uses pnpm
- [x] Browser verification of home, Solar System, Journey, Atlas, moon details, Phenomena, Time Machine, Earth Observation, Missions, and Compare

## Verification notes (2026-12-30)

- `pnpm format`, `pnpm lint`, and `pnpm check` passed with 0 svelte-check errors or warnings.
- `pnpm test:unit`: 11 files, 19 tests passed.
- `pnpm test:e2e`: 19 Playwright tests passed, including visual snapshots for home header/hero copy and atlas chrome.
- Production preview served the expanded routes. Atlas previously failed hydration because journey region `earth` duplicated the planet slug; region slugs are now prefixed with `region-`.
- Live NASA Science APOD and NASA/NOAA EPIC imagery loaded in the browser. EPIC showed the latest available day, 2026-12-27.
- Solar System FPS overlay measured about 101 fps in this environment after enabling the preference.

## Known limitations (current)

- Exoplanet Archive TAP: no browser CORS; catalog uses a dated 2026-12-30 snapshot after a live fetch attempt.
- JPL SBDB: no CORS; embedding prohibited by JPL fair-use policy.
- Time Machine uses educational Keplerian approximations, not Horizons ephemerides.
- Phenomena scenes are teaching models, not relativistic or hydrodynamic simulations.
- 3D planets and moons use procedural textures, not photographs.
- EPIC imagery can lag the current date; the latest available day is shown.
- Production build may warn about chunks larger than 500 kB (Three.js / ECharts).
- Lighthouse scores were not measured in this environment.

## Blocked

- None that prevent the static app from running. CORS and API limitations are handled with documented fallbacks.

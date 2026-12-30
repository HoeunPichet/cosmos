# COSMOS implementation status

Last updated: 2026-12-30

This checklist tracks the original COSMOS specification, the first advanced expansion, and **Beyond the Known**. Status values: `done`, `in progress`, `blocked`, `not started`.

## Existing product (preserved)

- [x] Static SvelteKit app, pnpm-only workflow, Future Noir visual identity
- [x] Universe home, Solar System, planet/moon details, Atlas, Journey, Phenomena, Time Machine
- [x] Exoplanets, asteroids, discoveries, gallery, Earth Observation, missions, compare, collection
- [x] Command palette, cinematic/photo tools, ambient audio, PWA, Dexie persistence
- [x] Public NASA/NOAA adapters with cache, CORS fallbacks, and attribution

## Beyond the Known — Phase 1: Audit

- [x] Inspect routes, 3D engine, providers, storage, tests, and docs
- [x] Identify reusable work: Time Machine, Phenomena, photo capture, achievements, search, cache
- [x] Verify public APIs for Discovery Radar
- [x] Write this checklist

### Audit notes

- Time Machine already computes educational Keplerian positions. Observer Mode extends that model with time-of-day, playback, and approximate coordinates.
- Phenomena pages already separate scientific models from artistic renders. The Physics Playground adds adjustable parameters instead of replacing those pages.
- Photo mode currently downloads the current canvas. Cosmic Photographer adds framing, presets, labels, high-resolution capture, and discovery cards.
- Collection already stores favorites, history, missions, and achievements locally. The Exploration Passport builds statistics and a shareable card on that data.
- NASA DONKI notifications were reachable with CORS `*` on 2026-12-30, but `DEMO_KEY` returned `OVER_RATE_LIMIT`. NOAA SWPC Kp and GOES X-ray JSON returned live data with CORS `*`.
- NASA RSS `https://www.nasa.gov/feed/` returned CORS `*` and current items.
- NASA Image Library and NeoWs remain usable. Exoplanet Archive TAP still sends no CORS headers.

## Beyond the Known — Phase 2: Signature experiences

- [x] Light-Time Travel
- [x] Scale of the Universe
- [x] Cosmic Physics Playground

## Beyond the Known — Phase 3: Exploration tools

- [x] Cosmic Discovery Radar
- [x] Observer Mode
- [x] Cosmic Photographer

## Beyond the Known — Phase 4: Personalization and sharing

- [x] Personal Exploration Passport
- [x] Deep links, shareable camera/object state, keyboard shortcuts
- [x] Command palette and navigation updates

## Beyond the Known — Phase 5: Open-source quality

- [x] Contributor docs and extension example
- [x] Unit, integration, persistence, and e2e tests
- [x] Performance and accessibility improvements
- [x] Format, lint, type-check, production build, browser verification

## Verification notes

- `pnpm format`, `pnpm lint`, `pnpm check`, `pnpm test:unit`, `pnpm build`, and `pnpm test:e2e` were run with pnpm.
- Browser checks covered Light-Time Travel, including CMB look-back versus distance/c; Scale jumps; Playground labs; live/cached Radar cards and filters; Observer coordinates and playback; Photographer deep links; Passport stats; mobile navigation.
- Discovery Radar assembled live NOAA, NeoWs, NASA Image Library, APOD, and NASA news rows, and labeled cached exoplanet rows.

## Known limitations (current)

- Exoplanet Archive TAP: no browser CORS; catalog uses a dated 2026-12-30 snapshot after a live fetch attempt.
- JPL SBDB: no CORS; embedding prohibited by JPL fair-use policy.
- Time Machine and Observer Mode use educational Keplerian approximations, not Horizons ephemerides.
- Observer Mode right ascension and declination are converted from a coplanar mean-element model and remain approximate.
- Phenomena and playground scenes are teaching models, not relativistic or hydrodynamic simulations.
- Cosmological look-back times use a flat ΛCDM approximation with published Planck 2018 parameters.
- 3D planets and moons use procedural textures, not photographs.
- NASA DONKI may rate-limit `DEMO_KEY`; Discovery Radar falls back to NOAA SWPC solar indices.
- EPIC imagery can lag the current date.
- Production build may warn about chunks larger than 500 kB (Three.js / ECharts).
- Lighthouse scores were not measured in this environment.

## Blocked

- None that prevent the static app from running. CORS and API limitations are handled with documented fallbacks.

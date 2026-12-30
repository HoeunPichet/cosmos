# COSMOS

**Explore the universe. Experience the impossible.**

COSMOS is an immersive, static 3D universe explorer. It combines a cinematic Solar System and Deep Space Journey with public astronomy data for exoplanets, near-Earth objects, Earth observations, and NASA imagery.

COSMOS is an independent open-source project. It is not affiliated with or endorsed by NASA or ESA.

## Features

- Full-screen universe home with a 3D starfield and Earth visualization
- Interactive Solar System with the Sun, eight planets, the Moon, an illustrative asteroid belt, selection, pause/speed, and cinematic/scientific modes
- Deep Space Journey from Earth to the heliosphere, Milky Way, and a deep-field view
- Cosmic Atlas, moon details, object comparison, and shareable exploration links
- Cosmic Phenomena Simulator and Cosmic Time Machine with labeled scientific limits
- Light-Time Travel, Scale of the Universe, Physics Playground, Discovery Radar, Observer Mode, Photographer, and a local Exploration Passport
- Planet detail pages with published reference facts and related NASA imagery
- Exoplanet search and filters
- Near-Earth object tracker with units, dates, and non-sensational copy
- Earth Observation from NASA/NOAA DSCOVR EPIC
- Discoveries and gallery views with credits and lightboxes
- Local favorites, history, missions, achievements, and preferences
- Keyboard search (`Ctrl/Cmd + K`), cinematic mode, photo mode, optional ambient audio, reduced-motion support, PWA installability, and a WebGL fallback

## Stack

- Svelte 5 + SvelteKit (static adapter)
- TypeScript
- Three.js + Threlte
- Tailwind CSS 4
- Zod, Dexie, GSAP, Apache ECharts, Bits UI, and Lucide-style icons
- pnpm for package management

## Requirements

- Node.js 22.12 or newer
- pnpm 10.26.1, pinned by the `packageManager` field

Enable the pinned pnpm version with Corepack when it is available:

```bash
corepack enable
corepack prepare pnpm@10.26.1 --activate
```

If Corepack is not installed with your Node.js distribution, install pnpm 10.26.1 directly and keep using that version.

This repository is a single package, so it does not need a `pnpm-workspace.yaml`.

## Setup

```bash
pnpm install
pnpm dev
```

Open `http://localhost:5173`.

## Scripts

| Command          | Purpose                                      |
| ---------------- | -------------------------------------------- |
| `pnpm dev`       | Start the development server                 |
| `pnpm build`     | Create a static production build in `build/` |
| `pnpm preview`   | Preview the production build                 |
| `pnpm check`     | Type-check the project                       |
| `pnpm lint`      | Prettier and ESLint                          |
| `pnpm format`    | Format files                                 |
| `pnpm test:unit` | Unit and integration tests                   |
| `pnpm test:e2e`  | Playwright journeys                          |
| `pnpm test`      | Unit tests followed by E2E tests             |

Install Playwright browsers once with `pnpm exec playwright install`.

## Configuration

Copy `.env.example` if you want to provide an optional NASA API key:

```bash
PUBLIC_NASA_API_KEY=
```

Browser-side keys are visible to users. The app works without a personal key by using NASA `DEMO_KEY`, which is rate-limited. You can also paste a key on the Collection page; it stays in localStorage.

## Data sources

- NASA Science APOD: `https://science.nasa.gov/wp-json/wp/v2/apod-basic`
- NASA Image and Video Library: `https://images-api.nasa.gov`
- NASA NeoWs: `https://api.nasa.gov/neo/rest/v1/feed`
- NASA Exoplanet Archive TAP, with a bundled snapshot because the TAP service does not send browser CORS headers
- NASA/NOAA DSCOVR EPIC: `https://epic.gsfc.nasa.gov/api/natural`
- NOAA SWPC planetary K-index and GOES X-ray JSON
- NASA public news RSS: `https://www.nasa.gov/feed/`
- NASA planetary fact sheets for Solar System reference values

See `docs/data-sources-and-attribution.md`.

## Limitations

- One Solar System view cannot show true sizes, distances, and periods at once. Scale modes are labeled compromises.
- 3D planets use procedural textures, not photographs.
- JPL SSD/SBDB APIs are not called from the browser because they do not support CORS and JPL asks that they not be embedded in websites.
- Favorites, missions, and achievements stay in the current browser only.
- Time Machine positions are educational Keplerian approximations, not JPL Horizons vectors.
- Phenomena simulations are teaching models and are labeled separately from artistic presentation.

## Deployment

```bash
pnpm build
```

Serve the `build/` directory from any static host.

## License

Original COSMOS code is MIT licensed. Third-party libraries, fonts, and scientific data keep their own licenses. See `LICENSE` and `docs/data-sources-and-attribution.md`.

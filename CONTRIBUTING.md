# Contributing to COSMOS

Thank you for helping improve COSMOS.

## Development

1. Fork and clone the repository.
2. Enable the pinned pnpm version with Corepack when available: `corepack enable` and `corepack prepare pnpm@10.26.1 --activate`.
3. Run `pnpm install`.
4. Run `pnpm dev`.
5. Before opening a pull request, run `pnpm format`, `pnpm lint`, `pnpm check`, `pnpm test`, and `pnpm build`.

Use pnpm for every install, add, remove, and script command. Do not generate `package-lock.json` or `yarn.lock`.

## How to add things

### A data provider

See `docs/adding-providers.md`. In short:

1. Add a Zod schema in `src/lib/data/schemas`.
2. Map the provider payload into an internal model in `src/lib/data/mappers`.
3. Fetch, cache, and return a `Result` from `src/lib/data/providers`.
4. Keep UI components independent of provider-specific field names.
5. Document CORS, keys, rate limits, and attribution.

The NOAA SWPC provider and `src/lib/examples/provider-contract.ts` are the reference examples. COSMOS does not use a plugin framework.

### A celestial object

See `docs/adding-objects.md`. Add a record to `src/lib/constants/planets.ts`. Planet detail routes are generated from that list. Moons belong in `src/lib/constants/moons.ts` and render at `/object/[slug]`.

### A route

Add a SvelteKit page under `src/routes`, link it from navigation if it is a core experience, and keep heavy 3D code lazy-loaded.

### A 3D asset

Prefer procedural or clearly licensed assets. Record the source, license, and file size in `docs/data-sources-and-attribution.md`. Do not add unlicensed models or textures.

## Pull requests

- Keep changes focused.
- Do not commit secrets.
- Describe user-facing changes and how you tested them.

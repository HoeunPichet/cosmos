# Adding a public data provider

COSMOS providers follow one path:

1. Schema in `src/lib/data/schemas`
2. Mapper in `src/lib/data/mappers` when the payload is not already a domain model
3. Provider in `src/lib/data/providers` that returns `Result<T>`
4. Cache key and TTL in the provider and `CACHE_TTL_MS`
5. Attribution, CORS, and fallback notes in `docs/data-sources-and-attribution.md`

## Required behavior

- Validate the payload with Zod.
- Deduplicate and time out requests through `fetchJson` or `fetchText`.
- Cache successful responses in IndexedDB when available.
- Return a typed error instead of throwing into the UI.
- Label `live`, `cache`, `snapshot`, and `sample` origins honestly.
- Never present cached or sample rows as live observations.

## Example

`src/lib/data/providers/swpc.ts` is a compact example:

- Fetch NOAA SWPC JSON
- Validate with `kpCatalogSchema` and `xrayCatalogSchema`
- Map the latest rows into `SolarActivity`
- Cache for ten minutes
- Return `Result<SolarActivity>`

`src/lib/examples/provider-contract.ts` shows the smallest reusable contract a new provider should satisfy.

## Browser limits

If an API has no CORS headers, do not scrape it through a custom backend. Bundle a dated snapshot or omit the live call and document the limitation.

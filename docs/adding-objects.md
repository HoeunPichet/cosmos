# Adding celestial objects

COSMOS keeps reference objects in typed constant modules. UI routes read those modules; they do not hard-code provider field names.

## Planets and the Sun

1. Add a `PlanetFacts` record to `src/lib/constants/planets.ts`.
2. Use a unique `slug`.
3. Provide radius, mass, and source text from a published fact sheet.
4. Rebuild. `/planet/[slug]` is prerendered from `CELESTIAL_BODIES`.

## Moons

1. Add an `AtlasObject` to `src/lib/constants/moons.ts`.
2. Set `href` to `/object/[slug]`.
3. List related planet and moon slugs.
4. `/object/[slug]` prerenders from `MOONS`.

## Atlas-only regions and phenomena

- Journey regions are generated from `src/lib/constants/journey.ts` with slugs prefixed by `region-`.
- Phenomena live in `src/lib/constants/phenomena.ts` and render at `/phenomena/[slug]`.

## Light-time targets

Add a `LightTimeTarget` to `src/lib/constants/light-time.ts`. Include distance, optional redshift, a short explanation, and a source. If redshift is cosmologically important, set it so the page uses look-back time rather than distance divided by `c`.

## Checklist

- Unique slug
- Published source
- No fake live telemetry
- Related navigation updated if the object should appear in search or the atlas

# 3D engine

The 3D layer lives in `src/lib/engine` and feature scenes in `src/lib/features`.

## Responsibilities

- `SceneCanvas` detects WebGL, lazy-loads Threlte, pauses rendering when the page is hidden, recovers from context loss, and shows a fallback when 3D is unavailable.
- `Starfield` draws a quality-dependent point cloud.
- `CelestialBody` renders procedural planets, optional rings, and selection clicks.
- `OrbitPath` draws orbital ellipses as line loops.
- `CinematicCamera` provides a perspective camera, orbit controls, and short focus transitions when the selected object changes.
- Feature scenes assemble these pieces for home, Solar System, planet detail, Deep Space Journey, phenomena, Time Machine, atlas objects, Light-Time Travel, Scale of the Universe, the Physics Playground, and the Photographer.
- The Solar System camera can follow a selected moving planet without writing Svelte state every frame.

## Performance rules

- Star counts scale with the quality preference.
- Animation updates Three.js objects directly instead of writing Svelte state every frame.
- Heavy scenes load only on routes that need them.
- Reduced motion stops idle rotation and starfield drift.

## Scale honesty

Cinematic mode enlarges bodies and compresses distances for legibility. Scientific mode uses logarithmic/compressed transforms. Neither mode is a true-scale model of the Solar System.

## Adding a body

Add facts and a texture kind in `src/lib/constants/planets.ts`, then extend `textures.ts` if a new procedural look is needed.

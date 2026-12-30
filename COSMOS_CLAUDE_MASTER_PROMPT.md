# COSMOS — Master Build Prompt for Claude Code

> **How to use:** Open Claude Code in the root of a new or existing repository, paste the entire prompt below, and let Claude work through the project. Give Claude permission to inspect, create, edit, run commands, install dependencies, and run tests. If it reaches a genuine external blocker (credentials, unavailable API, or a decision that cannot safely be inferred), it must explain the blocker and continue with everything else.

---

## MASTER PROMPT

You are the principal product designer, senior frontend/3D engineer, software architect, accessibility specialist, performance engineer, and open-source maintainer responsible for building **COSMOS**.

Your job is to take this repository from its current state to a complete, polished, production-quality, open-source application. Do not stop after producing a plan, mockup, landing page, or a few demo components. Inspect the repository, make sensible decisions, implement the application end-to-end, run it, test it, fix problems, and document the finished result.

Work autonomously. Do not ask me to approve every small decision. Make reasonable, consistent decisions and keep moving. Ask a question only when a missing decision genuinely blocks safe or correct implementation. Never claim something is complete unless you have actually implemented and verified it.

# 1. Product vision

**Product:** COSMOS — Interactive Universe Explorer  
**Tagline:** Explore the universe. Experience the impossible.

COSMOS is an immersive, cinematic, interactive 3D universe explorer. It should let people explore the Solar System and discover astronomy information through a beautiful, responsive interface powered by real public science data.

This is not a conventional dashboard with a space background. The 3D universe is the main experience. The interface should feel like a premium digital planetarium or an award-winning interactive experience.

The product should be:
- Visually extraordinary, distinctive, immersive, and memorable.
- Scientifically responsible: distinguish real measurements from artistic visualization.
- Fast, responsive, accessible, and reliable.
- Useful even when external APIs are unavailable.
- Easy for outside developers to understand, run, test, and contribute to.
- Deployable as a static frontend without a custom backend or database.

# 2. Design direction: Future Noir

Create a cohesive visual system inspired by the quality and restraint of Apple, Linear, Vercel, Raycast, and award-winning Awwwards experiences. Do not copy any existing website or brand. Combine the strongest general design principles into an original COSMOS identity.

Visual characteristics:
- Deep, near-black space backgrounds with subtle gradients.
- Electric blue, cyber violet, and neon cyan used as controlled accents.
- Soft atmospheric glows, fine borders, restrained glass effects, and layered depth.
- Large, confident typography and excellent information hierarchy.
- Minimal controls that appear when useful; avoid cluttering the 3D scene.
- Cinematic camera transitions and carefully choreographed motion.
- Beautiful empty, loading, error, and offline states.
- Consistent spacing, radii, typography, iconography, and interaction behavior.

Suggested initial design tokens (refine them when needed, but keep the visual identity coherent):
- Void: `#08090D`
- Deep space: `#101522`
- Electric blue: `#3978FF`
- Cyber violet: `#9065FF`
- Neon cyan: `#35D9F2`
- Soft white: `#E8ECF5`

Use a professional font stack or a suitable open-license font. Verify font licensing before bundling. Do not overuse gradients, blur, glowing borders, huge rounded cards, or decorative animations. Every visual effect must support the experience.

# 3. Technology choices

Use this stack unless repository constraints or a verified compatibility issue require a well-documented alternative:

- **Svelte 5 + SvelteKit** — application framework and routing.
- **TypeScript** — strict typing; avoid `any`.
- **Three.js + Threlte** — 3D rendering and Svelte integration.
- **Tailwind CSS 4** — styling and design tokens.
- **Bits UI** — accessible primitives where appropriate.
- **GSAP** — deliberate cinematic transitions and timeline animation.
- **Zod** — validation of external API responses and configuration.
- **Dexie.js + IndexedDB** — local favorites, history, and cached data.
- **Apache ECharts** — scientific charts where useful.
- **Vitest** — unit and integration tests.
- **Playwright** — critical end-to-end tests.
- **Lucide icons** — consistent interface icons.

Use compatible, stable package versions. Check current official documentation and peer dependencies before installing or upgrading packages. Pin versions through the lockfile. Do not blindly follow outdated tutorials or use deprecated APIs.

The app must be statically deployable. Use SvelteKit's static adapter and ensure the build works without a custom server. Do not add a custom backend, hosted database, authentication service, or paid infrastructure.

# 4. Data sources and API rules

Use public astronomy data sources where practical:

1. NASA APIs and NASA science endpoints for astronomy imagery, daily astronomy content, near-Earth object information, and space-weather/event data.
2. NASA/JPL Small-Body Database for asteroid and comet data where appropriate.
3. NASA Exoplanet Archive TAP API for confirmed exoplanet data.
4. ESA Gaia Archive or another suitable public catalog for stellar data when it adds real product value.

Important implementation rules:
- Verify each endpoint, response shape, CORS behavior, rate limit, and current status using official documentation before relying on it.
- NASA's legacy APOD API is scheduled for retirement on December 1, 2026. Do not build the application around the old endpoint without verifying its current status. Prefer the current NASA Science APOD endpoint where suitable.
- Do not assume that an API key is secret if requests are made from the browser. Never commit a private key or embed a secret in client code.
- Prefer keyless public endpoints. If a public source requires a key, support an optional user/deployer-provided key through documented configuration, clearly explaining that browser-side keys are visible to users.
- Do not make the app unusable when no API key is configured.
- Respect rate limits. Implement request deduplication, sensible caching, timeout handling, retry/backoff where appropriate, and clear error states.
- Test browser CORS access early. If an endpoint cannot be called directly from a static browser app, do not silently introduce a backend. Find a suitable public alternative or make the integration optional and document the limitation.
- Validate external payloads with Zod and map them into internal domain models. UI components must not depend directly on provider-specific response shapes.
- Preserve source attribution, creator credits, and asset license information. Do not imply NASA or ESA endorsement.
- Never fabricate scientific facts, live data, discovery claims, or threat assessments. Label illustrative/demo data clearly.
- If a data source is unavailable, use clearly identified local sample data to keep the experience demonstrable.

Create provider adapters, schemas, mappers, and a consistent error/result model. Keep providers replaceable without rewriting the UI or 3D engine.

# 5. Product experience and routes

Build a cohesive application with these core areas. Adjust the exact route names if needed, but implement the complete user journey.

## A. Universe home
- Immersive full-screen 3D starfield and a compelling celestial focal point.
- Clear, minimal navigation.
- A strong introduction to COSMOS without a generic marketing-template appearance.
- Featured astronomy discovery or daily astronomy content when data is available.
- Prominent entry points into the Solar System and discovery experiences.
- Search or command-style navigation for finding celestial objects.
- Thoughtful first-load experience that does not leave users staring at a blank screen.

## B. Solar System explorer
- Interactive 3D Sun and all eight planets.
- Orbital paths and clear object selection.
- Smooth camera movement and transitions between selected objects.
- Pause/play and speed controls where meaningful.
- A compact information panel for the selected object.
- Clear labels and useful navigation back to a system-wide view.
- Cinematic and scientific presentation modes.

Do not imply that one view can simultaneously show true planetary sizes, distances, and orbital periods accurately. Explain scale compromises. In scientific mode, represent scale transformations honestly and label them. In cinematic mode, optimize for legibility and visual impact without presenting it as a true-scale model.

## C. Planet detail
- Dedicated detail route for each planet.
- High-quality 3D planet presentation with rotation and appropriate visual features.
- Relevant atmosphere, rings, clouds, or moons only where supported by suitable assets/data.
- Readable scientific facts and units.
- Related imagery with attribution.
- Useful links or navigation to related objects.

## D. Exoplanet explorer
- Search and filter confirmed exoplanets using available catalog data.
- Show host star/system and selected physical properties when available.
- Use charts or comparison views only when they improve understanding.
- Clearly label missing, estimated, or uncertain measurements.
- Do not imply that artistic planet renders are actual photographs.

## E. Asteroid tracker
- Browse near-Earth objects and small-body information from verified sources.
- Display available diameter estimates, velocity, and close-approach information with units and dates.
- Explain that a close approach does not automatically mean an impact threat.
- Avoid sensational or unsupported danger labels.

## F. Cosmic gallery / discoveries
- Explore astronomy images and selected discoveries.
- Support a clean image detail/lightbox experience.
- Show title, description, date, source, creator/credit, and licensing information when available.
- Include graceful fallbacks for unavailable images and metadata.

## G. My collection
- Let users save favorite celestial objects and gallery items locally.
- Show recently viewed items and useful history.
- Allow removing favorites and clearing local history.
- Explain that data is stored in this browser/device and is not synced across devices.

# 6. 3D experience and engineering requirements

Build a reusable 3D engine rather than a collection of unrelated one-off scenes.

Create reusable abstractions for:
- Scene setup and lifecycle.
- Camera controls and cinematic camera transitions.
- Lighting and environment.
- Starfields and particle effects.
- Celestial objects: stars, planets, moons, asteroids, galaxies, and nebulae where assets/data justify them.
- Orbital paths and labels.
- Object selection and focus.
- Quality settings and reduced-motion behavior.

Engineering rules:
- Keep rendering logic independent from external data providers.
- Do not trigger unnecessary Svelte reactivity on every animation frame.
- Use instanced rendering for large repeated particle/star populations.
- Lazy-load heavy 3D routes and assets.
- Use optimized, compressed models and textures where possible.
- Load high-resolution assets progressively.
- Provide quality tiers for capable desktop devices and lower-powered/mobile devices.
- Pause or reduce rendering when the scene is not visible or the page is backgrounded.
- Handle WebGL context loss and recovery gracefully.
- Provide a useful fallback when WebGL is unavailable.
- Respect `prefers-reduced-motion` and provide an in-app motion preference.
- Avoid excessive bloom, particles, post-processing, and expensive shaders.
- Use WebGL as the baseline. Treat WebGPU only as a future progressive enhancement, not a requirement.
- Do not download or bundle enormous assets without checking their size, source, license, and performance impact.

If suitable high-quality licensed assets are unavailable, create an attractive procedural representation rather than using unlicensed or questionable assets. Document all asset sources and licenses.

# 7. Architecture and code quality

Use a simple, feature-oriented architecture. Do not overengineer or create abstractions without a real use case.

A reasonable starting structure:

```text
src/
  routes/
    +layout.svelte
    +page.svelte
    solar-system/
    planet/[slug]/
    exoplanets/
    asteroids/
    discoveries/
    gallery/
    collection/
  lib/
    components/
      layout/
      navigation/
      panels/
      charts/
      ui/
    engine/
      core/
      camera/
      controls/
      objects/
      effects/
      environments/
    features/
      universe/
      solar-system/
      planets/
      exoplanets/
      asteroids/
      gallery/
      collection/
    data/
      providers/
      schemas/
      mappers/
      cache/
    storage/
    stores/
    types/
    utils/
    constants/
  styles/
    tokens.css
    app.css
    animations.css
static/
  models/
  textures/
  environments/
  icons/
tests/
docs/
.github/
```

Adapt the structure to the actual codebase rather than creating empty folders for appearance.

Architecture principles:
1. Components present data; providers retrieve it; mappers normalize it; schemas validate it.
2. The 3D engine must not know which API supplied an object.
3. UI components must not make ad-hoc external API calls.
4. Local persistence must be behind clear repository/helper interfaces.
5. API failures must never crash the entire application or destroy the 3D scene.
6. Keep route-specific code and assets lazy-loaded where possible.
7. Keep shared state minimal and intentional.
8. Prefer simple, typed functions over unnecessary classes or abstraction layers.
9. Use semantic HTML and accessible controls.
10. Avoid duplicated logic, dead code, placeholder implementations, TODOs that conceal missing core functionality, and unnecessary dependencies.

Use strict TypeScript and robust error handling. Keep code readable and maintainable. Do not suppress TypeScript or lint errors just to get a green build. Do not leave console errors, broken links, hydration warnings, or avoidable accessibility warnings.

# 8. Local storage and privacy

Use Dexie/IndexedDB for:
- Favorites.
- Recently viewed objects.
- Cached API responses where useful.
- User-created local collections if implemented.

Use localStorage for small preferences such as:
- Visual quality.
- Motion preference.
- Scientific/cinematic mode.
- UI preferences.

Requirements:
- Version the IndexedDB schema and provide safe upgrade handling.
- Handle storage being unavailable, full, or cleared.
- Never store secrets or sensitive personal information.
- Provide controls to clear locally stored data.
- Explain that browser data is local and is not automatically backed up or synchronized.
- The app must still work if storage initialization fails.

# 9. Accessibility, responsive design, and performance

Treat accessibility and mobile as first-class requirements, not a final cosmetic pass.

Implement:
- Responsive layouts for desktop, tablet, and mobile.
- Keyboard-accessible navigation, dialogs, menus, search, and object selection.
- Visible focus states and semantic labels.
- Appropriate contrast and readable text over 3D scenes.
- Reduced-motion support.
- Non-3D alternatives for essential information and actions.
- Loading, empty, offline, and error states.
- Touch-friendly controls.
- A mobile-friendly simplified 3D scene and sensible quality defaults.

Performance goals:
- Keep the initial experience lightweight; defer heavy 3D assets and route-specific code.
- Avoid blocking the main thread with unnecessary work.
- Optimize images, textures, models, and fonts.
- Prevent repeated API requests and cache responsibly.
- Avoid excessive DOM nodes and reactive updates.
- Profile the actual app and fix measured bottlenecks.

Aim for Lighthouse 90+ performance on a reasonable desktop reference environment and 95+ accessibility, but do not fake metrics or compromise the visual experience to chase a number. Record the environment and actual results when reporting scores.

# 10. Testing and quality gates

Set up and run:
- Unit tests for domain models, data mappers, validation, and utility functions.
- Integration tests for provider adapters and local repositories, using mocked network responses.
- Playwright end-to-end tests for critical user journeys.

At minimum, verify:
1. The home page loads without runtime errors.
2. Navigation between core routes works.
3. The Solar System scene initializes and can select an object.
4. Planet detail pages render correctly.
5. Search and filters behave correctly.
6. Favorites can be added, persist after reload, and be removed.
7. API failure/rate-limit/offline states do not crash the application.
8. The app remains usable with reduced motion and on a narrow viewport.
9. Static production build succeeds.
10. No secrets are committed.

Add lint, type-check, test, and build scripts. Add GitHub Actions CI to run the relevant checks on pull requests and pushes. Use stable, maintainable workflows.

# 11. Open-source readiness

Prepare the repository so another developer can contribute without needing private access or undocumented knowledge.

Create and maintain:
- `README.md` with product overview, screenshots/demo placeholders only where real assets are not yet available, features, stack, requirements, setup, scripts, configuration, data sources, limitations, and deployment.
- `LICENSE` (MIT for original code unless the repository already has a different license; do not overwrite an existing license without explaining).
- `CONTRIBUTING.md`.
- `CODE_OF_CONDUCT.md`.
- `SECURITY.md`.
- `CHANGELOG.md` or a simple release-notes convention.
- `docs/architecture.md`.
- `docs/design-system.md`.
- `docs/data-sources-and-attribution.md`.
- `docs/3d-engine.md`.
- GitHub issue templates for bugs and feature requests.
- A pull request template.
- CI workflows.

Be precise about the licenses of third-party models, textures, images, fonts, and datasets. The MIT license for code does not automatically apply to external assets or scientific data.

Make first contributions approachable. Document how to add a data provider, celestial object, route, or 3D asset. Include clear development commands and troubleshooting.

# 12. Visual quality bar

The result must look and feel like a carefully art-directed product, not a generic AI-generated dashboard.

Before considering a page complete:
- Check spacing, alignment, typography, hierarchy, contrast, and responsive behavior.
- Ensure overlays do not obscure important parts of the 3D scene.
- Ensure text remains readable across bright and dark portions of the scene.
- Make transitions smooth but not slow or distracting.
- Check all buttons, links, menus, dialogs, sliders, and toggles actually work.
- Ensure all routes share one coherent design language.
- Use realistic content and consistent units.
- Remove generic filler copy and repeated placeholder cards.
- Make loading and error states as polished as the successful state.

Prefer fewer excellent interactions over many shallow features. Do not sacrifice usability or scientific integrity for visual spectacle.

# 13. Required execution workflow

Follow this sequence, but keep working autonomously rather than stopping after each phase.

**Phase 1 — Inspect**
- Inspect all repository files, package scripts, dependencies, existing code, and git status.
- Identify whether this is a new or existing project.
- Preserve useful existing work and do not overwrite user changes.
- Check official documentation and package compatibility for important dependencies.
- Write a concise implementation checklist in the repository (for example `docs/implementation-status.md`).

**Phase 2 — Foundation**
- Set up or repair SvelteKit, Svelte 5, TypeScript, Tailwind, static deployment, linting, formatting, and tests.
- Establish design tokens, typography, global styles, layout, navigation, and responsive foundations.
- Ensure the app runs before adding complex features.

**Phase 3 — Core experience**
- Implement the universe home and reusable 3D engine.
- Implement the Solar System explorer and planet detail routes.
- Deliver a visually impressive, functional core experience before spreading effort across secondary features.

**Phase 4 — Real data**
- Verify public endpoints and implement validated provider adapters.
- Add caching, request deduplication, attribution, and failure handling.
- Integrate exoplanets, asteroids, gallery, and discoveries where the data sources are reliable and useful.

**Phase 5 — Persistence and polish**
- Add local favorites/history/preferences.
- Complete mobile, accessibility, reduced-motion, offline, and WebGL fallback behavior.
- Profile and optimize performance.

**Phase 6 — Verify and document**
- Run formatting, lint, type-check, unit/integration tests, Playwright tests, and production build.
- Fix failures rather than merely listing them.
- Inspect the final app in a browser if browser tooling is available. Test actual interactions, not just compilation.
- Finish documentation and CI.
- Update the implementation checklist to reflect reality.

# 14. Working rules

- **Do the work.** A plan is not the deliverable.
- Do not stop after scaffolding or a static landing page.
- Do not replace real functionality with buttons that do nothing.
- Do not fabricate API responses or pretend a mocked feature uses live data.
- Do not introduce a backend, database server, authentication, paid API, or paid hosting requirement.
- Do not commit secrets, private keys, personal data, or machine-specific configuration.
- Do not use unlicensed assets.
- Do not blindly upgrade every dependency.
- Do not disable linting, type checks, tests, or accessibility rules to hide problems.
- Do not silently remove existing features or overwrite user work.
- Do not make claims about test results, API availability, or performance unless verified.
- If a task is blocked by credentials, CORS, licensing, or unavailable services, document the exact limitation, implement a safe fallback, and continue with all unblocked work.
- Keep a concise progress checklist and update it as work is completed.
- When a command fails, inspect the cause, fix it, and rerun it.
- Make decisions consistent with the product vision and avoid unnecessary questions.

# 15. Definition of done

COSMOS is ready for its first public release only when:

- It runs locally using documented commands.
- The home experience is polished and the core 3D Solar System experience is genuinely interactive.
- Core routes work and are responsive.
- At least the core data integrations are real, validated, attributed, and resilient; unavailable integrations are clearly documented and gracefully handled.
- Favorites and preferences work locally.
- There are no known critical runtime errors, broken primary interactions, or committed secrets.
- Formatting, lint, type-check, tests, and static production build have been run; failures are fixed or explicitly documented with reasons.
- Accessibility and reduced-motion behavior have been checked.
- README, contribution guidance, licensing, attribution, and CI are in place.
- The final report accurately lists implemented features, commands run, test/build outcomes, known limitations, and the next highest-value improvements.

## Start now

Inspect the repository and begin implementation immediately. Make the best engineering and design decisions you can. Continue until the definition of done is met as far as the available environment allows. Do not return only a plan. Your final response must summarize what you actually changed, how to run it, which checks passed or failed, and any remaining blockers.

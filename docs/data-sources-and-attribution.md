# Data sources and attribution

COSMOS uses public science data and original procedural visuals. NASA and ESA do not endorse this project.

## Live sources

| Source                                                                | Use                        | Browser CORS          | Notes                                                                             |
| --------------------------------------------------------------------- | -------------------------- | --------------------- | --------------------------------------------------------------------------------- |
| NASA Science APOD `https://science.nasa.gov/wp-json/wp/v2/apod-basic` | Daily astronomy content    | Yes, origin reflected | Replaces the retired `api.nasa.gov/planetary/apod` endpoint                       |
| NASA Image and Video Library `https://images-api.nasa.gov`            | Gallery and planet imagery | Yes                   | Individual items may carry photographer credits                                   |
| NASA NeoWs `https://api.nasa.gov/neo/rest/v1/feed`                    | Near-Earth objects         | Yes                   | Uses `DEMO_KEY` unless a user/deployer key is provided                            |
| NASA/NOAA EPIC `https://epic.gsfc.nasa.gov/api/natural`               | Earth full-disk imagery    | JSON yes              | Archive JPEGs display in `<img>`; latest day can lag today                        |
| NOAA SWPC Kp and GOES X-ray JSON                                      | Discovery Radar solar data | Yes, `*`              | Live planetary K-index and 0.1-0.8 nm X-ray flux                                  |
| NASA news RSS `https://www.nasa.gov/feed/`                            | Discovery Radar headlines  | Yes, `*`              | Titles, links, and publication dates from the public feed                         |
| NASA DONKI notifications                                              | Optional solar events      | Yes, `*`              | `DEMO_KEY` returned `OVER_RATE_LIMIT` on 2026-12-30; Radar uses NOAA SWPC instead |

## Snapshot / blocked sources

| Source                     | Status                                                        | COSMOS behavior                                                                           |
| -------------------------- | ------------------------------------------------------------- | ----------------------------------------------------------------------------------------- |
| NASA Exoplanet Archive TAP | No CORS headers                                               | Attempt live fetch, then load `static/data/exoplanets-snapshot.json` retrieved 2026-12-30 |
| JPL SBDB / SSD APIs        | No CORS; JPL asks that these APIs not be embedded in websites | Not called from the browser. NeoWs is used for asteroid approaches                        |
| NASA DONKI space weather   | DEMO_KEY can return `OVER_RATE_LIMIT`                         | Discovery Radar uses NOAA SWPC as the live solar fallback                                 |
| ESA Gaia Archive           | Optional stellar catalog                                      | Not required for core journeys; host-star fields come from the Exoplanet Archive snapshot |

## Reference facts

Solar System radii, masses, and orbital values come from NASA planetary fact sheets. They are reference figures, not live telemetry.

Time Machine positions use educational mean orbital elements and Kepler’s equation. They are not JPL Horizons state vectors.

Phenomena pages cite NASA overviews and label the difference between the scientific idea and the artistic simulation.

Light-Time Travel uses the speed of light for nearby sources. Cosmological look-back times use a flat ΛCDM integral with Planck 2018 parameters (`H0 = 67.4 km/s/Mpc`, `Ωm = 0.315`, `ΩΛ = 0.685`).

Observer Mode coordinates are converted from the educational Keplerian model and labeled approximate.

## Visual assets

- Planet and star surfaces are procedural canvas textures generated at runtime.
- The starfield is generated in the 3D engine.
- No third-party 3D models are bundled.
- Inter is licensed under the SIL Open Font License.

## Sample data

If a live source fails, COSMOS may show clearly labeled sample content. Sample rows are not presented as live observations.

## APOD copyright

Some APOD images are copyrighted by their creators. COSMOS displays the credit/copyright text supplied by the APOD feed and links to the source page.

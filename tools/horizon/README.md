# Distant Cambridge

CamWalk builds distant scenery from the same survey and painters as the streets. The browser fetches a small index and a subset of the compressed tiles in view. The files contain positions, linear colours and triangle indices. They need no material images, building scripts or collision meshes at the horizon.

## Working locally

Use Node 22.15 or later from the repository root.

```sh
npm run horizon
npm run dev
```

The regular `npm run build` includes this step. The first bake takes several minutes on a laptop. It works offline once the dependencies are installed. Subsequent builds verify the inputs and tile contents and reuse a complete matching bake. The development server can start without the bake for near work. It keeps the ordinary street range if the files are missing. Rerun the bake after changing geometry, terrain, trees or finishes and reload the page to review the result.

* `npm run horizon -- --pilot` limits the local output to the Station Road and Castle Mound approaches. It replaces the current local index. The next regular build restores full coverage.
* `npm run horizon -- --force` regenerates all cells even when the source key matches.
* `client/public/assets/horizon/` is generated and ignored. The build publishes the index after all referenced files exist. Keep the generated tiles out of source control.

## What to model

Use measured roof profiles and authored Kit detail. A tower, spire, continuous arcade or long roof can carry a view across a district. Keep its silhouette readable against the sky. The coarse pass uses footprint and measured roof planes for most buildings. It preserves more of the source geometry on [prominent landmarks](silhouette.ts). The closer tier keeps more window groups and openings. Very small trim, vehicles, pedestrians and interiors stay with the neighbourhood.

The [material means](../materials/representative.ts) describe diffuse reflectance in linear light, before the sun, sky and haze. Follow the [material guide](../buildings/MATERIALS.md) for Kit multipliers and home-plan targets. When introducing a finish, check its mean, physical scale, tint and any broad shading. Sample just the part of a licensed image that appears on a surface. A white multiplier alone can turn a distant façade white.

The same district or tree plot owns its near and distant geometry. A merged cell can cross several district boundaries. The renderer removes the indices of each owner once the detailed model is present. Long roads and railways retain their original owner even when their terrain triangles fall in separate cells. Do not make the high-detail neighbourhood larger to fill a missing skyline. Check the source painter, owner and view first.

For a landmark outside district streaming, use the same placement and foundation in both painters. For example, Pembroke Old Court has a single distant owner for its five adjoining footprints. It hands off to the mounted court while its collider stays in place. At long range a few centimetres of relief can disappear into the wall or flicker as the camera turns. The [chapel and clock examples](inlays.ts) cut the pattern into the wall itself. The [landmark tests](../../server/test/horizonLandmarks.test.ts) check the layers looking through the windows and the supports under the lantern.

The central ground uses static tiles. Its [distant pass](centre.ts) includes broad road surfaces, lawns and larger paved squares below the detailed ground. It skips minor lanes, river cuts and bridge decks. The continuous [terrain mesh](landscape.ts) sits underneath both layers. Check new ground work from a seated punt as well as from the street. A coarse triangle can bridge across a channel even where none of its corners are in the water.

## How to check a change

The [production skyline check](../verification/README.md#distant-daylight-views) repeats both approaches with a controller. Keep screenshot runs separate from timing runs.

1. Stand on Station Road near **953.6, 991.7**. Look east-southeast along the centreline at 103.34°. The station is about 412 m away. Check the arch openings between the nearer buildings and trees.
2. At Castle Mound, use **−192, −896** and look south-southeast at about 164°. Find the top of St John’s College Chapel to the left and King’s College Chapel to the right over St Giles. Walk to the marked arrival and check how the foreground roof and crowns change the skyline.
3. Use 1× and 4×, turn away and back, and walk across a handover in both directions. Check for missing or doubled geometry, white panels, glitter and sudden colour changes. Test a second teleport while downloads are outstanding. Check that a missing file leaves the street playable and that atmospheric changes restore the ordinary camera.
4. Match a dated reference photograph for the same place alongside the old and new game views. Record camera position, lens, lighting, date and uncertain features. Keep the photographs and measurements in ignored `test-results/`. For costs use a production build, the same route, browser and viewport, and one run at a time. Record control time, cold and repeat transfer, turns and walking p95, gaps over 100 ms, draw calls and memory. Measure WebGL allocations separately.

For a regression check in third person, start at **1057.34, 1016.83** facing 105° on Station Road. At 1× look down the centre line past the cycle marking. The arcade should still have colour near the former 308 m fog limit. Walk back to **932, 986.6** facing 103.34° and check the arch openings at 4×. At that point the street no longer supplies the station model.

On Castle Mound also face 128° from **−191.56, −895.83** at 1× with the camera tilted down about 27°. Check the broad crowns on the left and the four stone supports below the pinnacles of St John’s tower. Thin features above the roof can disappear if a reducer keeps only the tapered tip. Test the same silhouette in both tiers, including the transition between them.

## Streaming

The [offline encoder](encode.ts) uses a local centimetre grid, per-owner index ranges, delta coding and gzip. The [reader](../../client/src/three/horizonTile.ts) shares the layout and rejects malformed or oversized input. Stable file hashes allow a return visit to use the browser cache.

The [daylight layer](../../client/src/three/horizon.ts) starts after the opening street. It tests the camera frustum and uses asynchronous WebGL depth probes where available. A visible cell gets a projected error estimate from its nearest depth, drawing-buffer height and zoom. At 2× or more, cells crossing the vertical centre line qualify for detail a little sooner. This helps a small screen resolve a landmark while the player is looking directly at it. Separate thresholds for entering and leaving detail avoid rapid switches. The estimates are geometric heuristics. They do not bound the error of every opening. Keep the station and skyline checks when changing them.

The main camera extends to 1,560 m. Street-level selection, aiming, collision and interactions have their own shorter limits. The distant layer does not participate in arrival readiness. It can pause for travel and releases its GPU buffers on context loss. Its payload budget counts the decoded arrays and the corresponding WebGL buffers. It excludes transient downloads, driver storage and the neighbourhood's own memory. Content that only appears in an independent React layer may need a dedicated distant painter.

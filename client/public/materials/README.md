# Cambridge material sources

Keep the normal files in their original RGB OpenGL convention. In WebGL the shared surface materials upload X and Y as RG8 and recover positive Z after filtering. This halves their normal texture storage at every mip. It does not change transfer size. Roughness and pointing each use R8. Check custom shader hooks and exported colour when changing a channel.

Smooth render borrows the plaster relief and roughness at 1 m. Cast concrete uses the same two maps as asphalt at 4.04 m. Both use the supplied tint for colour. Painted brick retains stock relief at 2 m. Pale limestone shares the sandstone courses and has a broader highlight.

## Slate

[Roof Slates 03](https://polyhaven.com/a/roof_slates_03) by Rob Tuytel is CC0. The [slate preparation script](../../../tools/materials/slate.mts) replaces the pale ridge band with two aligned courses from the same colour and normal scans. The three-metre repeat and uniform roughness are unchanged. Run `node --import tsx tools/materials/slate.mts` to verify or append `--write` to regenerate from `8154284a`. A shallow checkout can supply the original material directory as the first argument.

## Brick and granite

CamWalk generates these [street](../../../tools/materials/courses.ts) and [Clare](../../../tools/materials/court.ts) materials offline under the [project licence](../../../LICENSE). The reference photographs stay out of the maps. The street sets use 1024 × 1024 pixels and the two Clare sets use 512 × 512. Each set has JPEG colour, OpenGL tangent-space normal and roughness maps. Each brick set also has a lossless `-pointing.webp` mask for [independent mortar colour](../../../tools/buildings/MATERIALS.md#match-the-brickwork).

| Prefix | Repeat | Pattern | Nominal pitch | Joint |
| --- | --- | --- | --- | --- |
| `stock` | 2 m | Six stretcher and header pairs per course in Flemish bond | 26 courses of 76.9 mm | 12 mm |
| `brick` | 3 m | Thirteen red stretchers per course | 40 courses of 75 mm | 10 mm |
| `courtBrick` | 2 m | Eight stretchers alternating with a course of sixteen headers | 30 courses of 66.7 mm | 8.6 mm |
| `libraryBrick` | 2 m | Four courses of nine stretchers followed by eighteen headers | 30 courses of 66.7 mm | 8.6 mm |
| `setts` | 3.45 m | Staggered granite, 27 varied lengths per course | 30 courses of 115 mm | 7 mm |

These are repeatable estimates. The [Cambridge Buff specification](https://www.imperialbricks.co.uk/wp-content/uploads/2024/02/Category-2-Cambridge-Buff-Reclamation-Cambridge-Buff-Technical-Information.pdf) gives a 68 mm brick height before mortar. The [Market Square study](https://www.cambridge.gov.uk/media/2g3nfadb/appendix-9-market-square-and-public-realm-designs-and-access-statement-addendum.pdf#page=16) informs the narrow joints. The [market painter](../../src/three/MarketPaving.ts) turns and stretches the courses across the aisle and into the drains.

The stock recipe uses Rob Tuytel’s [Yellow Brick](https://polyhaven.com/a/yellow_brick) (Poly Haven, CC0, the former `stock` maps at `8154284a`) as a visual and statistical reference. Pale lime spreads irregularly onto the clay around the nominal joint. Folds and worn patches affect colour, relief and roughness together. The 2 m bond keeps the brick heads aligned over openings. Use [a photograph of the actual street](../../../tools/region/CONTRIBUTING.md#acceptance-for-one-street) to judge the finish on a particular building.

At Clare the estimates of bond, spacing and tonal variation come from [Scott’s south range](https://commons.wikimedia.org/wiki/File:Clare_College_Memorial_Court_03.JPG) and [the library octagon](https://commons.wikimedia.org/wiki/File:Clare_College_Memorial_Court_05.JPG), photographed by The wub on 7 September 2013 ([CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/)). The recipes estimate relief and roughness. The `stock` tint and mortar for No. 105 [Gwydir Street](../../src/three/regional/streets/w4678100.ts) use [Keith Edkins’s photograph](https://commons.wikimedia.org/wiki/File:Another_former_pub_in_Gwydir_Street_-_geograph.org.uk_-_854154.jpg) of 22 June 2008 ([CC BY-SA 2.0](https://creativecommons.org/licenses/by-sa/2.0/)).

### Regenerate and check

Run from the repository root. The two bakes write to ignored `test-results/materials/` by default. Append `--write` to either bake to update its public maps. The measurement script reads the public files.

| Command | Result |
| --- | --- |
| `node --import tsx tools/materials/bake.mts` | Stock, red brick and granite |
| `node --import tsx tools/materials/bakeCourt.mts` | Court and library brick |
| `node --import tsx tools/materials/measure.mts` | Linear colour means and, for masonry, face and joint means and mortar coverage |

Compare the results with [masonry.ts](../../src/three/masonry.ts) after a recipe change. The colour maps use sRGB. Normals, roughness and coverage are linear data. Batches with separate mortar colours share a single-channel mask per finish. Its opening preview uses the mean joint coverage. The [distant colour calculation](../../../tools/materials/representative.ts) mixes the tinted face and mortar in linear light using that coverage, with a broad stain near the foot of instanced brick walls.

The [street](../../../server/test/cambridgeCourses.test.ts) and [Clare](../../../server/test/courtCourses.test.ts) tests sample the shipped maps against the recipes. Check sunlit and shaded walls at eye height and zoom, then turn slowly to check for shimmer. Include the mask where used when comparing downloads and memory in production.

## Shared delivery and scans

The following photographic scans come from [Poly Haven](https://polyhaven.com/license) under [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/). They are stored locally under shorter names.

The 3D scene uses WebP copies of diffuse maps when they are smaller at the same resolution. The walk also uses [prepared versions of the two outdoor HDR panoramas](../../../tools/verification/README.md#scene-textures) at their original dimensions. The source files remain unchanged. The renderer uploads the grayscale roughness scans as single-channel R8 textures. [Scan tests](../../../server/test/scanMaterials.test.ts) check that the red and green samples agree before the shaders use red.

The walk bundle includes a 16 × 16 colour preview of each diffuse map from the same source. Paving, planting and walls start with a flat normal and matte roughness. Nearby finishes load at full resolution during opening. More distant families use 512-pixel colour previews and 256-pixel normal and roughness previews until the camera can resolve more detail. The latter two are resampled as linear data and stored as lossless WebP. Approaching or zooming upgrades the same shared maps. Missing prepared images fall back to the originals, with one delayed retry on a failed JPEG. See [scene textures](../../../tools/verification/README.md#scene-textures).

| Local prefix | Source | Creator | Width per repeat |
| --- | --- | --- | --- |
| `stone` | [Sandstone Blocks 08](https://polyhaven.com/a/sandstone_blocks_08) | Rob Tuytel | 3 m |
| `pavement` | [Large Grey Tiles](https://polyhaven.com/a/large_grey_tiles) | Rob Tuytel | 1.74 m |
| `asphalt` | [Asphalt 04](https://polyhaven.com/a/asphalt_04) | Sergej Majboroda, photography, and Jenelle van Heerden, processing | 4.04 m |
| `slate` | [Roof Slates 03](https://polyhaven.com/a/roof_slates_03) | Rob Tuytel | 3 m |
| `cobble` | [Cobblestone Pavement](https://polyhaven.com/a/cobblestone_pavement) | Charlotte Baglioni | 2.15 m |
| `grass` | [Grass Path 2](https://polyhaven.com/a/grass_path_2) | Poly Haven | 2 m |

Each set contains a 2048 × 2048 sRGB diffuse map (`-diff.jpg`, 1024 for grass), a 1024 × 1024 OpenGL tangent-space normal map (`-normal.jpg`) and a 1024 × 1024 roughness map (`-rough.jpg`). Use the latter two as linear data. The warm sandstone approximates the local pale masonry.

`sky.hdr` is the 2K [Kloppenheim 06 pure sky](https://polyhaven.com/a/kloppenheim_06_puresky) by Greg Zaal and Jarod Guest. The clouds and sunlight are an artistic choice.

The 2048 × 1024 Radiance panorama `cambridge.hdr` is [Cambridge](https://polyhaven.com/a/cambridge) by Andreas Mischok, photographed in a university courtyard on an overcast day.

Additional 1K diffuse, normal and roughness sets come from the same CC0 library. The flint tint is adjusted at render time.

| Local prefix | Source | Creator | Width per repeat |
| --- | --- | --- | --- |
| `plaster` | [White Plaster 02](https://polyhaven.com/a/white_plaster_02) | Rob Tuytel | 1 m |
| `flint` | [Rock Wall 09](https://polyhaven.com/a/rock_wall_09) | Dimitrios Savva | 1.22 m |
| `rubble` | [Stone Brick Wall 001](https://polyhaven.com/a/stone_brick_wall_001) | Dimitrios Savva and Rico Cilliers | 2.5 m |
| `flags` | [Granite Tile 03](https://polyhaven.com/a/granite_tile_03) | Charlotte Baglioni | 1.802 m |
| `herringbone` | [Herringbone Pavement](https://polyhaven.com/a/herringbone_pavement) | Charlotte Baglioni | 2 m |
| `pavers` | [Herringbone Brick](https://polyhaven.com/a/herringbone_brick) | Rob Tuytel | 1.82 m |

The herringbone diffuse map is 2K, with 1K normal and roughness maps. The flagstone shader samples individual stones from the granite scan in 450 mm courses of varying length. These are photographic material samples laid to match Cambridge street references. They were not surveyed in place.

## Roof tiles and leaves

Only a few districts use these two sets, so they load with the first of them and not during opening.

| Local prefix | Source | Creator | Width per repeat |
| --- | --- | --- | --- |
| `pantile` | [Roof 09](https://polyhaven.com/a/roof_09), CC0 1.0 | Rob Tuytel | 3.2 m |
| `foliage` | Branch 30 of the [vegetation base texture pack](https://opengameart.org/content/paramecijs-vegetation-base-texture-pack), CC0 1.0 | paramecij | 1.2 m |

The `pantile` files are the unmodified 1K diffuse, OpenGL normal and roughness maps. Poly Haven gives a width of 4 m for the eleven columns. The walk uses 3.2 m, so that one tile is 0.29 m wide.

The [roof shader](../../src/three/regional/roofFinish.ts) reuses the CC0 `asphalt` maps above for fine grain, normals and roughness. It lays `plainClay` in staggered courses and `concreteTile` in straight interlocking columns. Estimated tile width and exposed height are 165 × 100 mm and 300 × 320 mm respectively. The joints fade as the projected tiles get smaller. These finishes need no separate image sets. See the [roof guide](../../../tools/buildings/MATERIALS.md#choose-a-roof-covering) for home-plan names and modelling notes.

The `foliage` files are our own derivative, released under CC0 1.0 as well. `node tools/region/foliage.mjs` lays copies of the [branch picture](../vegetation/credits.html) over each other and writes a 1024 × 1024 diffuse map, a 512 × 512 normal map and an even roughness map. They fill the inside of hedges and shrubs between the separate leaf cards.

## Window backdrops

The room views use Poly Haven’s CC0 [Comfy Cafe](https://polyhaven.com/a/comfy_cafe) and [Decor Shop](https://polyhaven.com/a/decor_shop) by Sergej Majboroda, [Phone Shop](https://polyhaven.com/a/phone_shop) by Philip Modin, [Warm Restaurant](https://polyhaven.com/a/warm_restaurant) by Greg Zaal and Jarod Guest, and [Gear Store](https://polyhaven.com/a/gear_store) by Dimitrios Savva and Jarod Guest. These photographic interiors approximate depth behind the shop-specific glazing, fittings and merchandise. They do not document each tenant's actual interior.

The build resizes the three 8K JPEGs to 3072 × 1536 and tone maps the two HDR panoramas to sRGB at 2048 × 1024. Before encoding, it trims equal bands above and below the window views. The shader adjusts the vertical coordinate to keep the horizon and scale in place. Window reflections and night lighting remain dynamic.

| Panorama | Full WebP | Preview or fallback |
| --- | --- | --- |
| Comfy Cafe and Decor Shop | 3072 × 1152 | 768 × 288 WebP preview |
| Phone Shop | 3072 × 1024 | 768 × 256 WebP preview |
| Gear Store | 2048 × 896 | 768 × 336 JPEG fallback |
| Warm Restaurant | 2048 × 768 | 768 × 288 JPEG fallback |

The browser requests the tone-mapped JPEGs only if the corresponding WebP fails. Check the maximum pane heights in `client/roomBand.ts` when changing a shopfront that uses a panorama.

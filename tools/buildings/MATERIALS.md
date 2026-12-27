# Shared materials for Cambridge

**Reuse the [Kit](../../client/src/three/kit.ts) finishes by default.** Keep the silhouette, recesses, glazing bars, sills, doors, displays and lettering in geometry or procedural detail. A shared surface supplies the grain and relief between those edges. Avoid whole-façade photos, photographic window crops and fake room backdrops. Keep good existing models and upgrade older placeholders as you work past them.

## Choose a finish and tint

Pass `finish:#rrggbb` to the Kit. The finish selects the [surface](../../client/src/three/materials.ts) and the colour multiplies it. Start with `#ffffff` to see the untinted surface. Reuse the same finish for neighbouring buildings and adjust their colours independently. The renderer shares maps and batches compatible shapes. A plain hex value uses `matte`.

| Part | Example | What to check |
| --- | --- | --- |
| Cambridge stock or red brick | `stock:#f1e5cb`, `brick:#b96e56` | Match bond, coursing and tint across returns. `paintedStock` keeps the relief under a coat of paint. |
| Dressed stone and flint | `stone:#e4d8c0`, `portland:#eee9df`, `flint:#ccccca` | The two ashlar finishes share 3 m coursing. Use `rubble` for irregular masonry where supported by evidence. |
| Render and concrete | `render:#eceae3`, `plaster:#efe7d8`, `castConcrete:#cdcac0` | Smooth render and precast concrete take their colour from the tint. `plaster` includes the original patchy colour. Use `concreteTile` for interlocking roofs. |
| Paving | `flags:#e6e1d6`, `herringbone:#d7b59d`, `setts:#efebe5` | Check paving courses, kerb heights and the junction with the next surface. |
| Hedges, shrubs and grasses | `foliage:#5f7b3c`, `xuLeaves:#929fb2`, `blades:#cbb98d` | Start from the shared painters in [plants.ts](../../client/src/three/plants.ts), or `thicket` for a hedge. `foliage` covers a core in metres. `xuLeaves` and `blades` are cut-out pictures for one-triangle cards. |
| Trunks of individually modelled trees | `bark:#63554b` | Use the [Scots pine](../../client/src/three/regional/scotsPine.ts) as an example. The surface borrows the grove’s bark maps. Use a whole number of UV repeats around a tapered stem, about 1.4 m per repeat at the foot. |
| Windows and shop displays | `glass:#354153`, `plateGlass:#a1b7be` | Use reflective `glass` in a [sash](../../client/src/three/blocks/sashWindow.ts). Use a thin transparent `plateGlass` pane over [physical stock](../../client/src/three/blocks/shopDisplays.ts). Avoid stacked transparent panes. |
| Bare metal and painted iron | `metal:#a3a6a7`, `enamel:#263731` | Exposed metal reflects differently from a coated railing. Use `enamel` for glossy paint or a matte tint for dull paint. |
| Timber and painted joinery | `matte:#805a3e`, `#ede7d8` | Model rails, stiles and boards. Vary timber tints subtly. The walk has no dedicated wood scan. Unknown prefixes fall back to a plain material. |

## Match the brickwork

Choose the [bond and course height](../../client/public/materials/README.md#brick-and-granite) from a dated street photograph. Use `stock` for Flemish bond and `brick` for red stretchers. At Clare, [Scott’s range](../../client/src/three/regional/memorialCourt.ts) uses `courtBrick` with alternating header and stretcher courses. The [Forbes Mellon Library](../../client/src/three/regional/forbesParts.ts) uses `libraryBrick` with a header course every fifth row.

One tint colours the whole wall. To pick out the mortar, append a second hex colour and optionally a variation from `0` to `1`. The default `1` retains the full texture variation. Reduce it for quieter brickwork. The mortar colour is a target in both examples.

| Where | Example | First colour |
| --- | --- | --- |
| Kit | `courtBrick:#f2f7ff:#b4aca5:0.76` | Multiplier on the brick finish |
| [Regional home plan](../../client/src/three/regional/streets/w4678100.ts), No. 105 Gwydir Street | `wall: 'gault:#a79b86:#968a7a:0.77'` | Target brick colour before lighting. [The home painter](../../client/src/three/regional/homeFinish.ts) compensates for the base colour. |

Home plans accept the mortar option on `gault` (buff stock) and `brick`. Use `painted` when the joints show through paint and `render` for a smooth finish. For broad weathering on free faces, vary the corner shading across the plinth or below a sill. Instanced brick already darkens near street level. Check both brick and mortar in shade before adding more.

## Choose a roof covering

Keep the measured slopes, eaves and ridges. Match the surface to a photograph and run courses across party walls. The [home roof painter](../../client/src/three/regional/homeRoof.ts) lays them out in metres along the slope.

| Home `cover` | Kit finish | Look for |
| --- | --- | --- |
| `slate` | `slate:#9099a3` | Thin overlapping slates |
| `plain` | `plainClay:#8d4f3b` | Small clay tiles with staggered joints |
| `concrete` | `concreteTile:#766a62` | Larger interlocking tiles in straight columns |
| `pantile` | `pantile:#ffac7a` | Rounded rolls running down to the gutter |

The home painter models pantile rolls on small, low roofs up close. For bespoke eaves use `pantileUV` in [placeParts.ts](../../client/src/three/regional/placeParts.ts) to align each column of the scan with a modelled roll. Review clay and concrete courses in the walk. The single-building GLB export approximates both with a tinted scan.

## Keep a physical scale

Keep white-painted sashes, reveals, sills and shop displays in geometry. For repeated recessed windows, [windowGlass](../../client/src/three/wallPanel.ts) grades the panes from head to sill and adds occasional blinds. Use one stable seed per room so a blind stays on the upper sash across rebuilds.

Work in metres. A repeat is the width of one complete texture. The [source table](../../client/public/materials/README.md) records the sizes. For example, stock brick repeats every 2 m and sandstone every 3 m. The shared shader scales instanced masonry boxes to their dimensions. A 4 m stock-brick wall should show two repeats. Avoid changing a cached texture’s repeat or offset for one site.

```ts
// Wall space, with +Z facing the street. Four metres of stock brick under a stone cap.
k.box(0, 1.5, -0.12, 4, 3, 0.24, 'stock:#f1e5cb')
k.box(0, 3.09, -0.12, 4.08, 0.18, 0.3, 'stone:#e4d8c0')
```

- For triangles, `k.tri` projects gentle slopes onto the ground and uses local X and Y for upright faces by default. A vertical return along Z needs its own local wall frame or explicit UVs. For a tiled scan, give the three vertices matching UV pairs in metres. Keep colour, normal and roughness maps aligned. Match courses on either side of a seam and check for stretched or collapsed islands.
- Keep triangle winding consistent and normals facing out. The Kit computes flat normals for triangle faces. For custom meshes use finite unit normals, hard breaks at masonry corners and smooth shading around curves. Check both sides of an arch and look along the wall at a grazing angle.
- Walk up to the surface in daylight and inspect it at 1× and 4×. Compare the scale with doors and steps. Look for repeating stains, flicker, seams and flipped lighting. Keep distant detail inexpensive.

## When a shared finish is missing

First check the existing palette with a different tint. If a new set is needed, coordinate with the shared renderer owner. Record the creator, original asset URL, licence and link, permission to redistribute originals and derivatives, credits, local files, edits and physical repeat in the [material sources](../../client/public/materials/README.md). Update [third-party notices](../../THIRD_PARTY_NOTICES.md) where required. Keep reference-only files out of shipped assets.

Choose the smallest resolution that holds up at 4×. Most shared sets use 1K–2K maps and the two Clare brick sets use 512 pixels per side. Colour is sRGB. Tangent-space OpenGL normals, roughness and mortar coverage are linear data. Preserve small previews, upgrade on approach or zoom and check fallback loading. Use the [scene texture checks](../verification/README.md#scene-textures) and [district costs](../region/CONTRIBUTING.md#cost-as-detail-grows) to review new transfers, memory and frame times.

Shared roughness and metal presets, weathering and more Cambridge finishes can evolve separately. Benchmark KTX2/Basis and selective higher resolution on capable devices before adopting them. Street work can proceed with today’s surfaces.

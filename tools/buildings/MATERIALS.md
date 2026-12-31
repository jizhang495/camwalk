# Shared materials for Cambridge

**Reuse the [Kit](../../client/src/three/kit.ts) finishes by default.** Keep the silhouette, recesses, glazing bars, sills, doors, displays and lettering in geometry or procedural detail. A shared surface supplies the grain and relief between those edges. Avoid whole-façade photos, photographic window crops and fake room backdrops. Keep good existing models and upgrade older placeholders as you work past them.

## Choose a finish and tint

Pass `finish:#rrggbb` to the Kit. The finish selects the [surface](../../client/src/three/materials.ts) and the colour multiplies it. Start with `#ffffff` to see the untinted surface. Reuse the same finish for neighbouring buildings and adjust their colours independently. The renderer shares maps and batches compatible shapes. A plain hex value uses `matte`.

The library has 19 repeating sets of colour, normal and roughness maps. Four brick bonds and the granite setts are generated offline. The other 14 come from existing sources. A finish can reuse those maps with a different tint, layout or response to light. Plain clay and concrete roof tiles, for example, generate their joints in the shader and borrow fine grain from asphalt. A new tint costs no extra texture download.

| Part | Example | What to check |
| --- | --- | --- |
| Cambridge stock or red brick | `stock:#f1e5cb`, `brick:#b96e56` | Match bond, coursing and tint across returns. `paintedStock` keeps the relief under a coat of paint. |
| Dressed stone and flint | `stone:#e4d8c0`, `portland:#eee9df`, `flint:#ccccca` | The two ashlar finishes share 3 m coursing. |
| Rubble masonry | `rubble:#ffebc8`, `roughRubble:#fff8da` | Use `roughRubble` for broken courses of small, irregular stones like those on Trinity Lane. It reuses the 2.5 m rubble maps and distant colour. Give adjoining wall triangles continuous UVs in metres. |
| Render and concrete | `render:#eceae3`, `plaster:#efe7d8`, `castConcrete:#cdcac0` | Smooth render and precast concrete take their colour from the tint. `plaster` includes the original patchy colour. Use `concreteTile` for interlocking roofs. |
| Exposed concrete blockwork | `concreteBlock:#ccc6bb` | Use metre UVs and align courses across returns and openings. The [Grantchester Road houses](../../client/src/three/regional/places/bartonClose.ts) use staggered 16 × 8 inch blocks with recessed joints and shared concrete grain. |
| Paving | `flags:#e6e1d6`, `herringbone:#d7b59d`, `setts:#efebe5` | Check paving courses, kerb heights and the junction with the next surface. |
| Gravel | `aggregate:#969288`, `looseGravel:#b6a27e` | Use `aggregate` for a compacted lane and `looseGravel` for exposed chips on a drive. Both share the asphalt maps. Pass [gravelUV](../../client/src/three/regional/placeParts.ts) to `pave` for coarse grain continuous across adjoining outlines. |
| Hedges, shrubs and grasses | `foliage:#5f7b3c`, `xuLeaves:#929fb2`, `blades:#cbb98d` | Start from the shared painters in [plants.ts](../../client/src/three/plants.ts), or `thicket` for a hedge. `foliage` covers a core in metres. `xuLeaves` and `blades` are cut-out pictures for one-triangle cards. |
| Trunks of individually modelled trees | `bark:#63554b` | Use the [Scots pine](../../client/src/three/regional/scotsPine.ts) as an example. The surface borrows the grove’s bark maps. Use a whole number of UV repeats around a tapered stem, about 1.4 m per repeat at the foot. |
| Windows and shop displays | `glass:#354153`, `plateGlass:#a1b7be` | Use reflective `glass` in a [sash](../../client/src/three/blocks/sashWindow.ts). Use a thin transparent `plateGlass` pane over [physical stock](../../client/src/three/blocks/shopDisplays.ts). Avoid stacked transparent panes. |
| Bare metal and painted iron | `metal:#a3a6a7`, `enamel:#263731` | Exposed metal reflects differently from a coated railing. Use `enamel` for glossy paint or a matte tint for dull paint. |
| Painted sheet cladding | `ribbedMetal:#dcdbd5` | Run U horizontally across the ribs in metres. The 200 mm folds fade with distance. Model changes of plane, openings and trims. See the [sorting office](../../client/src/three/regional/places/cliftonMail.ts). |
| Timber and painted joinery | `weatheredOak:#66646d`, `matte:#805a3e`, `#ede7d8` | Model rails, stiles and boards. For exposed oak, use triangles with UVs in metres and V along the grain, as on [Trinity Great Gate](../../client/src/three/trinityGateMasonry.ts). Its fine grain fades with distance. Use a plain tint for painted joinery and instanced boxes. |

## Match the brickwork

Choose the [bond and course height](../../client/public/materials/README.md#brick-and-granite) from a dated street photograph. Use `stock` for Flemish bond and `brick` for red stretchers. At Clare, [Scott’s range](../../client/src/three/regional/memorialCourt.ts) uses `courtBrick` with alternating header and stretcher courses. The [Forbes Mellon Library](../../client/src/three/regional/forbesParts.ts) uses `libraryBrick` with a header course every fifth row.

One tint colours the whole wall. To pick out the mortar, append a second hex colour and optionally a variation from `0` to `1`. The default `1` retains the full texture variation. Reduce it for quieter brickwork. The mortar colour is a target in both examples.

| Where | Example | First colour |
| --- | --- | --- |
| Kit | `courtBrick:#f2f7ff:#b4aca5:0.76` | Multiplier on the brick finish |
| [Regional home plan](../../client/src/three/regional/streets/w4678100.ts), No. 105 Gwydir Street | `wall: 'gault:#a79b86:#968a7a:0.77'` | Target brick colour before lighting. [The home painter](../../client/src/three/regional/homeFinish.ts) compensates for the base colour. |

Home plans accept the mortar option on `gault` (buff stock) and `brick`. Use `painted` when the joints show through paint, `render` for a smooth finish and `portland` for pale coursed stone. A home plan takes a target colour for each of these. Keep plan names such as `gault` out of direct Kit calls. Use `stock` there.

Use `flint` for the full 1.22 m repeat seen at [Selwyn](../../client/src/three/regional/streets/w119583203.ts). For pebbledash use `dash` in a home plan. It rotates the same scan and repeats it nine times as often. Both accept target colours.

On red stretcher walls with a separate mortar colour, the shader varies firing from brick to brick. The variation follows the [baked courses](../materials/courses.ts), fades at the joint edges and disappears as the course gets small on screen. Keep the wall UVs continuous along the façade. Check corners and long runs at walking distance and 4×. A low variation setting also softens the firing differences.

For visibly mixed buff, grey and rose Flemish brick, use a pointed Kit finish such as `mixedStock:#fffffd:#aa9984:0.72`. It shares the stock maps and varies individual faces. Keep ordinary stock on even walls. Follow [Magdalene’s repairs](../../client/src/three/brickRepair.ts) to give a repaired patch its own tint without breaking the courses.

For dressed limestone, [`limestone('#bcb9ad', 0.46)`](../../client/src/three/limestone.ts) takes an unlit colour target and a local stain from 0 to 1. Give exposed faces, sheltered returns and runoff below ledges separate values where the photograph shows staining. It uses the existing Portland finish.

Use `honedStone:#dbdad4` for smooth shafts, steps and carved details without block joints. The tint sets the colour. Shared fine relief, roughness and local weathering keep the stone from looking flat.

Choose `tooledStone:#8c887f` for visibly punched stone, as on the [Fitzwilliam plinth](../../client/src/three/regional/fitzBalustrade.ts). It reuses the same maps. Model the individual blocks and joints and use metre UVs for the tool marks. Keep upper courses smooth where the photograph shows a change of finish.

## Match a road and its pavements

Start with the mapped surface and the [regional finish rules](../../client/src/three/regional/roadFinish.ts). Keep the road and each pavement distinct. For example, [Saxon Street](../../client/src/three/regional/streets/w4040788.ts) has stone setts between the kerbs. Asphalt shares its grain with other finishes, but the darker binder belongs only to exposed tarmac. Keep nearby and distant colours consistent through the [representative colour calculation](../materials/representative.ts).

If a photo confirms only part of one pavement, specify `walks` in its [street study](../../client/src/three/regional/streets/w3812661.ts). Each entry gives the zero-based way segment, the side looking along the way (−1 left or +1 right), and an asphalt or paver finish. Check both ends and the opposite side on foot. Use `tarmac` for both sides only when the evidence supports the whole way.

## Choose a roof covering

Keep the measured slopes, eaves and ridges. Match the surface to a photograph and run courses across party walls. The [home roof painter](../../client/src/three/regional/homeRoof.ts) lays them out in metres along the slope.

| Home `cover` | Kit finish | Look for |
| --- | --- | --- |
| `slate` | `slate:#9099a3` | Thin overlapping slates |
| `plain` | `plainClay:#8d4f3b` | Small clay tiles with staggered joints |
| `concrete` | `concreteTile:#766a62` | Larger interlocking tiles in straight columns |
| `pantile` | `pantile:#ffac7a` | Rounded rolls running down to the gutter |

For a close-cut thatched roof use `thatch:#61584d` on Kit triangles. The tint sets the average colour. Run U along the eaves and V up the slope in metres. The [shared grain](../../client/src/three/thatch.ts) supplies short straw ends and weathered tufts. Model the depth of the eaves, the profile of the ridge and its decorative spars separately.

For weathered plain tiles on bespoke slopes, use `agedClay` for varied firing or `mossyClay` for visible green growth. Both share the aggregate maps. Lay out UVs in metres up from the eaves. Use a multiplier in direct Kit calls and a target colour in [`coat()`](../../client/src/three/regional/homeFinish.ts). The single-building GLB export keeps the mean colour of procedural tiles.

The home painter models pantile rolls on small, low roofs up close. For bespoke eaves use `pantileUV` in [placeParts.ts](../../client/src/three/regional/placeParts.ts) to align each column of the scan with a modelled roll. Review clay and concrete courses in the walk.

## Keep a physical scale

Keep white-painted sashes, reveals, sills and shop displays in geometry. For repeated recessed windows, [windowGlass](../../client/src/three/wallPanel.ts) grades the panes from head to sill and adds occasional blinds. Use one stable seed per room so a blind stays on the upper sash across rebuilds.

Where a narrow lane reflects a facing row of sash windows, [Taylor Library](../../client/src/three/taylorLibrary.ts) uses `streetWindow` on upright, opaque panes. Supply U as metres to the right from the opposite sash centre and V as metres across the lane. Check the reflection from both ends of the street. For other surroundings use ordinary `glass`.

For sash curtains or leaded lights inside existing joinery, [collegeGlazing](../../client/src/three/blocks/collegeGlazing.ts) takes the clear opening and a stable room seed. Match the rail height or lead grid to the photograph. Keep larger mullions and surrounding stonework in the building model.

Work in metres. A repeat is the width of one complete texture. The [source table](../../client/public/materials/README.md) records the sizes. For example, stock brick repeats every 2 m and sandstone every 3 m. The shared shader scales instanced masonry boxes to their dimensions. A 4 m stock-brick wall should show two repeats. Avoid changing a cached texture’s repeat or offset for one site.

```ts
// Wall space, with +Z facing the street. Four metres of stock brick under a stone cap.
k.box(0, 1.5, -0.12, 4, 3, 0.24, 'stock:#f1e5cb')
k.box(0, 3.09, -0.12, 4.08, 0.18, 0.3, 'stone:#e4d8c0')
```

- For triangles, `k.tri` projects gentle slopes onto the ground and uses local X and Y for upright faces by default. A vertical return along Z needs its own local wall frame or explicit UVs. For a tiled scan, give the three vertices matching UV pairs in metres. Keep colour, normal and roughness maps aligned. Match courses on either side of a seam and check for stretched or collapsed islands.
- Keep triangle winding consistent and normals facing out. The Kit computes flat normals for triangle faces. For custom meshes use finite unit normals, hard breaks at masonry corners and smooth shading around curves. Check both sides of an arch and look along the wall at a grazing angle.
- Walk up to the surface in daylight and inspect it at 1× and 4×. Compare the scale with doors and steps. Look for repeating stains, flicker, seams and flipped lighting. Keep distant detail inexpensive.

## Check relief and wear

Look along a wall in slanting light, then turn and walk past it. A normal map changes the apparent direction of a face. Roughness determines how widely a highlight spreads. Check both in shade as well as sun before adjusting the tint. The [stone and slate finishes](../../client/src/three/mineralFinish.ts) compensate for a bias in the scanned normals. Their roughness varies with the grain and clefts. Run `node --import tsx tools/materials/measure.mts --response` to inspect mean tangent XY, mean roughness and its standard deviation in the source maps. These values precede the shader and lighting.

Brick, render and other [weathered walls](../../client/src/three/surfaceWear.ts) already have light variation and splash marks near street level. Avoid a second dark stripe. Add local weathering below a sill or drain only where the reference supports it. On kerbs carry the same distance along the edge across the top and front so joints line up, including on ramps.

Choose a dated photograph before setting up the camera. Compare an unchanged view, the revision and the photograph together. Match position, lens and lighting as closely as practical. Judge material, pattern size and colour separately on the same unobstructed parts. Record differences in sun, exposure or building date. Look at the complete street again after a close crop improves. A better colour reading on one wall says little about missing bays, roof shapes or the wrong pavement.

Check what the previous view got right, too. For example, a deeper doorway can still lose a carved surround or the grain of its timber. Keep or restore those details and recheck the same view and an oblique approach.

## When a shared finish is missing

First check the existing palette with a different tint. If a new set is needed, coordinate with the shared renderer owner. Record the creator, original asset URL, licence and link, permission to redistribute originals and derivatives, credits, local files, edits and physical repeat in the [material sources](../../client/public/materials/README.md). Update [third-party notices](../../THIRD_PARTY_NOTICES.md) where required. Keep reference-only files out of shipped assets.

Choose the smallest resolution that holds up at 4×. Most shared sets use 1K–2K maps and the two Clare brick sets use 512 pixels per side. Colour is sRGB. Tangent-space OpenGL normals, roughness and mortar coverage are linear data. Preserve small previews, upgrade on approach or zoom and check fallback loading. Use the [scene texture checks](../verification/README.md#scene-textures) and [district costs](../region/CONTRIBUTING.md#cost-as-detail-grows) to review new transfers, memory and frame times.

Shared roughness and metal presets, weathering and more Cambridge finishes can evolve separately. Benchmark KTX2/Basis and selective higher resolution on capable devices before adopting them. Street work can proceed with today’s surfaces.

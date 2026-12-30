# Photographs and matched game views

Look up a **full ID**, choose an angle, then export its camera. For example, John Sutton’s photograph shows the junction of Walton Way and Milne Avenue. The same photograph also informed the turn and the 4× detail.

```sh
npm run photos -- w640386502
npm run photos -- B212
npm run photos -- streets-k/kx12 --frame land144
npm run photos -- streets-k/kx12 --frame land155 --download
```

The last two commands print the source, observations, recorded versions and a command for [the street verifier](../verification/README.md). Each makes its own folder under ignored `test-results/photos/`. Run the printed command to render the **current checkout**. Append `--plan` for a quick camera check without launching Chrome. With no `--frame`, the exporter uses the last capture in the original series.

`--download` is optional and operates on one selected source. It reads an existing public asset from Git or requests the recorded Commons or Geograph image and checks its SHA-256 before saving a fresh copy. It never consults the original review cache. A changed file, an inaccessible source or a link-only citation needs manual review. Keep existing evidence. Do not replace a historical checksum with the checksum of a newer image.

## How links work

- One [photo record](photos/commons-158280294.json) carries the citation, credit, date, licence, known aliases and available image information. Keep the source ID stable. Prefer `commons-<pageid>` or `geograph-<number>`. An opaque `ref-` ID also works for sources without a public ID. Store links and metadata only. Some old photos already exist as licensed game assets.
- Each view has a unique `batch/view` key. Link it as `commons-158280294#streets-k/kx12` in the relevant building’s [site record](../buildings/sites/w640386502.json) and the block’s `properties.photoViews`. Include both subject blocks and the camera block when they differ. [Other feature IDs](features.json) cover streets, paths, nodes and survey-only footprints. Preserve part suffixes. A shared photograph can have several angles, targets and batches.
- `targets` identifies features under study. `cameraBlock` is where the game camera stood. `context` may name a nearby way or local component. A reference can cover several façades. It cannot by itself confirm a tenant, access or architectural accuracy.
- A string `review` refers to a scene in its [batch history](history/streets-k.json). Grades apply once to the scene. Other reviews are inline. Keep rejected attempts and earlier assessments labelled. A supporting citation can reuse the main camera. A context-only source has no matched camera. Never count these as independent grades.
- Use `npm run catalogue:check` to check links, camera exports, versions and grade references offline. No production build or image download is required.

## Reproducing a comparison

Choose the actual before and after capture IDs in the record. Compare the positions, crop and lighting, including any frame-specific overrides. To rerender a published revision, use a separate checkout of the reported commit and supply the exported camera file by absolute path. Older verifier versions may lack absolute eye or roll support. For those poses use the current verification adapter in that checkout and record that change. Use the same camera for both sides when evaluating new work.

Coordinates are metres east and south, with absolute eye Y above the Cam datum. Heading is clockwise from north in degrees, pitch is in radians, and roll is in degrees. `vfov` is the vertical angle in degrees, `viewSize` is the width and height in pixels. Captures may use different ground elevations. Third-person views retain their own pose and crop but the verifier omits the player. Preserve the full source aspect ratio. Historical patch boxes use source pixels in x, y, width, height order. Crops and annotations are recorded for inspection and are not applied automatically.

The [lighting and capture settings](history/lighting.json) describe the later daylight series. The development renderer reused a local set of materials and distant scenery. `exact` means the recorded source inputs matched a Git revision. `local` marks an intermediate worktree snapshot. Its `comparisonRevision` is a reachable alternative. For an overall PR #98 comparison use `e9764669` and `14e4e58b` when two snapshots resolve to the same fallback. Frame hashes identify the originals. Rendering again can produce different pixels even with identical code.

Keep the local archives for unmatched sources, annotations, unsaved worktree states and original renders. A fresh camera export or a verified download alone cannot recover this evidence.

# Cambridge building catalogue

Run from the repository root. These commands work offline.

```sh
npm run buildings
npm run buildings -- "King’s Dough"
npm run buildings -- w1037990951
npm run buildings -- --all w5639400
npm run buildings -- --missing-height
npm run buildings -- --issues
npm run --silent buildings -- "Malcolm Street" --json
npm run buildings -- --write
npm run buildings:review
```

Start with the [geographic catalogue](../catalogue/README.md) to find a district,
block and full footprint ID. The building catalogue covers the central data
extract and other game footprints with a model or site notes by default.
Use `--all` to search every game footprint, including
generic buildings and scenery outside the playable boundary. Preserve any part
suffix in the ID, for example `r10603420.2`. The link opens the parent OSM relation.

`--write` exports the default catalogue to `test-results/buildings.json`.
`--json` sends the current selection to stdout. Both exports carry attribution and
the coordinate projection. The review command builds `test-results/buildings.html`.
Open that file locally with the repository in place so its previews can load.
Search for a tenant such as Tindalls or select a building and use its camera
menu to compare individual frontages. The arrow on the enlarged map shows
the approach, and the Street View link uses that preview's position and angle.
Google may open a different camera or date. Only the external links need a connection.
For a regional model, run `node tools/atlas/render.mjs --blocks w5639400`
with the desired ID before `npm run buildings:review`. The report links to the
local image in `test-results/blocks` when available. Re-render after edits to
avoid comparing a stale image. These local captures are independent of the map’s curated landmarks.
Run `node tools/buildings/check.mjs` with Chrome installed to test the report.
In TypeScript, call `await loadCatalogue()` from [records.ts](records.ts) and
`searchBuildings(catalogue.buildings, query)` from [search.ts](search.ts).

## Edit one site

1. Find the footprint with `npm run districts -- --find "<name or ID>"` and
   check the outline at its OSM way or relation. The ID is the join key.
   Use a game footprint. Survey-only IDs need a map import before they can have site records.
   Shops on either side of a party wall can have very close map pins.
2. Add a file named `sites/<id>.json`. See [7–21 King Street](sites/w1037990951.json)
   for multiple shops sharing a footprint. For shared photographs with matched
   game cameras, link [photo views](../catalogue/PHOTOS.md) by stable ID.
   A record with just `photoViews` can document a place with no known frontage.
   Give each known frontage a name and source
   URL. Add an address, window notes and outstanding issues when known. Only set
   `lastVerified` (`YYYY-MM-DD`) after checking the site against dated evidence.
   Optionally add a `references` array for the whole site, as in [Cambridge Cyclepoint](sites/w317744426.json).
   Use a public HTTP(S) `url` for each photograph and include `photographer`,
   `date` (`YYYY-MM-DD`) and `description` when known. Keep photographs out of Git.
3. Site notes add evidence to the developer catalogue. To change what players see,
   edit the linked [model](../../client/src/three/blocks/). Refresh its viewpoints
   with `npm run blocks -- --write <id>` and inspect the record with
   `npm run buildings -- <id>`.

## Assess a building

Add an optional `assessment` to `sites/<id>.json`. No empty records are needed. This example from [St Edmund’s College Chapel](sites/w147318813.json) leaves the interior unassessed.

```json
{
  "assessment": { "exterior": "detailed", "materials": "customised", "priority": "destination" }
}
```

| Attribute | Values | What to check |
| --- | --- | --- |
| Exterior | `basic`, `detailed`, `verified` | Overall massing, then distinctive elevations, openings and roofline |
| Interior | `none`, `partial`, `accessible` | No interior, limited rooms, or the main interior reachable during normal play |
| Materials | `default`, `customised`, `verified` | Standard finishes, then site-specific choices, tints or relief |
| Priority | `ordinary`, `destination`, `landmark` | Expected player interest, independent of current quality |

Leave unknown fields out. A priority or a partial assessment can be the only entry. Use `verified` only after comparing that attribute with a dated photograph from a matched viewpoint. Record `lastVerified` and link a photograph in `references` or `photoViews`. Describe remaining gaps under `issues`. An accessible interior refers to gameplay, with no implication about real-world access.

Check [coverage by block or district](../catalogue/README.md#track-progress) with `npm run districts -- --progress`. Geometry, heights and evidence links are read from existing files.

## Model the exterior

Build new façades with modelled or procedural windows, glazing bars,
doors, signs and shallow displays that stay crisp at walking distance
and zoom. Reuse [shared materials](MATERIALS.md) with individual tints.
Check the physical scale, UVs and normals around corners and openings.
Avoid whole-façade photos, photographic window crops and generic room
backdrops. Retire older placeholders progressively when working on a site.
Keep light detail at distance. Check the [window and display examples](../region/STREETS.md#windows-and-displays-at-walking-distance)
and inspect adjacent frontages from both directions.

For a regional site with several footprints and a single public approach,
give each wing its own descriptive model name, evidence and review camera.
Set `partOf` on each secondary model to the **primary model’s full ID**.
Put search aliases and the arrival on that primary model. For example, both
[Classics wings](../../client/src/three/blocks/w132558144.ts) share
[the museum approach](../../client/src/three/blocks/w26987091.ts).
The catalogue checks direct ownership and keeps every camera available for
visual review and streaming.

## Preview one building

From the repository root, use installed Chrome to inspect a model on a flat plane in daylight.
Pass several IDs or camera angles together to share one browser. The first view loads the
shared city data and shaders. Later views reuse them. Run one batch at a time. The
preview reserves local port 5198 to prevent two batches overwriting each other's files.

```sh
npm run preview:building -- w5094872
npm run preview:building -- w5094872 w134519862 w148113986 --zoom 1,4
npm run preview:building -- w5094872 --pose 85.07,-126.33,124.29,0.2323,36.33,6.055 --size 960x640
```

The default camera fits the building. To match a photograph, give world X and Z in metres,
heading clockwise from north in degrees, pitch in radians (positive up), vertical field of
view in degrees and optionally absolute eye elevation in metres. The default eye height
is standing height above the building's foundation. Zoom is relative to that lens.

For a batch, use `--plan test-results/views.json` with a list like this.

```json
[
  { "id": "w5094872", "name": "guildhall", "pos": [85.07, -126.33], "heading": 124.29, "pitch": 0.2323, "vfov": 36.33, "eyeY": 6.055 },
  { "id": "w134519862", "zoom": 4, "viewSize": [960, 640] }
]
```

WebP images and a timing manifest go in ignored `test-results/building-previews/`.
Copy any baseline you want to keep before reusing its name. This uses the building exporter
and game materials. It omits neighbouring IDs, separate street overlays, actual terrain
and scene post-processing. Finish with a street view to check lighting, sightlines,
ground contact and joins.

## Find faults before you land

```sh
node --import tsx tools/region/faults.mts w166374878
```

The tool paints one regional building with its neighbours and its grounds, and
reports four kinds of fault with their size, position and source lines. It takes
about ten seconds and 500 MB for a building. Give several IDs to share the start.

| Report    | Meaning                                                           | Repair                                                                               |
| --------- | ----------------------------------------------------------------- | ------------------------------------------------------------------------------------ |
| `WALK`    | A walker goes through something drawn 0.35–1.6 m above the ground | Add a solid in the plan that supplies `regionalFurniture` or the pieces of the place |
| `BLOCKED` | Solid ground lies open to the eye, or the drawn walls have a gap  | Shape the solid like the drawn plan, draw what stops people, or close the gap        |
| `HOLE`    | From where people stand one looks into a roof or a wall           | Close the wall or the ceiling. The report names a point to look from                 |
| `FLICKER` | Two colours lie in one plane and overlap                          | Move one face 1 cm, or end the lower one where the upper begins                      |

A face from `Kit.tri` shows on both sides, so a wall wound the wrong way is no
hole. Ground that nobody can reach from a street is left out, and so are low
plants, single posts and steps. Look at a `HOLE` in a render before you repair it:
an open loggia under a roof without a ceiling is reported as well.

## Read the evidence

- [Map](../../client/src/geo/README.md) coordinates are metres east and south.
  Each record retains the original outline, courtyard holes and tags. The
  [geographic catalogue](../catalogue/README.md) supplies `district` and `blockId`
  by full footprint ID. Scenery beyond the study perimeter has no `blockId`.
  The building address comes from its tags. Individual shop addresses stay on
  their own frontages.
- `approaches` lists additional shop cameras from the walking directory. An exact
  name or alias and a camera target within 1.5 m of the wall are both required.
  A camera records an accessible view of a façade. It does not imply entry.
- [LiDAR](../heights/README.md) eaves and ridge estimates are in metres. An optional
  1 m roof grid stores unsigned byte offsets in decimetres above the eaves, in rows
  from west to east in the centre. The regional survey gives bounds and, for
  simple gables, a zero-based `eaveEdge` into the original footprint. The review
  page numbers these edges from one. A missing grid can still have a valid
  height estimate. The dated central flight only covers the central crop.
  Model overrides and OSM tags remain separate. Missing height
  means no LiDAR estimate or explicit mapped height, even if a floor count exists.
- Facade confidence records available evidence. `documented` means at least one
  site URL appears in a model comment or frontage record. It may cover just one
  elevation or trading name. `model only` indicates an independent block without
  a site URL. `unknown` can include buildings drawn in shared street modules.
  Review dates default to null. No search result establishes a visual match.

Keep both source credits and licence links with exported data. The map and
derived heights use the [ODbL](https://opendatacommons.org/licenses/odbl/1-0/).
See the linked map and LiDAR documentation for detailed credits.

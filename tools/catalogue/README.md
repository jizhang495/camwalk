# Districts, blocks and footprints

Use the catalogue to find a place, reserve its full footprint IDs and coordinate work with neighbours. These are contributor boundaries. They do not change where players can walk, which models load or who owns a property.

Run `npm run districts` and open `test-results/districts/index.html`. Select a district, block or building, or search by name or full ID. A link ending in `#w147318813` opens St Edmund’s College Chapel. **Draft reservation** prepares an issue for you to review. See [Contributing](../../docs/contributing.md#reserve-your-work).

Use [photographs and matched cameras](PHOTOS.md) to review earlier work. For example, `npm run photos -- B212` lists the views associated with the block around Walton Way.

| Command | Result |
| --- | --- |
| `npm run districts -- D02` | Blocks in Eddington & the Hill Colleges |
| `npm run districts -- B395-03` | Footprints at St Edmund’s College |
| `npm run districts -- --category college` | Blocks whose primary use is college |
| `npm run districts -- --find "Mill Road"` | Matching places, footprints and ways |
| `npm run districts -- --find r1735863.2` | One exact part of Roman Courts |
| `npm run districts -- --progress` | Citywide coverage and one row per district |
| `npm run districts -- --progress D02` | District totals and its blocks |
| `npm run districts -- --progress B395-03` | St Edmund’s College and its individual footprints |
| `npm run districts -- --progress --category college` | Compare college blocks |
| `npm run districts -- --progress w147318813` | Assessment and source coverage for one building |
| `npm run catalogue:check` | Check IDs, categories, area totals and game footprint assignments |

The map and tables work offline. Check the `Source` column in `buildings.tsv` before starting a model. Only `game` IDs can have a building module and site record. For a `survey` ID, coordinate the map import first. Keep generated outputs in ignored `test-results/`.

## Track progress

Run `npm run districts` to update the map, `blocks.tsv`, `buildings.tsv` and `progress.tsv`. The last file summarises the city, districts and blocks. Each game footprint counts once, even with several uses or camera angles. Survey-only footprints are listed separately. Percentages use the game count and stay blank where it is zero.

- **Dedicated module** comes from the model camera inventory checked against `blocks/<id>.ts`. Some landmarks and streets use shared renderers. **LiDAR** means a height estimate is available.
- **Site record** indicates an individual JSON file. **Sourced** counts records with a frontage source, photographic reference or linked view. **Matched** is the subset with a camera targeting this footprint. Context, reused supporting citations, excluded angles and walking or zoom controls alone do not qualify.
- **Assessed** counts footprints with an explicit exterior, interior or materials rating. Priority alone does not count. **Exterior verified** requires a contributor’s judgement. A model, a photograph and a verification date alone never imply a pass.

For example, filter `buildings.tsv` for `Source = game`, a college use and a blank `Exterior` to find unassessed college buildings. Record [only the attributes you checked](../buildings/README.md#assess-a-building). The map shows missing ratings as unassessed. There is no combined completion score.

## Edit the catalogue

- [districts.geojson](districts.geojson) defines 13 districts. D01 is the City Centre. D02–D13 run anticlockwise from Eddington to Girton. Districts have no holes. Keep shared edges identical, following roads or waterways where practical.
- [blocks/](blocks/) has one GeoJSON file per district. A block is one connected polygon. Blocks fill their district without overlap. An enclosed school or sports ground can occupy a hole in another block. Ponds can stay within a park. Farms and green spaces can have no buildings. Use GeoJSON longitude, latitude pairs in WGS84.
- [categories.json](categories.json) defines primary block colours and the allowed building uses. Classify by what happens there. A shop on college-owned land can still be retail.
- A block’s `properties.buildings` maps each **full** footprint ID to its uses. Multiple uses belong on a shared footprint. Leave uncertain uses as `[]`. A block’s primary use does not automatically apply to every building.

This excerpt from Station Square shows the hotel, café and cycle parking on one footprint.

```json
{
  "buildings": {
    "w317744426": ["leisure", "retail", "transport"]
  }
}
```

Record the source of a correction in `evidence` under the full footprint ID. For example, [the Cowley Road land plans](https://nsip-documents.planninginspectorate.gov.uk/published-documents/WW010003-001286-4.4%20Land%20Plans%20%E2%80%93%20change%20request.pdf#page=7) and [the accompanying statement, §5.3.11](https://nsip-documents.planninginspectorate.gov.uk/published-documents/WW010003-002575-3.1%20Statement%20of%20Reasons.pdf#page=49) show a home and an office sharing `w240884141`. If only the block use is known, leave the individual uses empty. At [The Barn](https://miltonparishcouncil.gov.uk/wp-content/uploads/2024/12/Planning-Nov-2020.pdf#page=2), a residential conversion is documented but the dwelling has yet to be matched to one of the five footprints.

Keep block IDs stable. When merging, preserve retired IDs in `aliases`. When moving an ID, move any corresponding `evidence` and `surveyNames` entries too. Use `review` for unresolved block questions. Keep [photograph links and credits](../buildings/README.md#edit-one-site) in the existing site record, e.g. [w317744426.json](../buildings/sites/w317744426.json). No image files or duplicate footprint polygons are needed.

The [game map](../../client/src/geo/README.md) retains its two source layers. A district can include features from both. Use full way IDs for roads that cross boundaries. Older [street sheets](../region/STREETS.md) still accept `--street` and `--batch`. The old grid is available with `npm run districts:grid` in `test-results/districts/grid.html`.

## Optional survey outlines and geometry checks

The initial catalogue uses the game map from `e3291317` and covers 30,693 footprints. The game supplies 19,430 of their outlines. A fresh checkout also lists the other 11,263 IDs and their recorded uses, but needs a local survey to draw their outlines. Existing scenery beyond the survey perimeter remains searchable with `--find`.

For a boundary edit, run `npm run districts` and check the polygon unions, intersections and complete outlines with Shapely 2. Without the survey this checks the available game outlines and reports the missing count.

```sh
python tools/catalogue/geometry.py test-results/districts/outlines.json
```

To check every outline, use a local copy of the Geofabrik Cambridgeshire extract dated 16 December 2026 with Python `osmium` (tested with 4.4.0). Run from the repository root. Later extracts may have changed IDs, outlines or multipart relations.

```sh
npm run districts
python tools/catalogue/import.py /path/to/cambridgeshire-261216.osm.pbf
npm run districts
python tools/catalogue/geometry.py test-results/districts/outlines.json --complete
```

The importer reads only the requested features into `test-results/districts/survey.json`. Remove that local file and rerun `npm run districts` to return to the standard map.

Adapted map data © [OpenStreetMap contributors](https://www.openstreetmap.org/copyright), [Open Database Licence 1.0](https://opendatacommons.org/licenses/odbl/1-0/). See [third-party notices](../../THIRD_PARTY_NOTICES.md).

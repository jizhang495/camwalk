# Working across Cambridge

Use this guide with the [geographic catalogue](../catalogue/README.md), [street grading guide](../streets/README.md#grading) and [building records](../buildings/README.md#edit-one-site). The catalogue includes scenery and survey records outside the playable perimeter. A mapped position does not establish a public right of access.

## Choose a place

From the repository root, use Node.js 22.15 or later and run

```sh
npm run districts
npm run districts -- D07
npm run districts -- B586
npm run districts -- --find "Gwydir Street"
```

Open `test-results/districts/index.html` or inspect `blocks.tsv` and `buildings.tsv` in the same directory. For example, D07 contains B586 (Gwydir Street and Ditchburn Place). Across the street is B606. The block colour shows the primary use. A single building can have several uses.

- **Reserve IDs.** [Check open work and agree the split](../../docs/contributing.md#reserve-your-work) using full footprint and way IDs, including suffixes such as `.2`. Inspect adjoining wings and rear elevations before claiming a site. Keep a complete way intact even across districts.
- **Check neighbours.** Inspect adjoining footways, sightlines, road markings, courtyards, party walls and destinations. Coordinate complementary changes with anyone working nearby.
- **Coordinate shared work.** For changes to runtime code, terrain, imports or the server, give the nearest IDs, coordinates, dated evidence and a minimal reproduction. Keep scenery visible and respect the playable boundary.

## Street examples

Use [Model one street](STREETS.md) to inspect a way, compare heights and choose a file. The blocks below identify nearby buildings along each route. Use the way ID for the road itself.

| Example | Nearby blocks | Way | What to check |
| --- | --- | --- | --- |
| Petersfield housing | D07 · B586, B606 | Gwydir Street `w1113762764` | Compare eaves across party walls, bays, short front gardens, gate openings and slab direction. Walk into Ditchburn Place. |
| Shopping streets | D01 · B483, B507 | Burleigh Street `w134757107` | Check distinct shops, upper floors, recessed entries, glazing, paving up to thresholds and the cross street. |
| Sidgwick institutions | D03 · B589-01, B630-02 | Sidgwick Avenue `w1590428804` | Follow the Classics example for campus entrances. Check the Raised Faculty wings `w164110937`, `w164110938`, `w26378136` together. Inspect the street edge, planted verge and opposite houses. |
| Mill Road | D07 · B567 and D06 · B603 | `w1530338643` | Preserve the modelled shop row. Survey returns, thresholds and the Emery Street join. Coordinate work near Ditchburn Place. |
| Romsey | D06 · B673 | Romsey Terrace `w4196794` | Party walls, garden gates and alley mouths from Argyle Street. |
| Station | D06 · B690-U3 | Station Square `w1212222956` | Map the pedestrian approaches, cycle conflicts and wayfinding by the existing hotel. |
| West Cambridge | D03 · B420 | The Green `w1302270339` | Inspect the Maxwell Centre edge and paths around the cycle park. |
| North Cambridge | D12 · B322, B376 | Victoria Road `w1032622144` | Survey corner returns, crossings and surface changes towards Chesterton Road. |
| South Cambridge | D06 · B703, B679 | Hills Road `w1002837771` | Check the Station Road corner and opposite frontage, tree spacing and normal walking clearances. |
| Northwest | D13 · B171 and D02 · B212 | Huntingdon Road `w1032682137` | Compare setbacks, roof pitches, hedges and footways from both directions. |

Other contributors can start on the following in parallel.

- **Site authors** can verify addresses, street side, dates and distinctive silhouettes, then build complete front, side, rear and courtyard elevations in `client/src/three/blocks/<id>.ts` and record sources and estimates in `tools/buildings/sites/<id>.json`. Use separate assets under the ID. Keep uncertain signs unlabelled. Use [modelled or procedural windows, glazing bars, doors, displays and signs](STREETS.md#windows-and-displays-at-walking-distance). Reuse [shared finishes and tints](../buildings/MATERIALS.md) for masonry, glazing, metalwork, timber and paving. Avoid new whole-façade photos, pixelated photographic crops or fake room backdrops. Retire existing placeholders as their streets come up. Keep source photographs local and document rights for any shipped artwork.
- **Street authors** can survey surface changes, slab direction, kerbs, service entrances, dropped crossings and the approach to each door. Tie notes to the way ID, segment endpoints and side when looking along the stored coordinates. Check both directions. Ground height, physics and the visible top should follow the same cross-section. Distinguish flush joins and steps. Leave unmapped details as estimates.
- **Street life authors** can trace plausible public walking and cycle paths in both directions, stops and crossing waits. Check the route against parked cycles, posts, bridges, steps and doors. Record failures by position and direction. Keep active work tied to the visible neighbourhood and preserve quiet streets. Use one `life/streets/<way>.ts` file per way. Coordinate changes to shared actors with their owner.
- **Reviewers** can collect dated, redistributable references at eye level and record the direction, viewpoint and missing evidence. Reviewers select the independent sample after the candidate is fixed. Keep development cameras and independent grading separate.

## Integration sequence

| Owner | Deliverable | Acceptance |
| --- | --- | --- |
| Survey maintainer | Rebuild regional eaves and ridges offline against the terrain grid. Document confidence and explicit exclusions. | Pinned source files and transform, credible shapes at all three pilots, no height requests during play. Keep tagged heights, custom roofs and known exceptions. |
| Architecture maintainer | Reusable details, a measured massing option and tests for both windings and party walls. | No holes, broken shop windows or missing return walls. Measure cost per frontage in a dense row. |
| Ground maintainer | Shared kerb, paving and crossing profiles. | No new z-fighting, floating footways or route regressions. Verify both sides and the next junction. |
| Street life maintainer | Bounded local pedestrian and cycle activity. | Continuous movement, no forbidden shortcuts or population growth on return. Report resident and active counts. |
| Integration maintainer | Camera catalogue, shared files, checks and scale measurements. | One camera regeneration after each merge, retained search aliases, reproducible tests, cost by district. |
| Independent reviewer | A fresh regional sample and evidence-backed grades. | All unverified frames remain in the denominator. Report the centre separately. |

Use `npm run blocks -- --write <id>` with a full footprint ID after changing a model. To resolve conflicts, rerun `npm run blocks -- --write` on the rebased sources. Never hand-merge generated camera or height rows.

## Acceptance for one street

Show **Before · After · Site photograph** together for a representative outdoor view. Use the real place to judge likeness and the previous build to show what changed. Credit the photographer, date and source. Link to the original when reuse is unsuitable. Keep review images out of game downloads and player previews.

Check [colour and contrast in the same light](../verification/README.md#checking-a-material-against-a-photograph) on near and distant surfaces. Compare the brick or paving pattern separately from the tint. Record any exposure differences or uncertain matches.

Match position, bearing and visible landmarks as closely as possible. Capture the same view in daylight at 1× and 4× on both builds. Use comparable crops or linked zoom. Note differences in angle, date or lighting and distinguish measured dimensions from estimates. Fix the most conspicuous mismatch first, then walk the same approach to check for shimmer, gaps, material seams and sudden changes in detail. Include the relevant changes in transfer, GPU memory and frame times with the comparison.

1. Record the base and candidate revisions, block and way IDs, affected footprints and evidence dates. Compare before and after at the same daytime poses at both ends, opposite side, one oblique angle and the nearest join. Add a roof view for altered massing. Use `node tools/atlas/render.mjs --blocks <id>` for registered blocks. Record uncertain estimates and missing views. Include any dated changes since the survey.
2. Walk both directions in `npm run dev`. Turn round and zoom to 4×. Check both sides past the end of the way, including the next block. Inspect the rear if visible, upper floors, connecting passage, thresholds, kerbs, paving and visible figures. Travel away and back to exercise unloading. Compare a busy view, a quiet view and a narrow screen.
3. Run the smallest relevant check, following [AGENTS.md](../../AGENTS.md). Use the scale checks below when changes could affect rendering cost. Keep captures, downloads, inventories and timing logs in ignored `test-results/`.
4. Prioritise safe arrival and everyday walking. Minor direct-route gaps can follow later where there is a convenient nearby entrance, Blink or a safe teleport. Dedicated player previews are optional. Focus them on popular places and landmarks. See [destination checks](../verification/README.md#destination-checks).
5. Ask contributors working nearby to check the join. List unresolved issues and shared requests.

## Cost as detail grows

Run on the same machine, browser, adapter and production settings on a clean base and candidate. Keep the reports with their actual revisions. Run performance tests serially. These are review triggers for a small district change, based on the pilot measurements below. They are estimates. A single slow frame merits a note when it is visible. Prioritise repeated stalls, climbing memory, missed input, route failures or a broken visit.

- **Geometry changes.** Record geometry at the nearest busy approach on both builds. Review a local increase above 5% in resident triangles or meshes. Check the absolute counts and a distant control site so new detail does not leak across the city. Geometry reports count the active rendering tiles before culling. Inspect texture resolution and a close view as well.
- **Shared changes and the first three streets.** Record uncompressed and compressed JavaScript, transferred images, cold and warm control time, repeat arrivals, draw gaps, live geometry and texture counts on return. The appearance of an unrelated district download at spawn, failure to reclaim resources or a missing building on return needs investigation. Review additional startup transfer over 100 kB compressed, control delays over 0.5 s, or an increase over 10% in warmed p95 gaps, retained heap or backing storage or repeat arrival. Record absolute as well as relative changes.
- **As coverage expands.** Retain the initial pilot report as a cumulative reference. Compare at significant expansions and after changes to the compiler, terrain, lighting, materials, people or streaming. Use three alternating pairs when a comparison moves materially. Extend to five if results disagree. Keep isolated outliers in the report. Distinguish CPU memory, WebGL estimates and network bytes. Confirm on a physical phone before making handset claims.

Reproduce the pilots with Chrome installed. Keep the same way IDs and coordinates on both builds. Append `--compare "test-results/geometry/<timestamp>.json"` to the geometry command on the candidate. Replace `pilot-base` with a new name for each timing report.

```sh
npm run verify:streets -- --way w1113762764 --way w134757107 --way w1590428804
npm run verify:geometry -- --at=1463.2,355.8 --at=1031,-236.6 --at=-520,399.8
npm run build
node --import tsx tools/verification/region-performance.mjs pilot-base client/dist --pilots --settle
```

Regional layer only at `a5fea27`, before frustum culling, on the three added approaches

| Way | X, Z (m) | Tiles | Meshes | Instances | Triangles |
| --- | --- | ---: | ---: | ---: | ---: |
| Gwydir Street | 1463.2, 355.8 | 44 | 1,021 | 139,888 | 1,992,043 |
| Burleigh Street | 1031, −236.6 | 45 | 802 | 119,831 | 1,604,865 |
| Sidgwick Avenue | −520, 399.8 | 43 | 452 | 44,779 | 627,405 |

For independent review, run `npm run verify:streets -- --region` once the candidate is fixed. Follow the [review procedure](../verification/README.md#review-by-hand). Keep the frozen 100 positions, including missing references. Separate grades for paving and the whole street. Development views and telemetry cannot establish a visual match.

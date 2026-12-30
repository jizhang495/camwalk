# Buildings and streets across Cambridge

Follow [AGENTS.md](../../AGENTS.md). Choose a place or category and use the [geographic catalogue](../../tools/catalogue/README.md) to find the district, block and full feature IDs. Focus on distinctive buildings, public spaces and the streets players visit.

## Extent

The [regional data layer](../../client/src/geo/region.ts) adds **19,866 buildings and 10,048 road/path features** to the [central extract](core.md). The source survey retains [six demolished Howe Farm buildings](../../client/src/geo/howeFarm.ts) among its 19,872 outlines. These are technical data sources. The catalogue also includes places outside the [playable boundary](../../tools/region/README.md).

## Parallel street work

Run `npm run districts` and open `test-results/districts/index.html`. See [Working across Cambridge](../../tools/region/CONTRIBUTING.md) for examples and [Model one street](../../tools/region/STREETS.md) for frontage sheets and roof profiles. Agree on full IDs before editing. Keep each way intact and check adjoining surfaces even across districts.

## Work independently

- Keep models and evidence files local to their footprint IDs. For shared changes, check the relevant [default buildings](../../client/src/three/regionalBuilding.ts), [details](../../client/src/three/blocks/regionalDetails.ts), [roads and landscape](../../client/src/three/Region.ts), [landmarks](../../client/src/three/regionalSites.ts) or [destination approaches](../../client/src/geo/regionalApproaches.ts).
- Use `npm run blocks -- --write <id>` to refresh viewpoints. Preserve destination names and aliases.
- Compare real views at eye level and check continuous walks between improved areas. Include unresolved evidence in the handoff and flag any [shared changes](core.md).

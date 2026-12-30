# Shared systems and central map data

Follow the [roadmap](../../ROADMAP.md) and [AGENTS.md](../../AGENTS.md). Use the [geographic catalogue](../../tools/catalogue/README.md) to find work across Cambridge. Contributors reserve full feature IDs in any district.

## Extent

The [central extract](../../client/src/geo/README.md) spans **52.201–52.208° N, 0.111–0.123° E**. In map metres this is X −444.38 to 376.01 and Z −445.08 to 333.81. It covers King’s Parade, Market Square and parts of the adjoining college grounds.

The [city layer](../../client/src/geo/index.ts) contains **606 buildings and 1,034 road/path features**, plus plazas, bridges, water, gardens, walls, fixtures and landmarks. The City Centre district (D01) draws on both map extracts. Some buildings in the central extract belong to West Cambridge (D03).

## Work independently

- For a building or street, follow the [citywide guide](region.md). Keep a complete way together across district boundaries.
- Coordinate changes to rendering, routing, physics, multiplayer, tools and imports with other contributors. Check both extracts when a feature moves between them.
- Check affected joins, adjacent surfaces and walking routes. Refresh viewpoints with `npm run blocks -- --write <id>` using the full footprint ID.

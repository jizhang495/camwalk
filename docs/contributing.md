# Contributing to CamWalk

Help make Cambridge recognisable from the pavement. Pick a place you know, a component you can improve or a problem from the [roadmap](../ROADMAP.md). Colleges, landmarks, popular destinations and the streets connecting them are good places to start.

**Local knowledge helps, even without code.** [Open an issue](https://github.com/jizhang495/camwalk/issues/new) with the location, viewing direction and what looks wrong. A dated photograph or source link helps. For a gameplay bug, include steps to reproduce it, your device and browser.

## Choose a contribution

### 1. World building

| Contribution | Examples |
| --- | --- |
| **[Buildings (Exterior/Interior)](../tools/buildings/README.md#edit-one-site)** | Colleges, university departments, landmarks, shops, museums, libraries |
| **[Roads and paving](../tools/region/STREETS.md#pavements-and-street-life)** | Carriageways, pavements, kerbs, crossings, markings, drainage |
| **[Landscape and terrain](../tools/terrain/README.md)** | Elevation, riverbanks, parks, gardens, bridges, waterways |
| **[Vegetation](../client/src/three/vegetation/README.md)** | Trees, hedges, flowers, seasonal variation |
| **Street furniture** | Benches, bollards, lamps, bicycle racks, postboxes, signage |

### 2. Shared visual assets

| Contribution | Examples |
| --- | --- |
| **[Material library](../tools/buildings/MATERIALS.md)** | Procedural textures, masonry, roofing, glass, wear, surface relief |
| **Architectural components** | Sash windows, doors, arches, chimneys, shopfronts |
| **Vehicles** | Cars, buses, bicycles, punts, boats |
| **Characters** | NPC models, avatars, clothing, hairstyles, animations |
| **Objects and props** | Shop merchandise, furniture, food, books, everyday objects |
| **Lighting and atmosphere** | Sunlight, shadows, reflections, sky, weather, visual effects |

### 3. Living world

| Contribution | Examples |
| --- | --- |
| **[Street life](../docs/tasks/street-life.md)** | Pedestrians, cyclists, buskers, crowds, local activities |
| **Traffic and transport** | Vehicle movement, traffic signals, public transport |
| **Soundscape** | Environmental audio, spatial sound, footsteps, location-specific ambience |
| **World simulation** | Daily routines, opening hours, events, environmental interactions |

### 4. Player experience

| Contribution | Examples |
| --- | --- |
| **Gameplay mechanics** | Walking, cycling, punting, teleportation, object interaction |
| **Multiplayer and social** | Proximity voice, friends, groups, shared activities |
| **AI and Pip** | Local knowledge, visual understanding, guided exploration |
| **Map and discovery** | Search, destinations, navigation, recommendations |
| **UI and accessibility** | HUD, menus, mobile controls, controller support, accessibility |

### 5. Engineering and infrastructure

| Contribution | Examples |
| --- | --- |
| **[Rendering and performance](../tools/horizon/README.md)** | Streaming, HLOD, batching, GPU memory, compression |
| **Physics and collision** | Walking surfaces, stairs, vehicles, physical interactions |
| **[Geographic data](../client/src/geo/README.md)** | OpenStreetMap, LiDAR, building footprints, measured elevations |
| **Backend and networking** | Server, persistence, accounts, synchronisation |
| **Developer tooling** | Authoring tools, asset pipelines, automated verification |
| **Testing and documentation** | Bug reports, photographic verification, regression tests, guides |

## Find a place

Start a branch from the latest `main`. Use Node.js 22.15 or later. Run `npm ci` from the repository root if dependencies are missing or outdated. Start the game with `npm run dev` and open [localhost:5173](http://localhost:5173).

To find the buildings at St Edmund’s College, run

```sh
npm run areas -- "St Edmund's College"
npm run districts -- --find "St Edmund's College"
```

The chapel is `w147318813` in batch `w5n8`. The Norfolk Building (`w60375445`) and Luzio Building (`w60375463`) have separate IDs. To explore nearby footprints, run `npm run districts` and open `test-results/districts/index.html`.

## Reserve your work

Search [issues](https://github.com/jizhang495/camwalk/issues) and [pull requests](https://github.com/jizhang495/camwalk/pulls) for the place, ID or component. If work overlaps, agree on a split in the existing thread. Otherwise, open an issue or draft PR. The district map’s **Draft a reservation** button can prefill an issue.

> **St Edmund’s College Chapel · w147318813 · w5n8**
>
> I’ll model the chapel exterior and check the adjoining paths. The other college buildings remain available.

Keep each building and its elevations together. Preserve full way IDs, including suffixes such as `.2`. Coordinate shared interfaces before changing them so other contributors can work independently.

For quick iterations, [preview one building](../tools/buildings/README.md#preview-one-building) before checking it in the street.

## Open a pull request

Follow [AGENTS.md](../AGENTS.md) for development conventions, visual verification and testing.

Link the issue, list affected IDs or components and briefly summarise changes, checks and remaining gaps. For buildings and streets, prefer one **Before · After · Real photograph** comparison. Credit the photographer, date and source. Link to the original if you cannot share it. Keep working files in ignored `test-results/`.

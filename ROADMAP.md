# CamWalk roadmap

Our goal is to recreate Cambridge as a recognisable, convincing and inhabited virtual city that anyone can explore together in a browser.

CamWalk covers nearly 40 km² of Cambridge. All 13 districts and 30,693 building footprints in the [catalogue](tools/catalogue/README.md) are on the playable map. The catalogue tracks architectural detail, interiors and photographic verification separately for each footprint.

See [Contributing](docs/contributing.md) for ways to participate and [AGENTS.md](AGENTS.md) for development conventions.

## P0 · Playability and reliability

Maintain a smooth, accessible experience as Cambridge becomes more detailed.

- Keep startup, walking, turning, zooming and teleportation responsive on desktop and mobile.
- Improve streaming, level of detail, resource management and compression.
- Maintain reliable collision, navigation, multiplayer and voice communication.
- Address reproducible performance problems and significant regressions.

Monitor performance as the world grows. Avoid premature optimisation and disproportionate effort on isolated imperfections.

## P1 · Visual fidelity

Make Cambridge convincing at walking distance, close inspection and across distant views.

### Shared visual foundations

- Expand the Cambridge material library with realistic colours, textures, surface relief, roughness and subtle weathering.
- Develop reusable architectural components, including windows, doors, arches, chimneys, shopfronts and roof details.
- Improve lighting, shadows, reflections, vegetation and contact between objects and the ground.
- Preserve architectural detail through efficient geometry, procedural generation and appropriate levels of detail.

### Buildings and places

- Reconstruct distinctive buildings from measured geometry and dated photographic evidence.
- Prioritise colleges, university departments, landmarks, museums, shopping streets and popular destinations.
- Improve architectural proportions, façades, rooflines, entrances, courtyards and surrounding spaces.
- Extend successful reusable treatments across similar buildings citywide.

### Streets and landscape

- Improve roads, pavements, kerbs, crossings, markings and transitions between surfaces.
- Reconstruct terrain, riverbanks, bridges, waterways and public spaces.
- Improve trees, planting, street furniture and other details that establish local character.

### Visual verification

Compare the game against photographs of the actual places from matching viewpoints. Assess geometry, materials, colour and overall street character. Use independent photographic samples to track progress across the city.

## P2 · A living Cambridge

Make Cambridge feel naturally inhabited and responsive to its surroundings.

- Improve character models, clothing, animation and movement.
- Expand pedestrian, cyclist and vehicle activity across Cambridge.
- Introduce believable local activities, interactions and daily routines.
- Improve vehicles, bicycles, punts and other reusable objects.
- Develop location-specific soundscapes and spatial audio.
- Improve time-of-day, weather and seasonal variation.

## P3 · Interiors and exploration

Give players more places to enter, explore and interact with.

- Develop accessible interiors for colleges, museums, shops, libraries and other destinations.
- Create reusable furniture, merchandise and interior architectural components.
- Improve transitions between indoor and outdoor spaces.
- Expand meaningful interactions with objects, buildings and local activities.

## P4 · Player experience

Make exploring Cambridge enjoyable, intuitive and social.

- Refine walking, cycling, punting and other ways of getting around.
- Improve multiplayer, proximity voice and shared activities.
- Expand Pip's understanding of Cambridge and the player's surroundings.
- Improve maps, search, discovery, controls and accessibility.

## P5 · Authoring and scalability

Make it easy for many contributors to develop Cambridge independently.

- Improve building, street and asset authoring tools.
- Organise places by category, geographic location and development status.
- Improve geographic data, LiDAR reconstruction and procedural generation.
- Simplify shared interfaces and reduce unnecessary dependencies.
- Support lightweight local verification and automated integration checks.

## Current priorities

1. Improve shared materials, surface realism and architectural components.
2. Reconstruct high-impact buildings and popular destinations.
3. Improve streets, paving, vegetation and environmental detail.
4. Expand reusable assets, street life and accessible interiors.
5. Streamline authoring and parallel development.

These workstreams can progress concurrently. Prioritise improvements that benefit many places or substantially improve the player experience.

Track individual tasks, bugs and proposed improvements in [GitHub Issues](https://github.com/jizhang495/camwalk/issues).

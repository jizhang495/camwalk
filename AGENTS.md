# Working on CamWalk

Read the [roadmap](ROADMAP.md) and [contributing guide](docs/contributing.md).

Our goal is a recognisable, convincing and inhabited Cambridge. Apply consistent quality standards across the city.

## Development principles

- Keep code simple, readable and modular. Reuse existing components.
- Avoid premature optimisation, speculative abstractions, excessive defensive checks and unnecessary dependencies.
- Preserve visual fidelity and smooth gameplay on desktop and mobile.

## Parallel development

- Start from the latest main on a separate branch. Check `git status -sb` before editing. Use worktrees for concurrent development.
- Delegate independent tasks to subagents when useful. Give each clear ownership and coordinate shared changes.
- Choose work by place, category or block. Prioritise improvements with the greatest impact on the player experience. Reserve full feature IDs and keep related features together.
- Keep local models, assets and tests self-contained. Maintain stable shared interfaces. Never interfere with another contributor's work.

## Building Cambridge

Use Node.js 22. Run `npm ci` only when dependencies are missing or outdated. Run `npm run dev` for local development.

- Explore [districts, blocks and footprints](tools/catalogue/README.md) with `npm run districts`. Find buildings and ways with `npm run districts -- --find "<name or ID>"`.
- Use `client/src/three/blocks/<id>.ts` for bespoke buildings and `tools/buildings/sites/<id>.json` for evidence.
- Prefer geometry-based architecture and [shared materials](tools/buildings/MATERIALS.md) with realistic scale, individual tints, relief and subtle wear.
- Compare against dated photographs at walking distance and zoom. Check neighbouring surfaces and approaches. Document estimates and respect asset licences.
- Edit source data or generation scripts instead of generated files.

## Testing and performance

- Use the smallest check that gives confidence in the change. Prefer fast, isolated unit tests for individual places and components.
- Test meaningful behaviour. Avoid brittle assertions about artistic choices or implementation details.
- Leave full tests, catalogue validation and production builds to GitHub Actions by default.
- Measure before optimising. Prioritise reproducible gameplay problems.
- Run heavy checks serially. Respect available RAM and disk space. Remove unnecessary build artefacts and keep evidence in ignored `test-results/`.

## Handoff

- Keep updates brief and factual. Summarise changes, relevant IDs, checks and remaining gaps in chat or the PR description.
- For building and street improvements, prefer a side-by-side comparison of the before and after views with a real photograph. Choose the photo first. Match its camera position, height, angle and framing as closely as possible, then use identical camera settings for both game captures.
- For performance-related changes, report relevant before-and-after measurements, such as frame times, loading times, memory usage and download size. Note any regressions or verification gaps.
- Avoid benchmarking routine visual changes unless there is a reason to expect a significant impact.
- Do not create additional presentation materials unless requested.
- Do not merge without user authorisation.

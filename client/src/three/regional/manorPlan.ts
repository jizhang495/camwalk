import type { Vec2 } from '../../geo'
import { solidLine, type Solid } from './solidSpans'

// Low garden wall and side gate between Manor Place and Cromwell Court, in
// front of 89 King Street. The path to the court stays open beside the gable.
// https://www.geograph.org.uk/photo/3957391 (19 February 2014)
export const manorWall: [Vec2, Vec2] = [
  [509.75, -376.5],
  [514.25, -375.85],
]
export const manorGate: [Vec2, Vec2] = [
  [514.25, -375.85],
  [515.95, -375.62],
]
export const wallHigh = 1.75
export const manorSolids: Solid[] = [
  ...solidLine('manor-wall', manorWall, 0.26, wallHigh),
  ...solidLine('manor-gate', manorGate, 0.1, wallHigh),
]

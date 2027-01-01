import { ruler, solids } from '../../laidStreet'
import type { PlacePlan } from '../../places'

// X follows each wall, with positive offsets on the grass.
export const rFront = ruler([
  [-1219.3, 567.4],
  [-1185.5, 572.3],
])
export const sFront = ruler([
  [-1226.2, 598.8],
  [-1221.9, 568.8],
])
export const tNorth = ruler([
  [-1204.9, 602],
  [-1226.2, 598.8],
])
export const tSouth = ruler([
  [-1227.7, 611],
  [-1206.9, 614.2],
])
export const vFront = ruler([
  [-1229.8, 626.9],
  [-1227.7, 611],
])

// The college's current accommodation photograph shows four narrow
// evergreens close against the brick and three dark-leaved saplings out
// on the lawn. Positions and heights estimated from the paving junction.
// https://www.wolfson.cam.ac.uk/accommodation
type Plant = [point: [number, number], height: number, width: number]
export const spires: Plant[] = [
  [tNorth.at(9.47, 0.474), 4.33, 0.854],
  [tNorth.at(16.04, 0.479), 3.484, 0.738],
  [sFront.at(12.065, 0.837), 5.41, 1.284],
  [sFront.at(17.99, 0.816), 4.686, 1.011],
]
export const purple: Plant[] = [
  [[-1207.14, 591.37], 5.39, 1.714],
  [[-1213.82, 583.64], 4.93, 1.568],
  [[-1206.43, 577.39], 2.237, 1.101],
]

export default {
  bounds: [-1231, 564, -1184, 628],
  solids: [
    ...solids.posts(
      'spire',
      spires.map(([p]) => p),
      0.452,
      2.11
    ),
    ...solids.posts(
      'sapling',
      purple.map(([p]) => p),
      0.139,
      2.112
    ),
  ],
} satisfies PlacePlan

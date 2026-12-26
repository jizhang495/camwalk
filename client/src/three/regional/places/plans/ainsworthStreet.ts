import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'

// The empty plots of Ainsworth Street, 74 to 78 beside Ainsworth Place and 81 to 85
// beside the way to Kerridge Close. ../ainsworthStreet.ts plants them.

/** Tall shrubs along the pavement and round the corner, and the soil before them. */
export const thicket: Vec2[] = [
  [1683.2, 225.9],
  [1683.8, 221.9],
  [1689.6, 222.6],
]
export const border: Vec2[] = [
  [1679.8, 226.3],
  [1680.35, 221.5],
  [1681.2, 221.1],
  [1690.2, 222.1],
  [1690, 223.4],
  [1684.6, 222.8],
  [1684.2, 226.7],
]
/** Way in beside the bare end of 80, and the boarded gate across it. */
export const entry: Vec2[] = [
  [1679.8, 226.3],
  [1684.3, 226.7],
  [1684.2, 231.7],
  [1680.9, 231.35],
  [1679.25, 231.2],
]
export const gate: Vec2[] = [
  [1684.3, 226.8],
  [1684.15, 231.65],
]

/** Bed against the end wall of 79, with a garden wall behind it. */
export const bed: Vec2[] = [
  [1667.3, 226],
  [1671.6, 226.4],
  [1670.6, 232.3],
  [1666.75, 231.9],
]
export const wallNorth: Vec2[] = [
  [1667.4, 226],
  [1666.95, 230.5],
]
/** Strip and wall on the other side of the way, as far as the end wall of 93. */
export const strip: Vec2[] = [
  [1666.7, 236.3],
  [1669.95, 236.6],
  [1669.5, 240.6],
  [1666.3, 240.2],
]
export const wallSouth: Vec2[] = [
  [1666.65, 237.3],
  [1666.3, 240.2],
]

export default {
  bounds: [1665, 165, 1691, 250],
  trees: [
    [1684.9, 224.9, 4.4, 2.8],
    [1669.9, 228.8, 4.8, 3],
  ],
  walls: [
    ['thicket', thicket, 1.5, 1.5],
    ['gate', gate, 0.1, 1.9],
    ['wall-north', wallNorth, 0.24, 2],
    ['wall-south', wallSouth, 0.24, 2],
  ],
  // The larger shrubs in front of the two walls.
  solids: [
    ['laurel', [[1668.65, 226.4], [1671, 226.65], [1670.9, 227.7], [1668.6, 227.5]], 1.1], // prettier-ignore
    ['shrubs-south', [[1667.2, 238.1], [1669.2, 238], [1669, 239.9], [1667.1, 239.1]], 0.85], // prettier-ignore
  ],
} satisfies PlacePlan

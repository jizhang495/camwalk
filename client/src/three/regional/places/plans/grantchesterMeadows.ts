import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'

/** Cattle grid on the cycleway and half-round pedestrian pen to its east.
 * The southern pen has its own mapped through path. Rest the leaf alongside
 * the handrail there. The two sets of rails differ in width. */
export function cattleGrid(origin: Vec2, yaw: number, half: number, leaf: 'open' | 'closed') {
  const at = frameAt(origin, yaw)
  const rails = [-half, half].map((x) => [at(x, -0.84), at(x, 0.84)])
  const side = (u: number, v: number) => at(half + u, v)
  const pen = [
    side(1.49, 0.81),
    side(1.97, 0.81),
    side(2.37, 0.68),
    side(2.6, 0.37),
    side(2.67, 0),
    side(2.6, -0.37),
    side(2.37, -0.68),
    side(1.97, -0.81),
    side(1.49, -0.81),
  ]
  const swing = [side(0.12, -0.56), leaf === 'open' ? side(0.12, 0.82) : pen[8]]
  const walls: PlacePlan['walls'] = [
    ['west-rail', rails[0], 0.1, 1.22],
    ['east-rail', rails[1], 0.1, 1.22],
    ['pen', pen, 0.055, 1.22],
    ['leaf', swing, 0.06, 1.22],
  ]
  return { origin, at, half, rails, pen, swing, walls }
}

// The bend on Grantchester FP 1. Estimate the unmapped gate line from
// Geograph 7753757 (11 February 2024) and the 2022 EA canopy opening.
export const grid = cattleGrid([-1208.15, 2041.8], -0.779, 0.83, 'closed')
const { at } = grid
export const field = [at(-5.05, 0.24), at(-grid.half, 0.24)]
export const wire = [grid.pen[4], at(4.15, 0.48), at(8.6, 1.3), at(16, 1.5)]
export const west: Vec2[] = [[-1229, 2065], [-1224, 2056], [-1217.4, 2046.6], at(-6.2, 2.2), field[0]]
export const thorn = [at(-5.4, -3.1), at(-3.4, -5), at(-3, -10), at(-3.9, -17)]
export const east = [at(4.3, -0.6), at(9.7, 0), at(14, 0.3), at(23, 1.4), at(30, 2)]

export default {
  bounds: [-1233, 2024, -1183, 2068],
  ways: ['w4159699', 'w497478664'],
  // The short stems at the gate and the two crowns to its east are
  // distinct from the taller peaks at the back of the field.
  trees: [
    [-1210.4, 2038, 8.8, 5.8],
    [-1214.8, 2040.1, 6.1, 5.7],
    [-1201.1, 2048.8, 10.3, 8],
    [-1203.3, 2052.5, 12.8, 9.6],
  ],
  walls: [
    ...grid.walls,
    ['field', field, 0.1, 1.18],
    ['wire', wire, 0.1, 1.09],
    ['west', west, 0.11, 1.1],
    ['thorn', thorn, 2, 2.9],
    ['east', east, 1.55, 1.45],
  ],
} satisfies PlacePlan

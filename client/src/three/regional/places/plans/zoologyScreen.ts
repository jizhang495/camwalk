import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'

// Downing Street, N Chadwick, 28 July 2023, Geograph 7857163.
// The closed screen connects p31 and p29 of w131662340. Include the
// sealed lightwell behind it to keep landings out of the gap at p30.
export const west: Vec2 = [257.44, 106]
export const east: Vec2 = [267.27, 102.91]

export default {
  bounds: [254, 100, 268, 107],
  solids: [['lightwell', [[257.48, 106.13], [267.31, 103.04], east, [254.91, 100.51]], 2.05]],
} satisfies PlacePlan

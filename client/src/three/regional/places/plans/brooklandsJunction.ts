import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'

// Meadow edge, about 1.3 m left of the bends in w87281292. Stop before
// the turn into w655259254 and the signal crossing w1353366205.
export const rail: Vec2[] = [
  [461.51, 1363.98],
  [463.21, 1366.06],
  [469.76, 1370.97],
  [486.49, 1378.25],
  [491.75, 1379.33],
]

export default {
  bounds: [461, 1363, 492, 1382],
  walls: [['rail', rail, 0.094, 0.89]],
} satisfies PlacePlan

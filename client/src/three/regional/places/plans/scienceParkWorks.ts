import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'

// D09 B005. At X010 leave the Cambridge Science Park footway clear.
// The sign in the photograph predates a programme of replacements.
// X011 faces the service road near the end of the second building.
export const x010: Vec2[] = [
  [1778.839, -3126.931],
  [1779.305, -3127.958],
]
export const x011: Vec2[] = [
  [1751.42, -3136.081],
  [1751.622, -3137.266],
]
export default {
  bounds: [1751, -3139, 1784, -3123],
  // Estimated from the canopy over X011. Service road and mapped walk
  // each pass more than a metre outside the trunk.
  trees: [[1753.826, -3141.614, 6.392, 9.19]],
  walls: [
    ['unit-28', x010, 0.124, 1.727],
    ['unit-34', x011, 0.124, 1.727],
  ],
} satisfies PlacePlan

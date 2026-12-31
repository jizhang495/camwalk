import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'

// Audley Cottage and the former barn share a short stretch of pavement.
// The clipped boundary follows its continuation round the bend.
export const hedge: Vec2[] = [
  [-1616.7, 2412.5],
  [-1613.6, 2405.1],
  [-1611.65, 2392.5],
  [-1609.34, 2376.1],
]

export default {
  bounds: [-1619, 2374, -1607, 2415],
  homes: ['w201115570', 'w179316457'],
  walls: [['hedge', hedge, 0.98, 1.94]],
  // EA first return at [-1609.6, 2401.4] is over the pavement.
  // Estimate the leaning tree's stem inside the hedge, Geograph 8320036.
  trees: [[-1613.77, 2402.3, 9.18, 8.9]],
} satisfies PlacePlan

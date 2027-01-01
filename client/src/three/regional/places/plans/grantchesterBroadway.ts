import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { plot } from '../../yardPlan'

// Audley Cottage and the former barn share a short stretch of pavement.
// The clipped boundary follows its continuation round the bend.
export const hedge: Vec2[] = [
  [-1616.7, 2412.5],
  [-1613.6, 2405.1],
  [-1611.65, 2392.5],
  [-1609.34, 2376.1],
]

// A low exposed plinth and a louvred cabinet stand against the hedge.
// Survey the north end from both sides, keeping the western tar path clear.
// John Sutton, Geograph 6130962, 7029531 and 8320036.
export const plinth: Vec2[] = [
  [-1616.16, 2412.7],
  [-1613.051, 2405.235],
  [-1611.094, 2392.587],
  [-1608.671, 2375.427],
]
export const boxAt: Vec2 = [-1609.091, 2380.197]
export const boxYaw = Math.atan2(100.2, 14.9)

export default {
  bounds: [-1619, 2374, -1607, 2415],
  homes: ['w201115570', 'w179316457'],
  walls: [
    ['hedge', hedge, 0.98, 1.94],
    ['plinth', plinth, 0.202, 0.43],
  ],
  solids: [['cabinet', plot(boxAt, boxYaw, 0.772, 0.253), 0.91]],
  // EA first return at [-1609.6, 2401.4] is over the pavement.
  // Estimate the leaning tree's stem inside the hedge, Geograph 8320036.
  trees: [[-1613.77, 2402.3, 9.18, 8.9]],
} satisfies PlacePlan

import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { offset } from '../../yardPlan'

// First wall of w176773878 after the 0.924 m setback. The gate
// spans the side of the guesthouse only, short of 37's approach.
export const front: Vec2[] = [
  [622.261, -1432.613],
  [627.279, -1437.028],
]
export const at = (s: number, d: number) => offset(front, s, -d)
export const gate = [at(-1.416, 0.265), at(0.012, 0.265)]
export default {
  bounds: [620, -1438, 628, -1431],
  walls: [['gate', gate, 0.102, 1.782]],
} satisfies PlacePlan

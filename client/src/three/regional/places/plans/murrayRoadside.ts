import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'

// Huntingdon Road Surgery. Along the recessed front from the middle of the
// old doorway, then out towards the street. The footway is at 6.3–7.3 m.
export const front = frameAt([-505.35, -1123.65], Math.PI * 0.75)
export const fence = [front(-11.8, 5.05), front(-7.25, 5.05)]
export const hedges = [
  [front(-7.25, 5.05), front(-0.85, 4.9)],
  [front(0.85, 4.9), front(6.5, 4.75)],
  [front(12.9, 4.5), front(18.9, 4.35)],
]
// Keep clear the path from the door and the way in beside the modern wing.
export const gate = [front(-0.8, 4.9), front(-0.73, 3.34)]
export const depth = 0.9
export const height = 2.05

export default {
  bounds: [-519, -1141, -493, -1116],
  walls: [
    ['fence', fence, 0.1, 1.25],
    ['gate', gate, 0.1, 1.3],
    ['east', hedges[0], depth, height],
    ['west', hedges[1], depth, height],
    ['wing', hedges[2], depth, 1.55],
  ],
  trees: [[...front(-4.2, 3.05), 3.62, 3.9, 'Acer']],
} satisfies PlacePlan

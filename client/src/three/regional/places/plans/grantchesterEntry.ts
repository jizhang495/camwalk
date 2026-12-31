import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'

// From Grantchester FP 2 into the meadows. The mapped way runs through
// n1248238558 on the left. The broad timber leaf closes the field beside
// it. Estimate its width and the boarded return from Geograph 5394733.
export const gate: [number, number] = [-1430.4, 2633.4]
export const yaw = -1.4064
export const at = frameAt(gate, yaw)
export const boards = [at(-1.19, 15.5), at(-1.08, 0), at(-1.08, -0.92)]
export const back = [boards[2], [-1426.4, 2626.9] as [number, number]]
export const leaf = [at(0.96, 0), at(4.52, 0)]
export const wire = [leaf[1], at(8.37, 0.86)]

export default {
  bounds: [-1447, 2626, -1426, 2643],
  ways: ['w4159698'],
  walls: [
    ['boards', boards, 0.11, 1.85],
    ['back', back, 0.1, 1.09],
    ['field', leaf, 0.16, 1.31],
    ['wire', wire, 0.1, 1.09],
  ],
  // EA 1 m crowns either side of the track, outside the hinges.
  trees: [
    [-1434.3, 2631.6, 16.8, 7],
    [-1448.5, 2639.2, 15.9, 12],
  ],
} satisfies PlacePlan

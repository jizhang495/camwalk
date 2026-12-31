import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'

// The closed gate replaces the timber screen on the same line at No. 136.
export const gate: [Vec2, Vec2] = [
  [35.831, -1928.007],
  [38.764, -1927.136],
]

export default {
  bounds: [1, -1934, 49, -1915],
  walls: [['side-gate', gate, 0.08, 1.66]],
} satisfies PlacePlan

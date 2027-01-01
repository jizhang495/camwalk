import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'

// Two short trees behind the clipped hedge, a small tree on the corner
// of the next lawn and the garden gate. Sizes and planting are estimates.
// The dark fence divides the block drive at No. 16 from its neighbour.
export const gate: Vec2[] = [
  [-502.813, -2386.991],
  [-500.275, -2385.299],
]
export const pairGate: Vec2[] = [
  [-544.139, -2380.848],
  [-547.548, -2383.164],
]
export const rails: Vec2[] = [
  [-612.245, -2359.965],
  [-601.831, -2352.251],
]

export default {
  bounds: [-693, -2430, -495, -2270],
  trees: [
    [-552.732, -2376.051, 8.18, 4.95],
    [-556.916, -2371.761, 8.78, 5.1],
    [-465.259, -2359.106, 5.13, 3.27],
    [-462.732, -2357.021, 4.72, 3.02],
    [-630.521, -2341.169, 3.63, 2.63],
  ],
  walls: [
    ['pairGate', pairGate, 0.112, 1.86],
    ['gate', gate, 0.112, 1.86],
    ['drive', rails, 0.129, 1.12],
  ],
} satisfies PlacePlan

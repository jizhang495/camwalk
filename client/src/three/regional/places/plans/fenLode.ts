import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'
import { bushes, guards, type Yard } from '../../yardPlan'

// Opposite Ruby Cottage on the northern stretch of Green End.
export const mansard: Vec2 = [3574.96, -2496.73]
export const mansardYaw = Math.atan2(11.66, 6.39)
export const lode: Vec2 = [3585.23, -2512.96]
export const lodeYaw = Math.atan2(14.94, 8.08)
const m = frameAt(mansard, mansardYaw),
  l = frameAt(lode, lodeYaw)
export const yard: Yard = {
  paving: [
    {
      ring: [m(0.133, 0.017), m(2.727, 0.02), m(2.757, 2.662), m(0.089, 2.734)],
      finish: 'looseGravel:#b0a58d',
      y: -0.012,
    },
    {
      ring: [m(3.006, 0.049), m(4.285, 0.031), m(4.149, 2.58), m(2.91, 2.667)],
      finish: 'flags:#b3aa91',
      y: -0.013,
    },
    {
      ring: [l(5.087, 0.021), l(6.174, 0.021), l(6.122, 1.715), l(5.112, 1.715)],
      finish: 'flags:#aba18f',
      y: -0.012,
    },
  ],
  edges: [
    {
      kind: 'wall',
      line: [m(-3.443, -0.215), m(-0.189, -0.036)],
      height: 2.103,
      depth: 0.311,
      tint: 'stock:#baab89',
      coping: 'stone:#a1977d',
    },
    {
      kind: 'wall',
      line: [m(-0.193, -0.044), m(-0.295, -3.398)],
      height: 2.099,
      depth: 0.266,
      tint: 'stock:#b8a984',
      coping: 'stone:#a1977d',
    },
    {
      kind: 'leaves',
      line: [m(4.909, 1.557), m(8.376, 1.512), m(12.836, 1.593)],
      height: 0.979,
      depth: 0.681,
      tint: '#4d7334',
      sprays: 4.41,
    },
    {
      kind: 'wall',
      line: [m(13.409, 0.112), m(17.812, 0.761)],
      height: 1.55,
      depth: 0.227,
      tint: 'stock:#ad9875',
    },
    {
      kind: 'leaves',
      line: [l(-1.099, 0.263), l(1.153, 0.549), l(3.368, 0.491)],
      height: 1.431,
      depth: 0.821,
      tint: '#466032',
      sprays: 4.323,
    },
  ],
  shrubs: [
    [...m(2.875, 0.738), 0.761, '#637e42'],
    [...m(5.326, 0.627), 0.811, '#4f6b33'],
    [...m(7.715, 0.652), 0.786, '#44592d'],
    [...m(10.461, 0.616), 0.773, '#486428'],
    [...m(11.834, 0.738), 0.843, '#607537'],
    [...m(14.621, -1.428), 1.972, '#657735'],
    [...m(16.646, -0.621), 1.803, '#5e722d'],
    [...l(7.446, 0.414), 0.7, '#607633'],
    [...l(8.976, 0.564), 0.847, '#527641'],
    [...l(12.147, 0.554), 0.759, '#527033'],
  ],
}
const boundary = guards(yard)
export default {
  bounds: [3570, -2526, 3595, -2491],
  homes: ['w211724228', 'w607106574', 'w211724257'],
  walls: boundary.walls,
  solids: [...boundary.solids, ...bushes(yard)],
} satisfies PlacePlan

import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'
import { guards, parked, post, type Yard } from '../../yardPlan'

export const yaw = Math.atan2(-3.1, -4.1)
const front = frameAt([199.2, -3213.9], yaw)
export const lamp = front(-1.976, 2.047)
export const beds = [
  [-5.369, -2.738],
  [-1.392, 3.093],
  [4.352, 8.749],
  [10.892, 14.194],
]
export const garden: Yard = {
  paving: [
    {
      ring: [front(-5.71, 0.073), front(14.58, -0.138), front(14.634, 3.421), front(-5.637, 4.139)],
      finish: 'herringbone:#a98e72',
      y: -0.017,
    },
    {
      ring: [front(14.543, -8.164), front(19.346, -8.256), front(19.447, 2.894), front(14.574, 3.167)],
      finish: 'herringbone:#a48869',
      y: -0.017,
    },
  ],
  edges: [
    ...beds.map(([a, b]) => ({
      kind: 'hedge' as const,
      line: [front(a, 1.28), front(b, 1.28)],
      height: 1.135,
      depth: 0.683,
      tint: '#4f6731',
    })),
  ],
  shrubs: [
    [...front(-5.751, 0.746), 0.826, '#75483e'],
    [...front(-3.819, 0.645), 0.835, '#673e36'],
    [...front(6.252, 0.655), 0.769, '#81733e'],
  ],
  cars: [parked(front(-7.619, 3.351), front(-4.52, 3.352), 1, 0.964)],
}
const { walls, solids } = guards(garden)
solids.push(['lamp', post(lamp, 0.152), 6.188])
export default {
  homes: ['w262596788', 'w262596862', 'w262596785'],
  bounds: [181, -3224, 206, -3195],
  walls,
  solids,
} satisfies PlacePlan

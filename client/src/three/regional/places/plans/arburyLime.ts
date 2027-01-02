import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { guards, plot, type Yard } from '../../yardPlan'

// South-east corner of The Limehouse in the 23 December 2019 Geograph.
// https://www.geograph.org.uk/photo/6351290
// The front edge of w129890471 is the outer face of the balcony.
// Local Z faces Arbury Road. Keep the cycleway w4047745 on the church
// side of the boards and a walk to the entrance east of the store.
export const yaw = Math.atan2(-6.1, 5)
export const front: Vec2 = [1114, -1955.75]
export const at = (x: number, z: number): Vec2 => [
  front[0] + x * Math.cos(yaw) + z * Math.sin(yaw),
  front[1] - x * Math.sin(yaw) + z * Math.cos(yaw),
]
export const store = at(-0.8, 3.64)
export const lockup = at(7.04, 3.42)
export const court: Yard = {
  paving: [
    {
      ring: [
        at(-3.74, -1.68),
        at(5.62, -1.71),
        at(5.77, 7),
        at(4.29, 14),
        at(6.68, 17.41),
        at(-0.49, 17.29),
        at(-1.72, 11.01),
        at(-3.58, 8.14),
      ],
      finish: 'herringbone:#958e80',
      y: -0.012,
    },
    {
      ring: [at(-3.58, 8.14), at(-1.72, 11.01), at(-0.49, 17.29), at(-2.68, 16.63), at(-3.61, 12.2)],
      finish: 'aggregate:#b2a38e',
      y: -0.018,
    },
  ],
  edges: [
    {
      kind: 'board',
      line: [at(-3.71, -1.28), at(-3.62, 8.76), at(-3.04, 13.62)],
      height: 1.91,
      tint: '#73736a',
    },
  ],
  shrubs: [
    [...at(-2.49, 12.85), 1.17, '#425134'],
    [...at(-2.22, 14.83), 0.96, '#344b30'],
    [...at(-1.23, 15.98), 0.66, '#455932'],
    [...at(-0.86, 16.54), 0.49, '#69754b'],
  ],
}

export default {
  bounds: [1099, -1960, 1119, -1939],
  homes: ['w129890471'],
  walls: guards(court).walls,
  solids: [
    ['store', plot(store, yaw, 5.65, 3.65), 2.59],
    ['lockup', plot(lockup, yaw, 2.63, 4.06), 2.63],
  ],
} satisfies PlacePlan

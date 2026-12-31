import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { guards, offset, plot, type Yard } from '../../yardPlan'

// The high hedge turns the corner from Milton Road to Birch Close.
// Keep the path to the flats on the far side and the garage apron free.
const front: Vec2[] = [
  [1211.4, -1995.8],
  [1223.7, -2005.2],
]
export const at = (u: number, d: number) => offset(front, u, -d)
export const yaw = Math.atan2(9.4, 12.3)
export const street = at(20.742, -7.802)
export const speed = at(23.812, -7.791)
export const bin = at(22.37, -7.824)
export const yard = {
  paving: [
    {
      ring: [
        at(6.621, 12.079),
        at(8.243, 12.119),
        at(8.264, 15.398),
        at(11.857, 17.013),
        at(11.025, 18.57),
        at(6.572, 16.515),
      ],
      finish: 'flags:#bfb6a9',
      y: -0.024,
    },
    {
      ring: [at(15.591, 17.473), at(21.436, 16.973), at(21.407, 20.093), at(15.609, 20.102)],
      finish: 'asphalt:#998f84',
      y: -0.026,
    },
  ],
  edges: [
    {
      kind: 'hedge',
      line: [
        at(-0.327, -7.453),
        at(10.681, -7.188),
        at(17.057, -7.124),
        at(21.872, -7.106),
        at(22.707, -6.814),
        at(23.07, -5.964),
        at(22.932, -0.843),
      ],
      height: 2.887,
      depth: 1.048,
      tint: '#53723c',
    },
  ],
} satisfies Yard
const boundary = guards(yard)

export default {
  bounds: [1204, -2026, 1237, -1987],
  trees: [[...at(21.924, 0.428), 7.135, 6.591]],
  walls: boundary.walls,
  solids: [
    ['street-name', plot(street, yaw, 1.629, 0.124), 1.559],
    ['speed-limit', plot(speed, yaw, 0.093, 0.096), 2.991],
    ['bin', plot(bin, yaw, 0.493, 0.427), 1.105],
  ],
} satisfies PlacePlan

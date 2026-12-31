import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'
import { parallel, plot, post } from '../../yardPlan'

// From High Street looking up w1259660901. The path kinks just beyond
// the chicane. Follow the mapped bend for both garden boundaries.
// https://www.geograph.org.uk/photo/7048576 (20 December 2021)
const lane: Vec2[] = [
  [-1477.1, 2801.5],
  [-1471.3, 2793.6],
  [-1465.7, 2782.6],
  [-1447.4, 2749.4],
]
export const yaw = Math.atan2(-5.8, 7.9)
export const at = frameAt(lane[0], yaw)
export const finger = at(-1.7, -5.6)
export const plate = at(-2.36, -6.08)
export const front = [at(-13.2, -7.81), at(-5, -7.48), at(-1.96, -6.96)]
export const side = parallel(lane, 6.79, 31.2, -1.99)
export const fence = parallel(lane, 6.32, 31.2, 1.59)
export const returnFence = [fence[0], at(2.89, -8.4)]

// Each three-rail barrier starts on a different side. Keep two metres
// beside the free post, with room between the rails to change course.
export const rails = [
  { x: 1.01, z: -6.44 },
  { x: -1.01, z: -9.22 },
]

export default {
  bounds: [-1486, 2771, -1458, 2800],
  homes: ['w179316404'],
  // EA 1 m TL4055 last returns reach 18.2 m east of the path. Use the
  // upright evergreen form for the tall crown. Species are estimates.
  trees: [
    [-1462.75, 2785.5, 18.2, 12, 'Cupressus'],
    [-1466.1, 2791, 7.8, 5.7],
  ],
  walls: [
    ['front', front, 0.78, 1.65],
    ['side', side, 0.84, 2.42],
    ['boards', fence, 0.12, 1.9],
    ['return', returnFence, 0.12, 1.54],
  ],
  solids: [
    ['fingerpost', post(finger, 0.086), 2.53],
    ['plate', plot(plate, yaw, 0.86, 0.074), 0.74],
    ...rails.map(({ x, z }, i): NonNullable<PlacePlan['solids']>[number] => [
      'rail-' + i,
      plot(at(x, z), yaw, 1.26, 0.14),
      1.25,
    ]),
  ],
} satisfies PlacePlan

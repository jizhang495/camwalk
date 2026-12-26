import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'

// South-west side of w3128570. The wall follows the two straight runs
// 7.63 m from the axis, behind the four trees already placed in fenners.
const near: Vec2 = [915.85, 561.05],
  far: Vec2 = [919.11, 564.64]
export const gate: Vec2[] = [near, far]
export const cornerHouse = 'w171236163'

const walls: NonNullable<PlacePlan['walls']> = [
  ['harvey', [[898.19, 541.56], near], 0.34, 2.12],
  ['corner', [far, [937.19, 584.58], [953.53, 600.7]], 0.34, 2.12],
  ['gate', gate, 0.12, 1.85],
  [
    'near-pier',
    [
      [915.7, 560.88],
      [916, 561.22],
    ],
    0.46,
    2.28,
  ],
  [
    'far-pier',
    [
      [918.96, 564.47],
      [919.26, 564.81],
    ],
    0.46,
    2.28,
  ],
]

export default {
  bounds: [897, 541, 978, 623],
  walls,
} satisfies PlacePlan

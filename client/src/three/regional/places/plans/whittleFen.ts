import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'

// Coe Fen, beside Peterhouse w335049223. The mapped meadow w3998382 and the
// building coincide along the arcade. Allow for the wall just outside it.
// The change of coping at the corner and the furniture are estimates from
// John Sutton's views of 29 September 2014 and 25 October 2015.
// https://www.geograph.org.uk/photo/4185235
// https://www.geograph.org.uk/photo/4714664
export const line: Vec2[] = [
  [-30.2, 382.2],
  [0.45, 403.04],
  [5.32, 406.4],
  [11.55, 413.32],
  [24, 427.15],
  // The shared edge of w3998382 and the Herbal Garden w157556348
  // turns out to the higher coping in the September 2014 view.
  [15.3, 433.5],
  [23, 442.7],
]
export const seat: Vec2 = [5.95, 422.04],
  bin: Vec2 = [1.89, 416.96],
  yaw = -0.85

export const benchPoint = (u: number, v: number): Vec2 => [
  seat[0] + u * Math.cos(yaw) + v * Math.sin(yaw),
  seat[1] - u * Math.sin(yaw) + v * Math.cos(yaw),
]
const [x, z] = bin

export default {
  bounds: [-33, 380, 27, 448],
  // The two crowns by the Granta Place gate appear in the 2014 and 2015
  // views. Keep both trunks off the branching footpaths.
  trees: [
    [-34.9, 390.7, 14.6, 12.5],
    [-28.8, 386.6, 7.8, 8.4],
  ],
  walls: [
    ['arcade', [line[0], line[1]], 0.46, 2.65],
    ['return', [line[1], line[2]], 0.46, 2.88],
    ['garden', [line[2], line[3]], 0.46, 3.15],
    ['high', [line[3], line[4]], 0.46, 3.32],
    ['herbal-return', [line[4], line[5]], 0.46, 3.7],
    ['herbal-front', [line[5], line[6]], 0.46, 3.7],
  ],
  solids: [
    [
      'seat',
      [benchPoint(-0.9, -0.33), benchPoint(0.9, -0.33), benchPoint(0.9, 0.33), benchPoint(-0.9, 0.33)],
      0.79,
    ],
    [
      'bin',
      [
        [x - 0.3, z - 0.3],
        [x + 0.3, z - 0.3],
        [x + 0.3, z + 0.3],
        [x - 0.3, z + 0.3],
      ],
      0.42,
    ],
  ],
} satisfies PlacePlan

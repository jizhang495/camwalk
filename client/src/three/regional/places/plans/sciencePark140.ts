import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { plot, post, type Quad } from '../../yardPlan'

// Front corner of the long low wing. The entrance faces the drop-off
// w237384090, beyond the bend in w4013854.
export const front140 = [2082.4, 0, -3231.5, Math.atan2(8.4, 30.4)] as const
const c = Math.cos(front140[3]),
  s = Math.sin(front140[3])
function map(x: number, z: number): Vec2 {
  return [front140[0] + x * c + z * s, front140[2] - x * s + z * c]
}
export const pots: Vec2[] = [
  [-0.75, 9.64],
  [0.907, 7.16],
  [0.856, 5.177],
  [0.868, 3.114],
  [3.232, 1.372],
  [6.598, 2.013],
  [12.187, 2.018],
]
export const marker = [16.26, 14.044, 0.765] as const
export const lobby = [4.33, 14.47, 1.394] as const
export default {
  bounds: [2072, -3236, 2103, -3218],
  solids: [
    [
      'hall',
      plot(map((lobby[0] + lobby[1]) / 2, lobby[2] / 2), front140[3], lobby[1] - lobby[0], lobby[2]),
      8.54,
    ],
    ['number', plot(map(marker[0], marker[1]), front140[3] + marker[2], 1.336, 0.287), 1.673],
    ...pots.map(([x, z], i): [string, Quad, number] => ['urn-' + i, post(map(x, z), 0.62), 0.58]),
  ],
} satisfies PlacePlan

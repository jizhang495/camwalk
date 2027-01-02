import type { Vec2 } from '../../../../geo'
import { boxAt, type Corners } from '../../laidStreet'
import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'

// Local +X follows the Bennett Innovation Lab entrance to the east.
// The column line stands in front of the closed ground-floor glazing.
export const front: Vec2 = [-1743.9, -870.95]
export const angle = Math.atan2(-3.1, 29.6)
export const at = frameAt(front, angle)
export const shelter: Vec2 = [-1684, -875.5]
export const row = -1.673
export const piers = [3.23, 8.55, 9.97, 14.56].flatMap((x) => [-x, x])
export const beds = [-8.91, 8.91]
export const railings = [-3.16, -1.18, 1.18, 3.16]

export default {
  bounds: [-1773, -936, -1630, -845],
  ways: ['w1236576001'],
  solids: [
    ...piers.map((x, i): [string, Corners, number] => [
      'pier-' + i,
      boxAt(at(x, 0.42), angle, 0.57, 0.92),
      4.2,
    ]),
    ...beds.map((x, i): [string, Corners, number] => [
      'bed-' + i,
      boxAt(at(x, 3.51), angle, 10.24, 2.14),
      0.58,
    ]),
    ...railings.map((x, i): [string, Corners, number] => [
      'rail-' + i,
      boxAt(at(x, 2.67), angle, 0.058, 2.46),
      1.15,
    ]),
    ['landing', boxAt(at(0, 1.56), angle, 6.34, 3.12), 0.37],
    ['cycle-rack', boxAt(shelter, row, 16.16, 1.44), 1.18],
  ],
} satisfies PlacePlan

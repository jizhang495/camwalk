import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'

export const street = { origin: [1904.5, -1666] as Vec2, yaw: Math.atan2(10.9, 19.6) }
export const mews = { origin: [1916, -1683.4] as Vec2, yaw: Math.atan2(30, -16.6) }
export const front = frameAt(street.origin, street.yaw)
export const lane = frameAt(mews.origin, mews.yaw)

// The gable comes right up to the pavement. Stop the last piece of
// the red and buff garden wall on the house side of the turn.
export const borders = [
  [0.062, 2.907],
  [5.669, 8.121],
  [9.314, 11.938],
  [14.817, 20.563],
]
export const planting = [
  [4.541, 9.274],
  [14.429, 18.112],
  [23.061, 25.771],
]
export const rows = [7.269, 16.225, 25.226]

export default {
  homes: ['w135756171'],
  bounds: [1900, -1714, 1925, -1661],
  trees: [[...front(14.122, 1.832), 7.55, 4.591]],
  walls: [
    ...borders.map(([a, b], i): [string, Vec2[], number, number] => [
      `court${i}`,
      [front(a, 1.067), front(b, 1.067)],
      0.733,
      1.082,
    ]),
    ...planting.map(([a, b], i): [string, Vec2[], number, number] => [
      `bed${i}`,
      [lane(a, 1.097), lane(b, 1.097)],
      0.682,
      0.842,
    ]),
    ['rose', [lane(0.581, 0.667), lane(1.348, 0.667)], 0.917, 1.638],
  ],
} satisfies PlacePlan

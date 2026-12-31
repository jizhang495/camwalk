import type { Vec2 } from '../../geo'
import type { OpenFloor } from './homePlan'
import { frameAt } from './solidSpans'

// D04 B700, w174922647. The existing model measures west from the apse
// (+X) and north towards Barton Road (+Z). The 2002 narthex opens north
// onto the drive. Leave the old north porch, vestry and gallery stairs shut.
export const origin: Vec2 = [-620, 841.1]
export const churchAt = frameAt(origin, Math.PI)
export const arcade = [4.42, 8.69, 12.96, 17.23, 21.5]
export const aisle = 3.43
export const lobby = 21.5
export const entry = 23
export const porch = 4.58
export const gap = 0.96
export const pews = Array.from({ length: 12 }, (_, i) => 9.83 + i * 0.843)
export const westCurve = (t: number): Vec2 => [24.18 + 0.42 * (1 - t * t), -1.63 - 2.58 * t]
export const curve = Array.from({ length: 9 }, (_, i) => westCurve(i / 4 - 1))
export const apse: Vec2[] = [
  [3.5, -5.3],
  [1.8, -3.6],
  [0.1, -0.5],
  [0.3, 1.4],
  [1.7, 3.9],
  [3.5, 5.1],
]
export const approach: Vec2[] = [
  [-648.21, 821],
  [-648.23, 834.56],
  [-645.73, 835.61],
  churchAt(entry, 5.52),
  churchAt(entry, 0),
]

function rect(l: number, r: number, a: number, b: number) {
  return [churchAt(l, a), churchAt(l, b), churchAt(r, b), churchAt(r, a)]
}

export const stMarksGround: OpenFloor = {
  solid: [
    // Close the two gabled wings to visitors. The south block is slightly
    // splayed, while the narrow northern one projects beside the memorial.
    [churchAt(10.5, 4.97), churchAt(10.4, 10.1), churchAt(13.9, 10.2), churchAt(13.9, 4.97)],
    [churchAt(11.6, -4.96), churchAt(11.5, -15.2), churchAt(5.7, -15), churchAt(6, -4.96)],
    ...apse.slice(1).map(([u, v], i) => {
      const [x, z] = apse[i]
      return [churchAt(x, z), churchAt(u, v), churchAt(u + 0.35, v * 0.94), churchAt(x + 0.35, z * 0.94)]
    }),
    ...[-1, 1].flatMap((s) => [
      [
        churchAt(3.5, s > 0 ? 5.1 : -5.3),
        churchAt(lobby, 5.1 * s),
        churchAt(lobby, 4.87 * s),
        churchAt(3.5, 4.87 * s),
      ],
      rect(lobby - 0.27, lobby + 0.04, s * 1.16, s * 5.1),
      ...arcade.map((x) => rect(x - 0.32, x + 0.32, s * aisle - 0.32, s * aisle + 0.32)),
    ]),
    rect(lobby, entry - gap, porch - 0.12, porch + 0.12),
    rect(entry + gap, 24.42, porch - 0.12, porch + 0.12),
    rect(24.14, 24.42, 0.9, porch),
    rect(lobby, 24.18, -5.1, -4.16),
    ...curve.slice(1).map(([x, z], i) => {
      const [a, b] = curve[i]
      return [churchAt(a, b), churchAt(x, z), churchAt(x - 0.13, z), churchAt(a - 0.13, b)]
    }),
  ],
  walks: [
    [...approach, churchAt(3.51, 0)],
    ...[-1, 1].map((s) => [churchAt(19.89, 0), churchAt(19.89, s * 4.27), churchAt(9.23, s * 4.27)]),
  ],
  ceilings: [],
}

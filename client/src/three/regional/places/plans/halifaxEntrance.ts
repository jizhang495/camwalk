import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'

// Metres along the first straight of Halifax Road (w4076089) from
// Huntingdon Road, then to its right. The kerbs diverge over 82 m.
const scale = 1 / Math.hypot(5, 6)
const at = (s: number, r: number): Vec2 => [-825.2 + (5 * s + 6 * r) * scale, -1415.9 + (5 * r - 6 * s) * scale]
const post = ([x, z]: Vec2, half: number) =>
  [-half, half].map((s): Vec2 => [x + 5 * s * scale, z - 6 * s * scale])
export const yaw = Math.atan2(6, 5)

// The north-west wall rises to the flank of w158280924. Stop both
// returns at the existing privet behind w1292714667 and w1292714666.
export const corner = [at(10.82, -4.45), at(11.08, -4.02)]
export const low = [corner[1], at(15.35, -4.1)]
export const slope = [low[1], at(20.86, -4.32)]
export const high = [slope[1], at(23.61, -4.39)]
export const cottage = [at(11.1, 5.36), at(11.14, 4.74), at(27.105, 5.04)]
export const lamp = at(18.24, -3.82)
export const piers: [Vec2, number][] = [
  [low[0], 1.14],
  [slope[0], 1.12],
  [high[0], 2.18],
]
export const planting: [Vec2[], number][] = [
  [[at(17.35, -6.87), at(21.83, -7.02)], 2.04],
  [[at(12.14, 5.24), at(16.5, 5.34)], 1.31],
  [[at(20.88, 5.42), at(26.52, 5.54)], 1.12],
]

// Open leaves on the garden side of the piers. The path at 102 runs
// between the planting and the wall, straight to the raised entrance.
export const gates = [
  [10.82, -4.45, 0.6],
  [10.82, -5.96, 0.6],
  [11.49, 7.31],
  [11.49, 10.84],
].map(([s, r, width = 1.44]) => ({
  pier: [at(s - 0.15, r), at(s + 0.15, r)],
  leaf: [at(s + 0.15, r), at(s + 0.15 + width, r)],
}))

type Wall = NonNullable<PlacePlan['walls']>[number]
export default {
  bounds: [-824, -1438, -803, -1417],
  walls: [
    ['corner', corner, 0.25, 1],
    ['low', low, 0.26, 1],
    ['slope', slope, 0.26, 1.93],
    ['high', high, 0.26, 2.1],
    ['cottage', cottage, 0.22, 0.55],
    ['lamp', post(lamp, 0.09), 0.18, 5.7],
    ...piers.map(([point, height], i): Wall => ['cap-' + i, post(point, 0.17), 0.34, height]),
    ...planting.map(([line, height], i): Wall => ['privet-' + i, line, 0.48, height]),
    ...gates.flatMap(({ pier, leaf }, i): Wall[] => [
      ['pier-' + i, pier, 0.3, 1.22],
      ['gate-' + i, leaf, 0.06, 1.04],
    ]),
  ],
  trees: [
    [...at(14.6, -8.68), 8.4, 4.15],
    [...at(18.65, 6.37), 5.5, 2.35],
  ],
} satisfies PlacePlan

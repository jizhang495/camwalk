import type { Vec2 } from '../../geo'
import { beside, fairAt } from './dollsClosePlan'
import type { Yard } from './yardPlan'

// Paving, plants and bins of Willow Walk and its service lane.
// The bed of tall leaves at the west end stands in the photographs of 26 December 2025
// (https://www.geograph.org.uk/photo/8226630) and of 2026
// (https://capturingcambridge.org/the-kite/willow-walk/willow-walk/). The bins in the lane are
// those of January 2021 on the same page. Their exact places are estimates.
const strip = (from: number, to: number, l: number, r: number): Vec2[] => [
  beside(from, l),
  beside(to, l),
  beside(to, r),
  beside(from, r),
]
const lane = 'asphalt:#c0bcb4'
const paving: NonNullable<Yard['paving']> = [
  ...[
    [679.7, 700],
    [700, 724],
    [724, 748],
    [748, 772],
    [772, 791.3],
  ].map(([a, b]) => ({ ring: strip(a, b, -1.7, 1.7), finish: lane })),
  // Through the arch to the pavement of Fair Street.
  { ring: [fairAt(16.42, -6.6), fairAt(16.42, 0.06), fairAt(19.42, 0.06), fairAt(19.42, -6.6)], finish: lane },
  {
    ring: [fairAt(15.2, 0.06), fairAt(15.2, 1.5), fairAt(20.7, 1.5), fairAt(20.7, 0.06)],
    finish: 'setts:#8d959b',
    y: -0.016,
  },
]
const bins: NonNullable<Yard['bins']> = (
  [
    [772.4, '#2f4a6e'],
    [773.2, '#26282a'],
    [776.6, '#26282a'],
    [777.4, '#2f4a6e'],
    [785.2, '#26282a'],
    [786, '#26282a'],
    [786.8, '#2f4a6e'],
  ] as const
).map(([x, tint]) => [...beside(x, -1.28), -0.06, tint])
// Rooms and sheds behind the terrace, from the 2022 height survey. Their walls and doors are estimates.
const stock = 'stock:#b3bbb3',
  slates = 'slate:#8b8c90'
const sheds: NonNullable<Yard['sheds']> = (
  [
    [698.9, -371.2, 6.2, 5.6, 2.45, 3.1],
    [712.1, -370.8, 6, 5.4, 2.4, 3.1],
    [729.9, -372.4, 4.1, 7, 2.6, 3.4],
    [735.4, -372.8, 3.9, 7, 2.5, 3.2],
    [742.6, -375, 5.4, 3.2, 2.9, 3.5],
    [752.4, -373.8, 4, 6.4, 2.4, 3],
    [762.6, -375.2, 9.8, 6.2, 2.5, 3.3],
  ] as const
).map(([x, z, w, d, eaves, ridge]) => ({
  at: [x, z],
  yaw: 0.062 + Math.PI,
  size: [w, d, eaves, ridge],
  walls: stock,
  roof: slates,
  door: '#5a6660',
}))
// Two beds between the flags and the paving blocks at the west end.
export const beds: [from: number, to: number][] = [
  [675.6, 681.4],
  [684.8, 690.4],
]
/** A place beside the mapped line of Willow Walk, south of it where `out` is positive. */
export const besideWalk = (x: number, out: number): Vec2 => [
  x + 0.074 * out,
  -351.5 - ((x - 667.9) * 10.1) / 135.7 + 0.997 * out,
]
/** The sword-leaved plant in the first bed. */
export const spiky = besideWalk(679.7, -2.46)
const soil = 'grass:#7d7450'
for (const [a, b] of beds)
  paving.push({
    ring: [besideWalk(a, -2.86), besideWalk(b, -2.86), besideWalk(b, -2.06), besideWalk(a, -2.06)],
    finish: soil,
    y: 0.02,
  })
const shrubs: NonNullable<Yard['shrubs']> = (
  [
    [676.2, 0.5, '#6f8a45'],
    [677.3, 0.62, '#5d7f45'],
    [678.6, 0.8, '#5b7a52'],
    [681, 0.5, '#4f7038'],
    [685.4, 0.7, '#4f7038'],
    [686.6, 0.55, '#6f8a45'],
    [687.9, 0.75, '#5d7f45'],
    [689.4, 0.6, '#7f9061'],
  ] as const
).map(([x, size, tint]) => [...besideWalk(x, -2.46), size, tint])
export const yard: Yard = { paving, sheds, shrubs, bins }

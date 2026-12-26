import type { Vec2 } from '../../geo'
import { solidBox, solidLine, type Frame, type Solid } from './solidSpans'

// Ramanujan House, 20 Park Street: walls, recesses and furniture on the ground, in metres.
// `into` counts from the gable front on Park Street towards the Cambridge Union, `across` from
// the corner of the yard to the corner of Round Church Street, heights from the pavement in front.
//
// The figures were measured on seven photographs at once (cameras and building solved together,
// 1.4 pixels mean error): https://www.geograph.org.uk/photo/ 6817688 and 6817682 (25 April 2021),
// 6769104 and 6768965 (4 March 2021), 7602062 (20 September 2023), 6864775 (11 June 2021) and
// 6989132 (12 October 2021). The scale rests on the length of the mapped outline. It gives a front
// 14 m wide, the width in the report on 16/0674/LBC (30 November 2016), and brick courses of
// 75 mm. The mapped outline is 2.4 m wider and reaches into the road, so the long wall to Round
// Church Street stands back from it by that much, behind the pavement which the photographs show.

export const ramanujanId = 'w1087907233'
const origin: Vec2 = [154.2, -544.8],
  along: Vec2 = [-0.80258, 0.59655]
/** Map position from the distance into the building and across the front. */
export const at: Frame = (into, across) => [
  origin[0] + along[0] * into - along[1] * across,
  origin[1] + along[1] * into + along[0] * across,
]
export const long = 32.44,
  wide = 14
/** The two gables and the glazed stair between them, which stands back. */
export const south = { from: 0, to: 6.2, ridge: 3.1 },
  north = { from: 7.72, to: wide, ridge: 10.86 },
  stair = { into: 1.1 }
/** The shop corner is cut off under the first floor, from the front to the side. */
export const cut = { across: 11.2, into: 1.75 }
/** Stone piers on Round Church Street, by their near edge, and what stands between them. */
export const pier = { w: 0.42, d: 0.5 }
export const piers = [1.75, 4.1, 7.8, 11.2, 14.7, 18.25, 21.8, 25.33, 28.08, 31.55]
export const porches = [
  { bay: 1, deep: 2.2 },
  { bay: 7, deep: 1.05 },
  { bay: 8, deep: 1.05 },
]
export const bayAt = (bay: number): Vec2 => [piers[bay] + pier.w, piers[bay + 1]]

/** Where the walls meet the ground. */
export const ramanujanRing: Vec2[] = [
  [0, 0],
  [0, south.to],
  [stair.into, south.to],
  [stair.into, north.from],
  [0, north.from],
  [0, cut.across],
  [cut.into, wide],
  ...porches.flatMap(({ bay, deep }): Vec2[] => {
    const [a, b] = bayAt(bay)
    return [
      [a, wide],
      [a, wide - deep],
      [b, wide - deep],
      [b, wide],
    ]
  }),
  // Towards the Union the mapped line closes the gap to its link.
  [32.85, wide],
  [32.5, 0],
].map(([s, t]) => at(s, t))

/** Storeys over open ground, with the heights above sea level where they begin and end. */
const level = 2.08
const above = (ring: Vec2[], low: number) => ({
  roof: ring.map(([s, t]) => at(s, t)),
  low: level + low,
  high: level + 15.5,
})
export const ramanujanCeilings = [
  above(
    [
      [0, cut.across],
      [0, wide],
      [cut.into, wide],
    ],
    2.55
  ),
  ...porches.map(({ bay, deep }) => {
    const [a, b] = bayAt(bay)
    return above(
      [
        [a, wide],
        [a, wide - deep],
        [b, wide - deep],
        [b, wide],
      ],
      3
    )
  }),
]

/** Yard fence of upright boards on a low brick wall, with a gate of the same boards towards the street. */
export const fence = { out: 3.1, front: 0.12, back: 5.2, h: 1.92, base: 0.45, d: 0.3, gate: [1, 2.15] as Vec2 }
/** Street cabinets before the shop windows: distance, width, depth and height. */
export const cabinets = [
  { into: 19.45, w: 1.4, d: 0.5, h: 1.3 },
  { into: 21.0, w: 1.4, d: 0.5, h: 1.3 },
  { into: 22.6, w: 0.66, d: 0.45, h: 0.98 },
]
export const cabinetGap = 0.1

const fenceLine: Vec2[] = [at(fence.front, -0.02), at(fence.front, -fence.out), at(fence.back, -fence.out)]
export const ramanujanSolids: Solid[] = [
  ...solidLine('fence', fenceLine, fence.d, fence.h),
  ...cabinets.map(({ into, w, d, h }, i) =>
    solidBox('cabinet-' + i, at, into + w / 2, wide + cabinetGap + d / 2, w, d, h)
  ),
].map((s) => ({ ...s, id: 'ramanujan-' + s.id }))

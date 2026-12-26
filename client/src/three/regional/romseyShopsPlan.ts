import type { Vec2 } from '../../geo'
import { frameAt, solidBox, solidLine, solidPost, type Solid } from './solidSpans'

// Mill Road shops from 226 to 270: where their fronts stand, and what stands
// free of the mapped outlines. Each frame starts at the left end of a front as
// seen from Mill Road. U runs along it to the west, D into the building.
export type Row = { origin: Vec2; yaw: number; level: number }
const row = ([x, z]: Vec2, [u, v]: Vec2, level: number): Row => ({
  origin: [x, z],
  yaw: Math.atan2(z - v, u - x),
  level,
})
/** 236 back to 226. One floor level keeps the ridge of the range straight. */
export const slateRange = row([1926.5, 741.5], [1892.8, 727.1], 10.93)
export const vicarage = row([1937.4, 748.1], [1928.5, 744.1], 10.916)
/** 268 back to 258. */
export const gaultRange = row([2009.2, 764.5], [1979, 762.7], 10.335)
export const cornerShop = row([2023.8, 764.7], [2017.4, 764.6], 9.995)

export const place = ({ origin, yaw }: Row, [u, d]: Vec2): Vec2 => frameAt(origin, yaw)(u, -d)

/** Metal landing before 226, with its ramp to the west. U is measured from its left end. */
export const landing = { from: 29.95, to: 34.9, slope: 33.4, out: 1.15, high: 0.24, rail: [31.6, 34.8] as Vec2 }
/** Brick infill and gate between the vicarage and 236. */
export const infill = { from: 9.76, gate: 11.35, to: 12.56, front: 0.12, back: 4 }
/** Hedge between the post office and Millcroft Court. */
export const hedgeLine = {
  line: [
    [-0.55, 1],
    [-2.45, 1],
    [-2.4, 7],
  ] as Vec2[],
  wide: 0.85,
  high: 1.65,
}
export const pillarBox: Vec2 = [0.42, -0.5]
/** Cut corner of 270 below its cornice. */
export const cut = 1.1

const rail = landing.out - 0.06
export const romseyShopSolids: Solid[] = [
  ...solidLine(
    'romsey-landing',
    [
      place(slateRange, [landing.rail[0], -0.1]),
      place(slateRange, [landing.rail[0], -rail]),
      place(slateRange, [landing.rail[1], -rail]),
    ],
    0.08,
    1.15,
    0.6
  ),
  ...solidLine(
    'romsey-millcroft-hedge',
    hedgeLine.line.map((p) => place(vicarage, p)),
    0.7,
    hedgeLine.high,
    1.5
  ),
  solidBox(
    'romsey-infill',
    (u, v) => place(vicarage, [u, v]),
    (infill.from + infill.to) / 2,
    (infill.front + infill.back) / 2,
    infill.to - infill.from,
    infill.back - infill.front,
    2.95
  ),
  solidPost('romsey-pillar-box', place(vicarage, pillarBox), 0.42, 1.55, vicarage.yaw),
]

/** 270 Mill Road as people meet it: the outline without its corner. */
export const splayRing = (points: Vec2[]): Vec2[] =>
  points.length === 4
    ? [points[0], points[1], place(cornerShop, [6.4 - cut, 0]), place(cornerShop, [6.43, cut]), points[3]]
    : points

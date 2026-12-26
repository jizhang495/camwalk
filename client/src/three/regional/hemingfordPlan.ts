import type { Vec2 } from '../../geo'
import { bayRing, frameAt, solidBox, solidLine, solidQuad, type Frame, type Solid } from './solidSpans'

// 119 Hemingford Road and the toilets of Vinery Park behind the houses across the road: what stands
// before their walls. U runs along each front from left to right as seen from outside, v out of it.
// This file holds no drawing code, because the route planner loads it.
const frame = (a: Vec2, b: Vec2): Frame => frameAt(a, Math.atan2(a[1] - b[1], b[0] - a[0]))

export const house = {
  id: 'w134025094',
  at: frame([2206.9, 444.2], [2208.6, 439.7]),
  /** Bay under the slate hood. */
  bay: { x: 1.5, half: 1.14, front: 0.84, out: 0.58, top: 2.75 },
  /** Brick wall to the road with waves in its top, the pier of the gate and the wall beside the drive. */
  wall: { from: -1.1, to: 2.95, out: 3.38, deep: 0.23, high: 0.98, low: 0.72 },
  pier: { x: 4.35, size: 0.32, high: 1.02 },
  side: { x: 4.68, deep: 0.16, high: 0.7 },
}
const { wall, pier, side, bay } = house
export const houseSolids: Solid[] = [
  ...solidLine(
    'hemingford-119-wall',
    [house.at(wall.from, wall.out), house.at(wall.to, wall.out)],
    wall.deep,
    wall.high,
    1.4
  ),
  solidBox('hemingford-119-pier', house.at, pier.x, wall.out, pier.size, pier.size, pier.high),
  ...solidLine(
    'hemingford-119-side',
    [house.at(side.x, wall.out - 0.1), house.at(side.x, 0)],
    side.deep,
    side.high,
    1.8
  ),
  // Thick part of the clematis between the bay and the door.
  solidBox('hemingford-119-clematis', house.at, 2.7, 0.44, 1, 0.88, 2.4),
  solidQuad(
    'hemingford-119-bay',
    bayRing(bay.x, bay).map(([u, v]) => house.at(u, -v)) as [Vec2, Vec2, Vec2, Vec2],
    bay.top
  ),
]

/**
 * The toilets, seen from the park: two white walls that turn away on both sides of a timber front,
 * which is a little hollow and lies behind their ends.
 */
export const wc = {
  id: 'w100164965',
  at: frame([2233.5, 450.5], [2228.5, 441.8]),
  left: [
    [0, 0],
    [2.35, 2.02],
  ] as Vec2[],
  timber: [
    [2.52, 1.74],
    [3.35, 1.76],
    [4.2, 1.85],
    [5.05, 2.0],
    [5.85, 2.2],
  ] as Vec2[],
  right: [
    [5.9, 2.4],
    [6.9, 2.14],
    [7.9, 1.62],
    [10.04, 0],
  ] as Vec2[],
  back: [5.91, -4.82] as Vec2,
  /** Top of the white walls. */
  wall: 2.55,
  /** Black cycle hoops, each across the front, and a yellow one at either end. */
  hoops: [
    [3.05, 3.1],
    [4.25, 3.22],
    [5.45, 3.3],
  ] as Vec2[],
  guards: [
    [-0.62, 0.3],
    [10.62, 0.35],
  ] as Vec2[],
}
export const wcRing: Vec2[] = [...wc.left, ...wc.timber, ...wc.right, wc.back].map(([u, v]) => wc.at(u, v))
export const wcSolids: Solid[] = [
  ...wc.hoops.map(([u, v], i) => solidBox('vinery-hoop-' + i, wc.at, u, v, 0.07, 0.62, 0.78)),
  ...wc.guards.map(([u, v], i) => solidBox('vinery-guard-' + i, wc.at, u, v, 0.56, 0.07, 0.9)),
]

import type { Vec2 } from '../../geo'
import { frameOf } from './coleridgeVillasPlan'
import { solidLine, solidQuad, type Solid } from './solidSpans'

// Two pairs of small houses on Mill Road, east of the Romsey Town Labour Club. U runs along the
// front from its left end, seen from the road, and v into the plot, in metres. The map leaves out
// the low rooms, the square bay and the walls before the fronts. This file holds no drawing code,
// because the route planner loads it.

/** 278 Mill Road and the house beside it. */
export const west = {
  id: 'w134111542',
  edge: 5,
  wide: 10.7,
  deep: 8.05,
  /** Two storeys behind both houses. */
  back: { u: [2.35, 9.25] as Vec2, to: 11.75 },
  shop: { u: [0.05, 4.45] as Vec2, out: 1.1, high: 3.15 },
  bay: { x: 9.2, half: 0.95, out: 0.65 },
  /** Rendered walls round the forecourt, and an iron gate at its end. */
  wall: { u: [6.95, 10.6] as Vec2, v: -1.15, high: 1.15 },
  stub: 5.68,
}
/** The next pair to the east. */
export const east = {
  id: 'w134111539',
  edge: 5,
  wide: 11.6,
  deep: 7.95,
  back: { u: [2.3, 9.8] as Vec2, to: 14.5 },
  brick: { u: [0, 4.2] as Vec2, out: 1.1, high: 3.2 },
  render: { u: [6.6, 11.25] as Vec2, out: 1.05, high: 3.25 },
  rail: { u: [5.75, 6.6] as Vec2, v: -0.98 },
  /** Metal gate and boards across the passage to the next pair. */
  passage: { u: [11.7, 12.65, 13.62] as [number, number, number], v: -0.7 },
}
const box = (name: string, at: (u: number, v: number) => Vec2, [l, r]: Vec2, [f, b]: Vec2, high: number) =>
  solidQuad('mill-pair-' + name, [at(l, f), at(r, f), at(r, b), at(l, b)], high)

const one = frameOf(west),
  two = frameOf(east)
export const millPairSolids: Solid[] = [
  ...(one
    ? [
        box('278a', one, west.shop.u, [-west.shop.out, 0.1], west.shop.high),
        box(
          '278-bay',
          one,
          [west.bay.x - west.bay.half, west.bay.x + west.bay.half],
          [-west.bay.out, 0.1],
          3.2
        ),
        ...solidLine(
          'mill-pair-wall',
          west.wall.u.map((u) => one(u, west.wall.v)),
          0.2,
          west.wall.high
        ),
        ...solidLine('mill-pair-gate', [one(10.6, west.wall.v), one(10.6, 0)], 0.08, 1.1),
        ...solidLine('mill-pair-stub', [one(west.stub, west.wall.v), one(west.stub, 0)], 0.16, 1.2),
      ]
    : []),
  ...(two
    ? [
        box('brick', two, east.brick.u, [-east.brick.out, 0.1], east.brick.high),
        box('render', two, east.render.u, [-east.render.out, 0.1], east.render.high),
        ...solidLine(
          'mill-pair-rail',
          east.rail.u.map((u) => two(u, east.rail.v)),
          0.08,
          0.95
        ),
        ...solidLine(
          'mill-pair-passage',
          [two(east.passage.u[0], east.passage.v), two(east.passage.u[2], east.passage.v)],
          0.1,
          1.8
        ),
      ]
    : []),
]

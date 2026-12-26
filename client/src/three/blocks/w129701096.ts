import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { course, downpipe, side, type Item } from '../regional/catharineParts'
import { eavesBoard, onFront, type Site } from '../regional/gwydirParts'
import { shaded } from '../regional/homeFinish'
import { tomAmey as plan } from '../regional/rossPlan'
import {
  archedDoor,
  at,
  black,
  brickSash,
  court,
  courtDark,
  courtSlate,
  hang,
  navy,
  P,
  slates,
  stack,
  vergeLine,
} from '../regional/rossParts'
import { crestTiles } from '../regional/schoolCourtParts'
import type { BuildingDetail } from './types'

// Tom Amey Court, two-storey flats on the corner of St Philip's Road. The street
// front follows John Sutton's pictures of 10 December 2017 (snow, the corner from the
// north), https://www.geograph.org.uk/photo/5624391, and 22 October 2020 (the south
// side), https://www.geograph.org.uk/photo/6648250. The heights follow the survey of
// 2019. The windows beyond the first home from the corner, the west part of the south
// side and all walls to the court repeat that home and are estimates.
const eaves = 5.45,
  ridge = 8.75
const { corner, north, inner, west, stores } = plan
const bands: [number, typeof court][] = [[99, court]]
const mid = 3.8
/** Ridge lines: along the street, then parallel to St Philip's Road. */
const join: Vec2 = [3.63, mid],
  far: Vec2 = [1.83, 22.55]

/** Windows and doors of one home from the corner on: a pair of narrow sashes, a door and a wide sash. */
function home(from: number, turn: 1 | -1, lower = true): Item[] {
  const x = (d: number) => from + turn * d
  const items = [
    brickSash(x(1.3), 0.66, 3.7, 5.12),
    brickSash(x(2.4), 0.66, 3.7, 5.12),
    brickSash(x(4.7), 0.66, 3.95, 5.12),
    brickSash(x(7.1), 1, 3.7, 5.12),
  ]
  if (!lower) return items
  return [
    ...items,
    brickSash(x(1.3), 0.66, 0.6, 2.12),
    brickSash(x(2.4), 0.66, 0.6, 2.12),
    archedDoor(x(4.7), 1, 2.2, navy, { deep: 0.75 }),
    brickSash(x(7.1), 1, 0.6, 2.12),
  ]
}
/** Plinth course and the string course at the first floor. */
function courses(k: Kit, w: number) {
  course(k, 0, w, 2.98, 3.06, shaded(courtDark, 0.72), 0.012)
}
function streets(k: Kit, s: Site) {
  side(
    k,
    s,
    P(corner),
    P(north[0]),
    { tops: eaves, bands, items: [...home(0, 1), ...home(17.8, -1), ...home(18, 1)] },
    (w) => {
      courses(k, w)
      for (const x of [0.25, 8.9, 17.9, w - 0.2]) downpipe(k, x, s.grade(x, 0.15), eaves - 0.18, 0.07, black)
    }
  )
  side(
    k,
    s,
    P(west[1]),
    P(corner),
    {
      tops: eaves,
      bands,
      items: [
        ...[1.6, 9.6, 12.5].flatMap((x) => [brickSash(x, 1, 0.6, 2.12), brickSash(x, 1, 3.7, 5.12)]),
        archedDoor(4.4, 1, 2.2, navy, { deep: 0.75 }),
        brickSash(4.4, 0.66, 3.95, 5.12),
        brickSash(6.6, 0.66, 0.6, 2.12),
        brickSash(6.6, 0.66, 3.7, 5.12),
        archedDoor(15.6, 1, 2.2, navy, { deep: 0.75 }),
        brickSash(15.6, 0.66, 3.95, 5.12),
        brickSash(19.4, 1, 0.6, 2.12),
        brickSash(19.4, 1, 3.7, 5.12),
      ],
    },
    (w) => {
      courses(k, w)
      for (const x of [0.2, 8, 14]) downpipe(k, x, s.grade(x - 2, 1.6), eaves - 0.18, 0.07, black)
    }
  )
}
function gables(k: Kit, s: Site) {
  const gable = (p: Vec2, q: Vec2, m: number) =>
    side(
      k,
      s,
      P(p),
      P(q),
      {
        tops: [
          [0, eaves],
          [m, ridge],
          [Math.hypot(q[0] - p[0], q[1] - p[1]), eaves],
        ],
        bands,
        items: [brickSash(m, 0.66, 3.9, 5.1)],
      },
      (w) => {
        courses(k, w)
        const drop = ((ridge - eaves) / m) * 0.22
        vergeLine(k, [
          [-0.22, eaves - drop + 0.05],
          [m, ridge + 0.05],
          [w + 0.22, eaves - drop + 0.05],
        ])
      }
    )
  gable(north[0], north[1], mid)
  gable(west[0], west[1], 3.76)
}
/** Walls to the court, with a slate lean-to over stores and back doors. */
function courtSide(k: Kit, s: Site) {
  const wall = (p: Vec2, q: Vec2, items: Item[]) =>
    side(k, s, P(p), P(q), { tops: eaves, bands, items }, (w) => courses(k, w))
  wall(
    north[1],
    inner,
    [1.6, 5.2, 8.4, 12, 15.4, 18.6].map((x) => brickSash(x, 1, 3.95, 5.12))
  )
  wall(inner, west[0], [
    ...[2.1, 6.6, 9.4, 13.2].map((x) => brickSash(x, 1, 3.7, 5.12)),
    ...[2.1, 9.4, 13.2].map((x) => brickSash(x, 1, 0.6, 2.12)),
    archedDoor(4.6, 0.96, 2.1, navy),
    archedDoor(11.3, 0.96, 2.1, navy),
  ])
  // The lean-to stands on the line of the solid in the plan.
  const { from, to, deep } = stores,
    low = 2.35,
    high = 3.35
  const v = (u: number) => 7.62 + ((u - from) * 0.16) / (to - from)
  const [a, b]: Vec2[] = [
    [to, v(to) + deep],
    [from, v(from) + deep],
  ]
  const front: Item[] = [
    archedDoor(1.2, 0.9, 2.05, navy),
    archedDoor(2.4, 0.9, 2.05, navy),
    brickSash(4.2, 0.66, 1.05, 2.05),
    archedDoor(6.1, 0.96, 2.05, navy),
    archedDoor(8.3, 0.96, 2.05, navy),
    brickSash(10.2, 0.66, 1.05, 2.05),
    archedDoor(12, 0.9, 2.05, navy),
    archedDoor(13.2, 0.9, 2.05, navy),
  ]
  side(k, s, P(a), P(b), { tops: low, bands, items: front })
  for (const [p, q, t] of [
    [[to, v(to)], a, 1],
    [b, [from, v(from)], -1],
  ] as [Vec2, Vec2, number][])
    side(
      k,
      s,
      P(p),
      P(q),
      {
        tops:
          t > 0
            ? [
                [0, high],
                [deep, low],
              ]
            : [
                [0, low],
                [deep, high],
              ],
        bands,
      },
      () =>
        vergeLine(
          k,
          t > 0
            ? [
                [0, high + 0.05],
                [deep + 0.2, low - 0.08],
              ]
            : [
                [-0.2, low - 0.08],
                [deep, high + 0.05],
              ]
        )
    )
  const fall = (high - low) / deep
  slates(
    k,
    s,
    courtSlate,
    low,
    at([to + 0.07, v(to) + deep + 0.2], low - 0.2 * fall),
    at([from - 0.07, v(from) + deep + 0.2], low - 0.2 * fall),
    at([from - 0.07, v(from) - 0.02], high),
    at([to + 0.07, v(to) - 0.02], high)
  )
  eavesBoard(k, P(a), P(b), low, { trim: black, out: 0.2, drop: 0.2 * fall, ends: [0.07, 0.07] })
}
function roofs(k: Kit, s: Site) {
  const o = 0.22
  const e = (p: Vec2) => at(p, eaves),
    r = (p: Vec2) => at(p, ridge)
  // Overhang beyond the two gables.
  const top: Vec2 = [28.06, mid],
    [n0, n1]: Vec2[] = [
      [28.06, 0],
      [28.06, 7.82],
    ]
  const [w0, w1]: Vec2[] = [
      [5.57, 22.74],
      [-2.13, 22.23],
    ],
    end: Vec2 = [1.82, 22.64]
  const rise = (ridge - eaves) / mid
  // Eaves lines meet at the outer and at the inner corner.
  const out: Vec2 = [-o * 1.09, -o],
    into: Vec2 = [inner[0] + o * 1.05, inner[1] + o]
  const low = eaves - rise * o
  slates(k, s, courtSlate, eaves, at(out, low), at([n0[0], -o], low), r(top), r(join))
  slates(k, s, courtSlate, eaves, hang(e(w1), r(end), o), at(out, low), r(join), r(end))
  slates(k, s, courtSlate, eaves, at([n1[0], n1[1] + o], low), at(into, low), r(join), r(top))
  slates(k, s, courtSlate, eaves, at(into, low), hang(e(w0), r(end), o), r(end), r(join))
  crestTiles(k, r(join), r(top))
  crestTiles(k, r(join), r(far))
  crestTiles(k, at(out, low), r(join))
  const board = (p: Vec2, q: Vec2) =>
    eavesBoard(k, P(p), P(q), eaves, { trim: black, out: o, drop: rise * o, ends: [0.05, 0.05] })
  board(corner, north[0])
  board(west[1], corner)
  board(north[1], inner)
  board(inner, west[0])
  const pots = { brick: court, clay: '#c3b08c', pots: 2, tall: 0.3 }
  stack(k, { x: 17.9, z: -mid, long: 1.15, wide: 0.6, low: 7.9, top: 10.1, across: true, ...pots })
  stack(k, { x: 2.95, z: -9, long: 1.15, wide: 0.6, low: 7.9, top: 10.1, ...pots })
  stack(k, { x: 1.95, z: -19.5, long: 1.15, wide: 0.6, low: 7.9, top: 10.1, ...pots })
}

export default {
  id: 'w129701096',
  name: 'Tom Amey Court',
  view: [2092.3, 560.8, 2085, 552.3, 3],
  mass: (k, b) => {
    onFront(k, b, plan.edge, (s) => {
      streets(k, s)
      gables(k, s)
      courtSide(k, s)
      roofs(k, s)
    })
    return true
  },
} satisfies BuildingDetail

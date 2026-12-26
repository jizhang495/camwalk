import type { Vec2 } from '../../geo'
import { region } from '../../geo/region'
import { frontFrame } from './parkerPlan'
import { solidBox, solidLine, type Solid } from './solidSpans'

// Lines shared by the painters and the route planner for Earl Street, the
// south side of Orchard Street and 1 to 4 New Square. Distances run from the
// left end of a mapped front as seen from the street, then back from it. This
// file holds no drawing code, because the planner loads it first.
export const rows = {
  /** 2 to 12 Earl Street, up to the bend. */
  parapet: { id: 'w172397103', edge: 4, rear: 2 },
  /** 14 to 30 Earl Street and the lean-to at its end. */
  eaves: { id: 'w172397103', edge: 0, rear: 2 },
  /** 7 to 11 Earl Street. */
  short: { id: 'w145162500', edge: 1, rear: 3 },
  /** 13 to 23 Earl Street. */
  raised: { id: 'w145162482', edge: 1, rear: 3 },
  orchard: { id: 'w145162481', edge: 1, rear: 3 },
} as const
export type RowName = keyof typeof rows

const corners = new Map<string, Vec2[]>()
function points(id: string) {
  let p = corners.get(id)
  if (!p) corners.set(id, (p = region.buildings.find((f) => f.id === id)!.points))
  return p
}
/** How far the rear wall stands behind the front at a distance along it. */
export function depthOf(name: RowName) {
  const { id, edge, rear } = rows[name],
    p = points(id),
    o = p[edge],
    q = p[(edge + 1) % p.length],
    w = Math.hypot(q[0] - o[0], q[1] - o[1]),
    [c, s] = [(q[0] - o[0]) / w, (q[1] - o[1]) / w]
  const local = ([x, z]: Vec2): Vec2 => [(x - o[0]) * c + (z - o[1]) * s, (x - o[0]) * s - (z - o[1]) * c]
  const [a, b] = [local(p[rear]), local(p[(rear + 1) % p.length])]
  return (u: number) => a[1] + ((b[1] - a[1]) * (u - a[0])) / (b[0] - a[0])
}

/**
 * Rear rooms outside the mapped outline, from the 2022 height survey. The left
 * and right ends, how far they reach behind the front, then eaves and ridge.
 */
export type Wing = {
  row: RowName
  l: number
  r: number
  /** Where it meets the main range, if that stops short of the mapped rear wall. */
  from?: number
  to: number
  eaves: number
  ridge?: number
}
export const wings: Wing[] = [
  { row: 'parapet', l: 14.2, r: 17, to: 10.8, eaves: 5.6, ridge: 6.6 },
  { row: 'parapet', l: 20.5, r: 23.1, to: 10.9, eaves: 5, ridge: 6 },
  { row: 'parapet', l: 25.2, r: 27.6, to: 11.2, eaves: 4.3, ridge: 5.1 },
  { row: 'parapet', l: 31, r: 33.8, to: 11.1, eaves: 5.4, ridge: 6.5 },
  { row: 'parapet', l: 36.9, r: 39.4, to: 11.2, eaves: 5.2, ridge: 6 },
  { row: 'eaves', l: 0.9, r: 5.1, to: 11.4, eaves: 5.3, ridge: 6.3 },
  { row: 'eaves', l: 13.4, r: 18.6, to: 10.9, eaves: 5.2, ridge: 6.2 },
  { row: 'eaves', l: 36.4, r: 41.8, to: 11.1, eaves: 4.7, ridge: 5.8 },
  { row: 'short', l: 0.3, r: 15.6, from: 5.3, to: 8.7, eaves: 2.65 },
  { row: 'raised', l: 1.6, r: 4.4, to: 9.6, eaves: 5.6, ridge: 6.4 },
  { row: 'raised', l: 10.6, r: 13.4, to: 9.2, eaves: 5.4, ridge: 6.2 },
  { row: 'raised', l: 23.4, r: 26.2, to: 8.9, eaves: 4.9, ridge: 5.6 },
  { row: 'orchard', l: 0.2, r: 11.9, to: 7.6, eaves: 5.05 },
  { row: 'orchard', l: 12.4, r: 14.4, to: 9.8, eaves: 2.55 },
  { row: 'orchard', l: 16.4, r: 18.7, to: 10.4, eaves: 2.55 },
  { row: 'orchard', l: 22.2, r: 24.4, to: 10.2, eaves: 2.55 },
  { row: 'orchard', l: 36.6, r: 38.9, to: 8.9, eaves: 5, ridge: 5.8 },
]

/** Walls of 7 to 11 Earl Street on the ground. The map has one deep range for the front and its lower rear room. */
export function shortRing(): Vec2[] {
  const { id, edge } = rows.short,
    p = points(id),
    at = frontFrame(p, edge),
    w = Math.hypot(p[2][0] - p[1][0], p[2][1] - p[1][1]),
    { l, r, from, to } = wings.find((wing) => wing.row === 'short')!
  return (
    [
      [0, 0],
      [w, 0],
      [w, -from!],
      [r, -from!],
      [r, -to],
      [l, -to],
      [l, -from!],
      [0, -from!],
    ] as Vec2[]
  ).map(([u, v]) => at(u, v))
}

/** Railed areas and steps before 13 to 23 Earl Street, out from the front. */
export const area = { rail: 1.2, steps: 1.42, high: 1.15 }
/** 1 to 4 New Square stand back from the mapped line, which follows their gardens. */
export const square = { id: 'w171465021', edge: 8, back: 1.2 }

/** Garden wall of the square along Elm Street, from the corner house to the brick store. */
export const laneWall = { high: 2.1, deep: 0.23 }
/** Brick store at the west end of the lock-ups, in the frame of their front. */
export const store = { l: -2.65, r: -0.02, front: 0.3, back: -2.6, high: 2.25 }
const lockUps = () => frontFrame(points('w1189978374'), 3)
export function laneLine(): [Vec2, Vec2] {
  return [points(square.id)[0], lockUps()(store.l + 0.05, -0.4)]
}

function solids(): Solid[] {
  const frame = (name: RowName) => frontFrame(points(rows[name].id), rows[name].edge)
  const front = frame('raised'),
    p = points(rows.raised.id),
    w = Math.hypot(p[2][0] - p[1][0], p[2][1] - p[1][1]),
    n = 8
  return [
    ...solidLine('lane', laneLine(), laneWall.deep, laneWall.high),
    solidBox(
      'store',
      lockUps(),
      (store.l + store.r) / 2,
      (store.front + store.back) / 2,
      store.r - store.l,
      store.front - store.back,
      store.high
    ),
    ...Array.from({ length: n }, (_, i) =>
      solidBox('area-' + i, front, ((i + 0.5) * w) / n, area.rail / 2, w / n, area.rail, area.high)
    ),
    ...wings.map(({ row, l, r, to, eaves }, i) => {
      const deep = depthOf(row)((l + r) / 2) - 0.1
      return solidBox('wing-' + i, frame(row), (l + r) / 2, -(deep + to) / 2, r - l, to - deep, eaves)
    }),
  ]
}
export const earlStreetSolids: Solid[] = solids().map((s) => ({ ...s, id: 'earl-street-' + s.id }))

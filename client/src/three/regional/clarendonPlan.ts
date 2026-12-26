import type { Vec2 } from '../../geo'
import { region } from '../../geo/region'
import { frontFrame } from './parkerPlan'
import { bayRing, solidBox, solidLine, solidPost, solidQuad, type Frame, type Solid } from './solidSpans'

// Lines shared by the painters and the route planner for Clarendon Street, the east end
// of Earl Street and Victoria Hall. Distances run from the left end of a mapped front as
// seen from the street, then back from it. This file holds no drawing code, because the
// planner loads it first. Party lines, eaves and ridges follow the 2022 height survey.
export const rows = {
  /** 1 to 19 Clarendon Street, from the north end. */
  east: { id: 'w172298669', edge: 4 },
  /** 23 to 27, from Earl Street. */
  north: { id: 'w171887781', edge: 0 },
  /** 29 to 34, from Victoria Street. */
  middle: { id: 'w171887777', edge: 0 },
  /** 35 to 40, from the south end. */
  south: { id: 'w170821091', edge: 2 },
  /** 25 to 37 Earl Street, from the vet. */
  earl: { id: 'w145162483', edge: 3 },
} as const
export type RowName = keyof typeof rows

const corners = new Map<string, Vec2[]>()
export function points(id: string) {
  let p = corners.get(id)
  if (!p) corners.set(id, (p = region.buildings.find((f) => f.id === id)!.points))
  return p
}
export const frame = (name: RowName): Frame => frontFrame(points(rows[name].id), rows[name].edge)

/** Party lines along the east side: 19, 18 to 14, 13, 12 to 10, 9, then 8 to 1. */
export const eastLines = [
  0, 9.3, 13.95, 18.6, 23.25, 27.9, 32.5, 40, 45.2, 50.4, 55.8, 61, 66.7, 72.3, 78, 83.6, 89.3, 94.9, 100.5,
  106.1,
]
/** Depth of the main range there. The mapped rear wall steps forward behind No. 12. */
export const eastDepth = (u: number) => (u < 40.01 ? 8.53 + 0.013 * u : 7.42 + 0.001 * (u - 42.4))

/** Railed areas before 6 to 19: how far they reach, and the steps up to each door. */
export const area = { rail: 1, high: 1.1, end: 78 }
/** Middle of every door behind the railings, half the width of its steps and its height. */
export const stoops = [
  { at: 4.65, half: 0.72, top: 0.8 },
  { at: 13.2, half: 0.58, top: 0.42 },
  { at: 17.85, half: 0.58, top: 0.42 },
  { at: 22.5, half: 0.58, top: 0.42 },
  { at: 27.15, half: 0.58, top: 0.42 },
  { at: 31.75, half: 0.58, top: 0.42 },
  { at: 33.7, half: 0.75, top: 0.62 },
  { at: 44.3, half: 0.58, top: 0.4 },
  { at: 46.2, half: 0.58, top: 0.4 },
  { at: 54.8, half: 0.58, top: 0.4 },
  { at: 56.95, half: 0.55, top: 0.4 },
  { at: 62.15, half: 0.58, top: 0.36 },
  { at: 67.75, half: 0.58, top: 0.36 },
  { at: 73.35, half: 0.58, top: 0.32 },
]
/** Low railing along the south side of No. 1, in the frame of that wall. */
export const sideRail = { l: 0.1, r: 5.2, out: 0.62, high: 0.95 }
/** Railings between the steps, as [left, right]. */
export const railed: Vec2[] = (() => {
  const cuts = stoops.map(({ at, half }): Vec2 => [at - half, at + half]),
    out: Vec2[] = []
  let from = 0.12
  for (const [l, r] of [...cuts, [area.end, area.end] as Vec2]) {
    if (l - from > 0.35) out.push([from, l])
    from = Math.max(from, r)
  }
  return out
})()

/**
 * Rooms behind the houses. The left and right ends, how far they begin and reach behind the
 * front, then the eaves and, for a pitched roof, the ridge. The map leaves some of them out.
 */
export type Wing = { row: RowName; l: number; r: number; from: number; to: number; eaves: number; ridge?: number }
export const wings: Wing[] = [
  { row: 'east', l: 16, r: 18.4, from: 8.6, to: 11.2, eaves: 3.8, ridge: 4.5 },
  { row: 'east', l: 26, r: 28.3, from: 8.7, to: 10.7, eaves: 4.6, ridge: 5.4 },
  { row: 'east', l: 31, r: 33.9, from: 8.8, to: 11, eaves: 4.8, ridge: 5.6 },
  { row: 'east', l: 40, r: 42.38, from: 7.3, to: 9.06, eaves: 2.85 },
  { row: 'east', l: 45.4, r: 47.7, from: 7.3, to: 11, eaves: 2.85 },
  { row: 'east', l: 56, r: 58.4, from: 7.3, to: 11.3, eaves: 5.3, ridge: 6.1 },
  { row: 'east', l: 65.4, r: 67.8, from: 7.3, to: 10, eaves: 4.6, ridge: 5.4 },
  { row: 'east', l: 71.4, r: 74.4, from: 7.3, to: 11.5, eaves: 4.9, ridge: 5.6 },
  { row: 'east', l: 74.4, r: 81.5, from: 7.3, to: 10.2, eaves: 2.95 },
  { row: 'east', l: 82, r: 85.3, from: 7.3, to: 12, eaves: 4.1, ridge: 4.9 },
  { row: 'east', l: 87.8, r: 95.6, from: 7.3, to: 11, eaves: 2.9 },
  { row: 'east', l: 98.8, r: 103.2, from: 7.3, to: 12.1, eaves: 5.3, ridge: 5.9 },
  // Behind 27 its rear part and 30 Earl Street, then the backs of 26 to 23.
  { row: 'north', l: 5.25, r: 9, from: 7.9, to: 10.9, eaves: 5.2, ridge: 6.1 },
  { row: 'north', l: 9, r: 13.05, from: 7.9, to: 14.85, eaves: 3 },
  // Behind 34 to 29.
  { row: 'middle', l: 7.2, r: 10.2, from: 7, to: 10.45, eaves: 5, ridge: 5.9 },
  { row: 'middle', l: 12.45, r: 15.6, from: 7, to: 10.7, eaves: 5.4, ridge: 6.3 },
  { row: 'middle', l: 15.6, r: 19.9, from: 7.3, to: 12.85, eaves: 5, ridge: 5.9 },
  { row: 'middle', l: 19.9, r: 26.65, from: 7.3, to: 12.85, eaves: 2.95 },
  { row: 'middle', l: 33.62, r: 37.9, from: 7.3, to: 11.7, eaves: 3 },
  // Behind Park Cottage, 39 and the public house.
  { row: 'south', l: 5.3, r: 10.2, from: 7.2, to: 12.98, eaves: 5.75, ridge: 6.4 },
  { row: 'south', l: 10.2, r: 17, from: 7.2, to: 12.9, eaves: 5.3, ridge: 6.2 },
  { row: 'south', l: 20.4, r: 27.8, from: 6.5, to: 12.42, eaves: 5.2, ridge: 6 },
]

/** 28 Clarendon Street: the ground floor is cut back below the oversailing corner. */
export const vet = { id: 'w145162489', cut: 0.95, proud: 0.07, low: 2.72 }

/** Bays of Park Cottage, with half their width at the wall and in front. */
export const bays = [2.15, 7.05].map((at) => ({ at, half: 1.12, front: 0.66, out: 0.62 }))
/** Lean-to south of Park Cottage behind its iron gates. */
export const leanTo = { l: -2.5, r: 0.02, near: -0.75, far: -6.6, low: 2.25, high: 3.55 }
/** Brick piers with the gates between them, then the wall up to the next house. */
export const gates = { inner: -2.98, outer: -5.75, size: 0.46, high: 2.05, wall: -7.7, at: -0.24 }

export const hall = { id: 'w145168165', front: 1, side: 0, eaves: 7.15, ridge: 9.55 }
/** Painted wall of the yard between the public house and the hall, along Victoria Street. */
export const yard = (() => {
  const a = points(rows.south.id)[4],
    b = points(hall.id)[1]
  return { line: [a, b] as [Vec2, Vec2], high: 1.95, deep: 0.23 }
})()

/** Party lines of 25 to 37 Earl Street from the vet, and the depth of every range. */
export const earlLines = [0, 8.8, 17.3, 21.2, 25.35, 29.5, 33.3, 37]
export const earlDepths = [4.6, 9.9, 6.45, 9, 9, 6.45, 6.45, 6.45]

/** The way through beside the vet in that row, and the middle of its pier from the left. */
export const carriage = { l: 3.55, r: 8.15, deep: 1.6, pier: 2.05 }

/** Two flat garages beside the gate of the studio, and the brick wall south of them. */
export const garages = (() => {
  const row = frontFrame(points(rows.east.id), rows.east.edge)
  return { at: row, l: 108.9, r: 114.7, front: -0.5, back: -5.05, high: 2.45, wall: 119.4 }
})()

function solids(): Solid[] {
  const east = frame('east'),
    south = frame('south'),
    side = frontFrame(points(rows.east.id), 5)
  return [
    ...railed.flatMap(([l, r], i) =>
      solidLine('area-' + i, [east(l, area.rail - 0.07), east(r, area.rail - 0.07)], 0.16, area.high)
    ),
    ...solidLine('side', [side(sideRail.l, sideRail.out), side(sideRail.r, sideRail.out)], 0.14, sideRail.high),
    ...stoops.map(({ at, half, top }, i) =>
      solidBox('steps-' + i, east, at, (area.rail + 0.02) / 2, 2 * half, area.rail + 0.02, top)
    ),
    solidLine('area-end', [east(area.end, 0), east(area.end, area.rail - 0.07)], 0.14, area.high)[0],
    solidLine('area-start', [east(0.12, 0), east(0.12, area.rail - 0.07)], 0.14, area.high)[0],
    ...wings.map(({ row, l, r, from, to, eaves }, i) =>
      solidBox('wing-' + i, frame(row), (l + r) / 2, -(from + 0.1 + to) / 2, r - l, to - from - 0.1, eaves)
    ),
    solidPost('carriage-pier', frame('earl')(carriage.l + carriage.pier, -0.2), 0.36, 2.6),
    // The map cuts the rear of two ranges in Earl Street short.
    solidBox('earl-37', frame('earl'), 13.05, -8.1, 8.4, 3.5, 7),
    solidBox('earl-31', frame('earl'), 25.35, -7.7, 8.2, 2.5, 5.2),
    ...bays.map(({ at, half, front, out }, i) => {
      const ring = bayRing(at, { half, front, out }).map(([x, z]) => south(x, -z)) as [Vec2, Vec2, Vec2, Vec2]
      return solidQuad('bay-' + i, ring, 5.6)
    }),
    solidBox(
      'lean-to',
      south,
      (leanTo.l + leanTo.r) / 2,
      (leanTo.near + leanTo.far) / 2,
      leanTo.r - leanTo.l,
      leanTo.near - leanTo.far,
      leanTo.low
    ),
    ...[gates.inner, gates.outer].map((x, i) =>
      solidPost('pier-' + i, south(x, gates.at), gates.size, gates.high)
    ),
    ...solidLine('gates', [south(gates.inner, gates.at), south(gates.outer, gates.at)], 0.1, 1.75),
    ...solidLine('garden', [south(gates.outer, gates.at), south(gates.wall, gates.at)], 0.24, 1.9),
    ...solidLine('yard', yard.line, yard.deep, yard.high),
    ...solidLine(
      'garage-wall',
      [garages.at(garages.r, garages.front - 0.12), garages.at(garages.wall, garages.front - 0.12)],
      0.24,
      1.9
    ),
    solidBox(
      'garages',
      garages.at,
      (garages.l + garages.r) / 2,
      (garages.front + garages.back) / 2,
      garages.r - garages.l,
      garages.front - garages.back,
      garages.high
    ),
  ]
}
export const clarendonSolids: Solid[] = solids().map((s) => ({ ...s, id: 'clarendon-' + s.id }))

/** Both ends of the wall across the corner, on the map. */
export function corner(p: Vec2[], size: number): [Vec2, Vec2] {
  const step = (a: Vec2, b: Vec2): Vec2 => {
    const d = Math.hypot(b[0] - a[0], b[1] - a[1])
    return [a[0] + ((b[0] - a[0]) * size) / d, a[1] + ((b[1] - a[1]) * size) / d]
  }
  return [step(p[2], p[1]), step(p[2], p[3])]
}

/** Outlines for walkers: the cut corner of the vet and the way through beside it. */
export const clarendonRings: [string, Vec2[]][] = (() => {
  const own = points(vet.id),
    row = points(rows.earl.id),
    earl = frame('earl'),
    { l, r, deep } = carriage
  return [
    [vet.id, [...own.slice(0, 2), ...corner(own, vet.cut), ...own.slice(3)]],
    [rows.earl.id, [...row.slice(0, 4), earl(l, 0), earl(l, -deep), earl(r, -deep), earl(r, 0), ...row.slice(4)]],
  ]
})()

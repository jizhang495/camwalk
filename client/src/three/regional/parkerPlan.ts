import type { Vec2 } from '../../geo'
import { region } from '../../geo/region'
import { length, yawOf } from '../roadPlan'
import { frameAt, solidLine, solidPost, type Frame, type Solid } from './solidSpans'

// Fronts, railings and garden walls of Parker Street, in the frame of each
// mapped front: metres from its left end, then metres out from it. The
// painters and the route planner both read them. The sources stand with the
// drawings in parkerTerrace.ts, parkerHouses.ts, eastCourt.ts and parkLodge.ts.
const corners = (id: string) => region.buildings.find((f) => f.id === id)!.points
export function frontFrame(points: Vec2[], edge: number): Frame {
  const a = points[edge]
  return frameAt(a, yawOf(a, points[(edge + 1) % points.length]))
}

/**
 * The map draws the north side straight along the back of the pavement. No 7
 * stands on that line, 7A half a metre behind it, and 8 to 13 behind the
 * railings that follow it. The 2022 height survey shows the same steps.
 */
export const setBack = { passage: 0.5, terrace: 1.15, rail: 0.14 }
/** Width of the canted corner of 7A, which leads back to the front of No 8. */
export const cantedCorner = 1.15
/** Outline of 7A for walkers: its front, its canted corner, then the mapped sides and back. */
export function sevenARing(points: Vec2[]): Vec2[] {
  const at = frontFrame(points, 5),
    w = length(points[5], points[0])
  return [
    at(w, -setBack.terrace),
    ...points.slice(1, 5),
    at(0, -setBack.passage),
    at(w - cantedCorner, -setBack.passage),
  ]
}

/** East Court. Its wall stands back too, but its railings stand out from the line. */
export const court = { id: 'w161131047', edge: 1, wall: 1, rail: 0.45, high: 1.3 }

/** Park Lodge: low wall and piers towards the Piece, hedge, then the street wall. */
export const lodge = {
  id: 'w161131064',
  edge: 4,
  /** Low wall from the south return to the gravel entrance. */
  low: [
    [-2.6, 0.3],
    [-2.6, 4.2],
    [9.7, 4.2],
  ] as Vec2[],
  piers: [
    [9.95, 4.2],
    [12.7, 4.2],
  ] as Vec2[],
  /** Railing between the house and the south return. */
  rail: [
    [-2.6, 0.3],
    [0, -0.3],
  ] as Vec2[],
}
/** The gravel entrance towards Parker’s Piece, from pier to pier. It stands open. */
export const lodgeGate = (() => {
  const at = frontFrame(corners(lodge.id), lodge.edge)
  return lodge.piers.map(([u, v]) => at(u, v)) as [Vec2, Vec2]
})()
// Parker Street runs dead straight here. Distances are along its mapped axis
// from the bend at No 7, then from the southern kerb.
const bend: Vec2 = [617.6, -48.7],
  axis = Math.atan2(48.7 - 13.9, 671.9 - 617.6)
export const kerbPoint = (s: number, out: number): Vec2 => [
  bend[0] + s * Math.cos(axis) - (2.95 + out) * Math.sin(axis),
  bend[1] + s * Math.sin(axis) + (2.95 + out) * Math.cos(axis),
]
/** Hedge on its low wall, from the corner pier back along the street. */
export const hedgeLine = (): Vec2[] => {
  const at = frontFrame(corners(lodge.id), lodge.edge)
  return [at(13, 4.12), kerbPoint(60.4, 1.2), kerbPoint(50.8, 1.08)]
}
/** Two heights of garden wall with a door between them, up to the blind gable. */
export const streetWall = {
  low: [kerbPoint(50.8, 1.02), kerbPoint(40, 0.88)] as Vec2[],
  high: [kerbPoint(40, 0.88), kerbPoint(38.5, 0.86)] as Vec2[],
  door: [kerbPoint(38.5, 0.86), kerbPoint(37.55, 0.85)] as Vec2[],
  rest: [kerbPoint(37.55, 0.85), kerbPoint(27.2, 0.71)] as Vec2[],
}
export const wallHeights = { low: 1.65, high: 2.25, hedge: 2.15, garden: 0.72, pier: 1.75 }

function solids(): Solid[] {
  const at = frontFrame(corners(lodge.id), lodge.edge),
    yaw = yawOf(at(0, 0), at(1, 0)),
    east = frontFrame(corners(court.id), court.edge),
    wide = length(corners(court.id)[1], corners(court.id)[2])
  const map = (line: Vec2[]) => line.map(([u, v]) => at(u, v))
  const { low, high, door, rest } = streetWall
  return [
    ...solidLine('court-rail', [east(0, court.rail), east(wide, court.rail)], 0.2, court.high),
    ...solidLine('lodge-low', map(lodge.low), 0.26, wallHeights.garden),
    ...solidLine('lodge-rail', map(lodge.rail), 0.12, 1.3),
    ...lodge.piers.map((p, i) => solidPost('lodge-pier-' + i, at(...p), 0.5, wallHeights.pier, yaw)),
    ...solidLine('lodge-hedge', hedgeLine(), 0.6, wallHeights.hedge),
    ...solidLine('lodge-wall-low', low, 0.26, wallHeights.low),
    ...solidLine('lodge-wall-high', [high[0], door[0], door[1], rest[1]], 0.26, wallHeights.high),
  ]
}
export const parkerSolids: Solid[] = solids().map((s) => ({ ...s, id: 'parker-' + s.id }))

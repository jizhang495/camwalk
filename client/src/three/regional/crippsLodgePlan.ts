import type { Vec2 } from '../../geo'

// Plan of the porters' lodge at the north corner of the Cripps Building, and of
// the garden wall that runs from there along Merton Court. No drawing code, so
// that navigation can read the covered steps.
//
// The map and the 2022 surface give the outline and one level roof. The original
// lodge in DASH 10 (2014) was wider. A new one came with the works that ended in
// 2015, and Matthew Smith's view over Merton Court shows its court side.
// https://www.rhpartnership.co.uk/projects/cripps-building
// https://www.ukconstructionweek.com/press-release/st-johns-college-cripps-building-cambridge

const origin: Vec2 = [-219.7, -613.3],
  [c, s] = [0.7003, -0.7138]
/** Map direction of U, away from the Cripps Building. V runs towards the forecourt. */
export const lodgeDir: Vec2 = [c, s]
export const lodgeAt = (u: number, v: number): Vec2 => [origin[0] + u * c + v * s, origin[1] + u * s - v * c]

export type Span = [u0: number, u1: number, v0: number, v1: number]
/** Closed rooms. The covered steps lie between the first two and the outer wall. */
export const lodgeRooms: Span[] = [
  [0.1, 6.3, 0, 5.2],
  [6.3, 9, 0, 8.2],
  [9, 12.5, 0, 6.45],
  [12.5, 21.3, -2.05, 3.25],
]
export const lodgeWall: Span = [0.1, 3.9, 7.85, 8.2]
export const lodgeRoof: Span[] = [
  [0, 9, 0, 8.2],
  [9, 12.5, 0, 6.45],
  [12.5, 21.3, -2.05, 3.25],
]
/** Head and foot of the steps from the cloister down to the forecourt. */
export const lodgeSteps: Vec2 = [2.4, 3.6]

const corners = ([a, b, d, e]: Span): Vec2[] => [
  [a, d],
  [b, d],
  [b, e],
  [a, e],
]
export const lodgeRing = (span: Span) => corners(span).map(([u, v]) => lodgeAt(u, v))
export const lodgeWalk: Vec2[] = [
  [-4.6, 6.5],
  [4.9, 6.5],
  [5.1, 10.4],
].map(([u, v]) => lodgeAt(u, v))

/** Garden wall between the forecourt and Merton Court, with a buttress at every bay. */
export const courtWall = { u: 0.35, from: 10.3, to: 50.9, depth: 0.35, top: 2.7, bay: 3.3, buttress: 0.5 }
export const buttresses = Array.from(
  { length: Math.floor((courtWall.to - courtWall.from) / courtWall.bay) },
  (_, i) => courtWall.from + courtWall.bay * (i + 1)
)
/** Flagged terrace below the wall, and the bed at the foot of the wall. */
export const terrace = { from: -6, to: -0.75, v: [10.4, 50.9] as Vec2, bed: [-0.7, 0.15] as Vec2 }
/** Bushes in the bed below the garden wall, by their distance along it. */
export const bushes = [
  { v: 11.4, width: 0.9, height: 0.7 },
  { v: 13.2, width: 1.35, height: 1.15 },
  { v: 18.4, width: 0.8, height: 0.6 },
  { v: 22.6, width: 1.1, height: 0.8 },
  { v: 25.4, width: 1.25, height: 1.05 },
  { v: 29.6, width: 1.9, height: 2 },
  { v: 35.2, width: 1.1, height: 0.8 },
  { v: 41.8, width: 1.4, height: 1.2 },
  { v: 47.5, width: 1, height: 0.8 },
]

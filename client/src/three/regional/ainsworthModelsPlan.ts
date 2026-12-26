import type { Feature, Vec2 } from '../../geo'
import { boundarySpan } from './boundarySpan'
import { before } from './sturtonCornersPlan'

// Everything solid outside the mapped outlines of The Geldart, Rivar House and Chancellors
// Court, and the corner of the pub. Map metres, so that the walk can use them without the models.
type Front = readonly [Vec2, Vec2]
export type Piece = { from: Vec2; to: Vec2; high: number; deep: number }
const piece = (from: Vec2, to: Vec2, high: number, deep: number): Piece => ({ from, to, high, deep })

/** East front of The Geldart on Ainsworth Street, from left to right as seen from the street. */
export const pubFront: Front = [
  [1694.6, 41],
  [1695.7, 34.9],
]
/** North front of Rivar House on Sleaford Street. */
export const rivarFront: Front = [
  [1662.3, 40.1],
  [1653.9, 42.5],
]
/** West front of the high part of Chancellors Court. */
export const courtFront: Front = [
  [1744.1, 212.9],
  [1743, 222.9],
]

/** A point `d` metres from P on the way to Q. Less than nothing lies before P. */
const on = (p: Vec2, q: Vec2, d: number): Vec2 => {
  const t = d / Math.hypot(q[0] - p[0], q[1] - p[1])
  return [p[0] + t * (q[0] - p[0]), p[1] + t * (q[1] - p[1])]
}
const [south, east] = pubFront,
  north: Vec2 = [1695.1, 32.5],
  west: Vec2 = [1681.4, 35.8]
/**
 * The cut corner of the pub. The map cuts it 2.5 m wide. In the photographs it is 1.8 m wide at the
 * door and 1.2 m above it. So the east front runs on past the mapped corner.
 */
export const pubCorner = {
  door: [on(south, east, 7), on(north, west, 0.15)] as [Vec2, Vec2],
  board: [on(south, east, 7.7), on(north, west, -0.1)] as [Vec2, Vec2],
}
export const pubId = 'w67665889'
/** Outline of the ground floor. */
export const pubRing: Vec2[] = [[1683.3, 43.4], south, ...pubCorner.door, west]

/** Low wing south of the pub: corners along the street and behind, in metres from its front. */
export const pubWing: Vec2[] = [
  [-2.6, -0.02],
  [0, -0.02],
  [-1.72, -4.2],
  [-4.32, -4.2],
]
const corner: Vec2 = [-13.72, -1.13]
/** The yard behind it is closed towards Ainsworth Street as far as number 3. */
export const pubGate = piece([-2.6, -0.1], on([-2.6, -0.1], corner, 1.15), 1.95, 0.06)
export const pubWall = piece(on([-2.6, -0.1], corner, 1.15), corner, 1.9, 0.23)

/** Steps, bay and railings before Rivar House, then its side gate and the wall on Rivar Place. */
export const rivar = {
  steps: { x: 6.55, wide: 1.36, deep: 0.78, floor: 0.86 },
  yard: 0.78,
  gate: piece([8.76, 0.02], [9.22, 0.02], 1.5, 0.05),
  pier: piece([9.36, 0.02], [9.36, 0.9], 1.62, 0.28),
  wall: piece([9.36, 0.02], [9.33, -10.3], 1.5, 0.23),
}

/** Shrubs before Chancellors Court, as low hedges in front of the walls. */
export const courtBeds = [piece([2.7, 0.85], [9.8, 0.85], 0.9, 1.1), piece([-7.5, -2.5], [-3, -2.5], 0.9, 1)]

const solids: [string, Front, Piece[]][] = [
  ['pub', pubFront, [pubGate, pubWall]],
  [
    'rivar',
    rivarFront,
    [
      // Nobody walks between the railings and the house.
      piece([0, rivar.yard / 2], [8.74, rivar.yard / 2], 1.05, rivar.yard),
      piece([8.74, rivar.yard], [9.24, rivar.yard], 0.6, 0.2),
      rivar.gate,
      rivar.pier,
      rivar.wall,
    ],
  ],
  ['court', courtFront, courtBeds],
]
export const ainsworthEdges: (Feature & { height: number })[] = [
  ...solids.flatMap(([name, front, pieces]) =>
    pieces.map(({ from, to, high, deep }, i) => ({
      ...boundarySpan(before(front, from), before(front, to), deep),
      id: `ainsworth-${name}-${i}`,
      height: high,
    }))
  ),
  { id: 'ainsworth-pub-wing', tags: {}, points: pubWing.map((p) => before(pubFront, p)), height: 3 },
]

/** 101 to 95 Ainsworth Street. The row ends 3.9 m before the south end of its outline, where a garden lies open. */
export const southRowId = 'w37800282'
export const southRowRing: Vec2[] = [
  [1664.48, 284.42],
  [1666.4, 265],
  [1660.1, 264.3],
  [1658.01, 283.67],
]

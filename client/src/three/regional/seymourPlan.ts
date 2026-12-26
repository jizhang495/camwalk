import type { Vec2 } from '../../geo'
import { frameAt, solidBox, type Solid } from './solidSpans'
import type { Front } from './romseyLandmarksPlan'

// Brook House, Brookfields Health Centre and the former hospice behind it: where their walls
// stand. In each frame U runs along one mapped wall from left to right as seen from outside and D
// into the building, in metres. The map traces the edges of the roofs, so the walls stand a little
// inside it. This file holds no drawing code, because the route planner loads it.
const front = ([x, z]: Vec2, [u, v]: Vec2): Front => ({ origin: [x, z], yaw: Math.atan2(z - v, u - x) })
export const place = ({ origin, yaw }: Front, [u, d]: Vec2): Vec2 => frameAt(origin, yaw)(u, -d)
const placed = (f: Front, ring: Vec2[]) => ring.map((p) => place(f, p))

/** Brook House along its south edge, from the west corner. */
export const brook = front([2535.8, 601.5], [2560.8, 597.1])
/** The health centre along its south edge, from the west corner. */
export const health = front([2516.8, 787.1], [2536.1, 792.1])
/** Arthur Rank House and the Bernard Reiss Centre along the south edge of the hospice. */
export const hospice = front([2467.6, 675.6], [2488.2, 679.9])
/** The office block along its east side, from the south corner. */
export const office = front([2479.4, 750.3], [2487.4, 734.1])

/** The three wings of Brook House with their ridges, and the canted bay of the east wing. */
export const wings = {
  south: { u: [14.75, 23.55] as Vec2, d: [6.2, 19.65] as Vec2 },
  east: { u: [13.4, 55.4] as Vec2, d: [19.65, 27.95] as Vec2 },
  north: { u: [18.2, 26.6] as Vec2, d: [27.95, 47.2] as Vec2 },
}
export const low = { glass: 13.2, veranda: 25.2, rear: 50.4 }
export const bay = { u: 50.95, half: 1.85, front: 1.25, out: 0.75 }
export const brookRing: Vec2[] = [
  [0.3, 0.3],
  [low.veranda - 0.1, 0.3],
  [low.veranda - 0.1, 6.2],
  [low.veranda, 6.2],
  [low.veranda, low.glass],
  [wings.south.u[1], low.glass],
  [wings.south.u[1], wings.east.d[0]],
  [bay.u - bay.half, wings.east.d[0]],
  [bay.u - bay.front, wings.east.d[0] - bay.out],
  [bay.u + bay.front, wings.east.d[0] - bay.out],
  [bay.u + bay.half, wings.east.d[0]],
  [wings.east.u[1], wings.east.d[0]],
  [wings.east.u[1], wings.east.d[1]],
  [wings.north.u[1], wings.east.d[1]],
  [wings.north.u[1], low.rear],
  [wings.north.u[0], low.rear],
  [wings.north.u[0], 32.4],
  [13.4, 32.4],
  [13.4, 28.7],
  [6.45, 28.7],
  [6.45, 21.4],
  [9.95, 21.4],
  [9.95, 13.75],
  [4.35, 13.75],
  [4.35, 5.9],
  [0.3, 5.9],
]

/** Distance from the edge of the roof to the walls of the low buildings. */
export const inset = 0.3
const i = inset
export const healthRing: Vec2[] = [
  [i, 38.77 + i],
  [i, i],
  [19.9 - i, i],
  [19.9 - i, 22.2 + i],
  [25.22 - i, 22.2 + i],
  [25.22 - i, 41.84 - i],
  [5.92 - i, 41.84 - i],
  [5.92 - i, 55.65 - i],
  [i - 10.2, 55.65 - i],
  [i - 10.2, 38.77 + i],
]
export const hospiceRing: Vec2[] = [
  [21 + i, i],
  [21 + i, i - 5.5],
  [29.08 - i, i - 5.5],
  [29.08 - i, 26.49 + i],
  [35.32 - i, 26.49 + i],
  [35.32 - i, 34.95 - i],
  [29.8 - i, 34.95 - i],
  [29.8 - i, 38.31 - i],
  [21.13 + i, 38.31 - i],
  [21.13 + i, 35.07 - i],
  [0.08 + i, 35.07 - i],
  [i, i],
]
/** Garden court of the hospice. */
export const courtRing: Vec2[] = [
  [15.65, 8.25],
  [20.76, 8.25],
  [20.76, 10.15],
  [19.33, 10.15],
  [19.33, 24.28],
  [20.76, 24.28],
  [20.76, 26.3],
  [15.95, 26.3],
]
export const reiss = { u: [-2.2, 20.35, 30.15] as const, d: [-26.7, -18.9, -7.7] as const }
export const reissRing: Vec2[] = [
  [reiss.u[1] + i, reiss.d[1] + i],
  [reiss.u[1] + i, reiss.d[0] + i],
  [reiss.u[2] - i, reiss.d[0] + i],
  [reiss.u[2] - i, -8.15 - i],
  [reiss.u[1] + i, reiss.d[2] - i],
  [reiss.u[0] + i, reiss.d[2] - i],
  [reiss.u[0] + i, reiss.d[1] + i],
]
/** Covered way between the hospice and its extension. */
export const link = { u: [6.75, 8.65] as Vec2, d: [-8.1, 0.4] as Vec2 }
export const officeSize = { w: 18.08, d: 7.2 }
export const officeRing: Vec2[] = [
  [i, i],
  [officeSize.w - i, i],
  [officeSize.w - i, officeSize.d - i],
  [i, officeSize.d - i],
]

/** Collision outlines that follow the drawn walls. */
export const seymourRings: [id: string, ring: Vec2[]][] = [
  ['w133619933', placed(brook, brookRing)],
  ['w132833291', placed(health, healthRing)],
  ['w134014619', placed(hospice, hospiceRing)],
  ['w134014616', placed(hospice, reissRing)],
  ['w134015966', placed(office, officeRing)],
]
const healthAt = (u: number, v: number) => place(health, [u, -v])
/** Air unit in its cage beside the dental department: middle, depth, length and height. */
export const airUnit = { u: 6, d: 46.6, w: 0.64, long: 1.08, high: 0.98 }
const hospiceAt = (u: number, v: number) => place(hospice, [u, -v])
export const seymourSolids: Solid[] = [
  solidBox('health-air-unit', healthAt, airUnit.u, -airUnit.d, airUnit.w, airUnit.long, airUnit.high),
  solidBox(
    'hospice-link',
    hospiceAt,
    (link.u[0] + link.u[1]) / 2,
    -(link.d[0] + link.d[1]) / 2,
    link.u[1] - link.u[0],
    link.d[1] - link.d[0],
    2.6
  ),
]

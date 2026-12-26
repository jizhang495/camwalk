import type { Vec2 } from '../../geo'
import { region } from '../../geo/region'
import { axes } from './quaysidePlan'

// Plan of the new building of St Matthew's Primary School between East Road,
// Caroline Place and Broad Street. The mapped outline is up to two metres out
// and takes in half of the canopy, so the walls follow the Environment Agency
// survey of 2019, moved by the metre that it lies east of the map here.
// Nothing in this file draws anything, so that navigation can read it.
export const schoolId = 'w200575098'
const p = region.buildings.find((b) => b.id === schoolId)?.points ?? []
// A resurvey of the map must not move the walls before this plan follows it.
export const known = p.length === 17
const at = (i: number, x: number, z: number): Vec2 => (known ? p[i] : [x, z])

/** S along the front to East Road from its north-east end, D into the building. */
export const west = axes(at(15, 1115.3, -80.7), at(16, 1096.6, -49.7))
/** S along the south side of the wing to the east, D into the building. */
export const north = axes(at(3, 1145.3, -64.1), at(4, 1155.5, -60.3))

type Line = [Vec2, Vec2]
function meet([a, b]: Line, [c, d]: Line): Vec2 {
  const [u, v, s, t] = [b[0] - a[0], b[1] - a[1], d[0] - c[0], d[1] - c[1]]
  const n = ((c[0] - a[0]) * t - (c[1] - a[1]) * s) / (u * t - v * s)
  return [a[0] + n * u, a[1] + n * v]
}
const westAt = (d: number): Line => [west.map([0, d]), west.map([9, d])]
const northAt = (d: number): Line => [north.map([0, d]), north.map([9, d])]

/** Depths of the walls, the canopy and its edge. */
export const long = 36.2,
  deep = 15.4,
  edge = 19,
  front = 2.1,
  lip = -1.5
export const court = meet(westAt(deep), northAt(front))
const outer = meet(westAt(edge), northAt(lip))
const back = meet(westAt(4.4), northAt(14)),
  shoulder = meet(westAt(0), northAt(14))

/** Three storeys, round from the corner nearest to Broad Street. */
export const tall: Vec2[] = [
  west.map([long, deep]),
  court,
  north.map([-7.6, front]),
  north.map([-7.6, 6]),
  north.map([-0.3, 6]),
  north.map([-0.3, 17.5]),
  north.map([-14.5, 17.5]),
  north.map([-14.5, 14]),
  back,
  west.map([0, 4.4]),
  west.map([0, 0]),
  west.map([long, 0]),
]
/** Two storeys at the corner of East Road and at the east end. */
export const corner: Vec2[] = [west.map([0, 0]), west.map([0, 4.4]), back, shoulder]
export const hall: Vec2[] = [
  north.map([-0.3, 16.3]),
  north.map([-0.3, -2.1]),
  north.map([10.4, -2.1]),
  north.map([10.4, 16.3]),
]
/** One storey round the hall, towards Caroline Place. */
export const low: Vec2[] = [
  north.map([10.4, 16.3]),
  north.map([10.4, -1.4]),
  north.map([16.1, -1.4]),
  north.map([16.1, 13.2]),
  north.map([22.5, 13.2]),
  north.map([22.5, 17.5]),
  north.map([16.1, 17.5]),
  north.map([16.1, 21.7]),
  north.map([-5, 21.7]),
  north.map([-5, 17.5]),
  north.map([-0.3, 17.5]),
  north.map([-0.3, 16.3]),
]
/** Gabled annexe on the side of Caroline Place, which the map leaves out. */
export const annexe = { l: -24.6, r: -18.2, near: 14, far: 23.3, eaves: 4.3, ridge: 6.85 }

/** What stops a walker: all of these walls in one ring. The canopy stays open. */
export const schoolRing: Vec2[] = [
  ...tall.slice(0, 5),
  hall[1],
  hall[2],
  ...low.slice(1, 10),
  tall[6],
  tall[7],
  north.map([annexe.r, annexe.near]),
  north.map([annexe.r, annexe.far]),
  north.map([annexe.l, annexe.far]),
  north.map([annexe.l, annexe.near]),
  shoulder,
  tall[11],
]

const curve = (t: number): Vec2 => {
  // The white edge swings round the corner of the court.
  const a = west.map([west.local(outer)[0] + 2.4, edge]),
    b = north.map([north.local(outer)[0] + 2.4, lip])
  return [0, 1].map((i) => (1 - t) ** 2 * a[i] + 2 * t * (1 - t) * outer[i] + t * t * b[i]) as Vec2
}
/** Outer edge of the canopy from the west to the hall. */
export const canopyEdge: Vec2[] = [
  west.map([35.6, edge]),
  ...[0, 0.25, 0.5, 0.75, 1].map(curve),
  north.map([-0.32, lip]),
]
/** Where it meets the walls, point for point with the edge. */
export const canopyBack: Vec2[] = [
  west.map([35.6, deep]),
  west.map([west.local(court)[0] + 1.4, deep]),
  west.map([west.local(court)[0] + 0.5, deep]),
  court,
  north.map([north.local(court)[0] + 0.5, front]),
  north.map([north.local(court)[0] + 1.4, front]),
  north.map([-0.32, front]),
]
export const posts: Vec2[] = [
  ...Array.from({ length: 9 }, (_, i) => west.map([34.9 - i * 3.45, edge - 0.18])),
  ...[-15.6, -12.6, -9.6, -6.6, -3.6, -0.7].map((s) => north.map([s, lip + 0.18])),
]

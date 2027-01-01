import { terrainHeight } from '@camwalk/shared'
import type { Vec2 } from '../../geo'
import { plot, type Floor } from './placeFloors'
import { bayRing, solidLine, solidQuad, type Solid } from './solidSpans'

// Newnham Terrace: the lines of its eight houses, the steps to the front doors and the
// raised gardens between them. Party walls follow the mapped steps and photographs.
const north: Vec2 = [-283.5, 405.3],
  bend: Vec2 = [-269.5, 447.3],
  south: Vec2 = [-262, 465.8]
/** Outline of w138164882 behind the front, from the south gable to the north end. */
export const rear: Vec2[] = [
  [-253, 461.9],
  [-262.6, 439.2],
  [-264.1, 434.5],
  [-262.1, 433.8],
  [-264.2, 428.2],
  [-266.1, 428.8],
  [-272.6, 408.9],
  [-271.3, 408.4],
  [-271.1, 407.3],
  [-272, 405],
  [-273.3, 404.7],
  [-274.3, 404.9],
  [-275, 402.9],
]
const gap = ([x, z]: Vec2, [u, v]: Vec2) => Math.hypot(u - x, v - z)
/** Where the front bends slightly, between nos. 9 and 10. */
export const bendAt = gap(north, bend)
export const frontLong = bendAt + gap(bend, south)
/** A place s metres along the front from the north corner and `out` metres before it. */
export function spot(s: number, out = 0): Vec2 {
  const [a, b, t] = s <= bendAt ? [north, bend, s] : [bend, south, s - bendAt],
    l = gap(a, b),
    [u, v] = [(b[0] - a[0]) / l, (b[1] - a[1]) / l]
  return [a[0] + u * t - v * out, a[1] + v * t + u * out]
}

// The outline behind the additions, which stand in front of the rear wall.
const back = [rear[0], rear[1], rear[2], rear[5], rear[6], rear[11], rear[12]]
/** Rear end of a party wall which starts s metres along the front. */
export function rearSpot(s: number): Vec2 {
  if (s <= 0) return rear[12]
  if (s >= frontLong) return rear[0]
  const [x, z] = spot(s),
    [p, q] = spot(s, -1),
    [u, v] = [p - x, q - z]
  for (let i = 1; i < back.length; i++) {
    const [a, b] = [back[i - 1], back[i]],
      [e, f] = [b[0] - a[0], b[1] - a[1]]
    const t = ((x - a[0]) * v - (z - a[1]) * u) / (e * v - f * u)
    if (t >= -0.001 && t <= 1.001) return [a[0] + e * t, a[1] + f * t]
  }
  return rear[0]
}
/** Party walls of no. 11, the only house with four storeys. */
export const seven: [from: number, to: number] = [50.4, 57.6]
export const behindSeven: [Vec2, Vec2] = [rearSpot(seven[1]), rearSpot(seven[0])]
/** Metres along the river side of no. 11 from its south party wall, and out from the wall. */
export function onRiver(t: number, out: number): Vec2 {
  const [a, b] = behindSeven,
    l = gap(a, b),
    [u, v] = [(b[0] - a[0]) / l, (b[1] - a[1]) / l]
  return [a[0] + u * t - v * out, a[1] + v * t + u * out]
}
/** Canted bay on three floors, from the middle of that wall. */
export const riverBay = { x: -1.7, half: 1.12, front: 0.66, out: 0.72 }
/** Porch beside it, along the same wall. */
export const porch: Vec2[] = [
  [4.55, 0],
  [4.55, 1.25],
  [6.55, 1.25],
  [6.55, 0],
]

/** Levels in metres over the foundation. */
export const threshold = 1.6
export const flight = { half: 0.65, landing: 0.5, run: 2.2, risers: 8 }
/** Middle of each front door, nos. 1 to 4 and 9 to 12, at the mapped flights w143469286, 291, 283, 281, 273, 282, 287 and 290. */
export const doors = [0.87, 7.66, 14.28, 21.15, 28.1, 45.15, 52, 58.5]

// The same middle height of the corners as in foundations.ts, which loads much more.
const heights = [north, bend, south, ...rear].map((p) => terrainHeight(...p)).sort((a, b) => a - b)
export const terraceLevel = (heights[7] + heights[8]) / 2

const stairs = flight.landing + flight.run
export const terraceFloors: Floor[] = doors.flatMap((s, i) => {
  // A name outside the map leaves the drawing of treads and rails to the terrace.
  const way = 'newnham-terrace-steps-' + (i + 1)
  const side: Vec2 = [-s - flight.half, -s + flight.half],
    toMap = ([u, v]: Vec2) => spot(-u, v),
    top = terraceLevel + threshold,
    foot = terrainHeight(...spot(s, stairs)) + 0.03
  return [
    plot(toMap, way, side, [0, flight.landing], top, 'ns'),
    plot(toMap, way, side, [flight.landing, stairs], (_, v) => (v === flight.landing ? top : foot), 'ns'),
  ]
})

// The garden walls stand at the back of the pavement, 6.12 m from the mapped line of the road.
const road: [Vec2, Vec2] = [
  [-297, 406.6],
  [-269, 478.7],
]
export const wallThick = 0.24
export function wallOut(s: number) {
  const [[a, b], [c, d]] = road,
    [x, z] = spot(s)
  return ((x - a) * (d - b) - (z - b) * (c - a)) / gap(...road) - 6.12
}
export const wallHigh = 0.75
// The low red door is set into the narrower of the two bays at No. 9.
export const gardenPath = { s: 36.34, half: 0.69, depth: 0.82 }
/** Raised beds between the paths to the doors. */
const plots: [from: number, to: number][] = doors.map((s, i) => [
  s + flight.half,
  doors[i + 1] ? doors[i + 1] - flight.half : frontLong - 0.1,
])
// Keep the other seven garden indices. The part south of the passage
// comes last so that the mapped stair flights keep the same neighbours.
const [l, r] = plots[4]
export const beds: [number, number][] = [
  ...plots.slice(0, 4),
  [l, gardenPath.s - gardenPath.half],
  ...plots.slice(5),
  [gardenPath.s + gardenPath.half, r],
]
/** Railing of the basement windows, and the bed behind it. */
export const areaOut = 1.2
export const bedHigh = 0.35
/** Wall beside the steps of no. 1. */
export const sideWall = { s: -0.12, low: 2.35, high: 3.1 }

type Corners = [Vec2, Vec2, Vec2, Vec2]
export const newnhamTerraceEdges: Solid[] = [
  ...beds.map(([l, r], i) => {
    const out = wallThick / 2
    return solidQuad(
      'newnham-terrace-bed-' + i,
      [spot(l, 0), spot(r, 0), spot(r, wallOut(r) + out), spot(l, wallOut(l) + out)],
      1.1
    )
  }),
  solidQuad(
    'newnham-terrace-garden-door',
    [
      spot(gardenPath.s - gardenPath.half),
      spot(gardenPath.s + gardenPath.half),
      spot(gardenPath.s + gardenPath.half, gardenPath.depth),
      spot(gardenPath.s - gardenPath.half, gardenPath.depth),
    ],
    2.1
  ),
  ...solidLine(
    'newnham-terrace-side',
    [spot(sideWall.s, 0), spot(sideWall.s, wallOut(0) + wallThick / 2)],
    wallThick,
    sideWall.low
  ),
  solidQuad('newnham-terrace-porch', porch.map(([t, out]) => onRiver(t, out)) as Corners, 5),
  solidQuad(
    'newnham-terrace-bay',
    bayRing(gap(...behindSeven) / 2 + riverBay.x, riverBay).map(([t, v]) => onRiver(t, -v)) as Corners,
    10
  ),
]

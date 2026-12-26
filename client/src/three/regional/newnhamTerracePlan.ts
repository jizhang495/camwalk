import { terrainHeight } from '@camwalk/shared'
import type { Vec2 } from '../../geo'
import { plot, type Floor } from './placeFloors'
import { solidLine, solidQuad, type Solid } from './solidSpans'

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
/** Where the front bends slightly, between nos. 5 and 6. */
export const bendAt = gap(north, bend)
export const frontLong = bendAt + gap(bend, south)
/** A place s metres along the front from the north corner and `out` metres before it. */
export function spot(s: number, out = 0): Vec2 {
  const [a, b, t] = s <= bendAt ? [north, bend, s] : [bend, south, s - bendAt],
    l = gap(a, b),
    [u, v] = [(b[0] - a[0]) / l, (b[1] - a[1]) / l]
  return [a[0] + u * t - v * out, a[1] + v * t + u * out]
}

/** Levels in metres over the foundation. */
export const threshold = 1.6
export const flight = { half: 0.65, landing: 0.5, run: 2.2, risers: 8 }
/** Mapped flights and the middle of each front door, nos. 1 to 8. */
export const doors: [way: string, s: number][] = [
  ['w143469286', 0.87],
  ['w143469291', 7.66],
  ['w143469283', 14.28],
  ['w143469281', 21.15],
  ['w143469273', 28.1],
  ['w143469282', 45.15],
  ['w143469287', 52],
  ['w143469290', 58.5],
]

// The same middle height of the corners as in foundations.ts, which loads much more.
const heights = [north, bend, south, ...rear].map((p) => terrainHeight(...p)).sort((a, b) => a - b)
export const terraceLevel = (heights[7] + heights[8]) / 2

const stairs = flight.landing + flight.run
export const terraceFloors: Floor[] = doors.flatMap(([way, s]) => {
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
/** Raised beds between the paths to the doors. */
export const beds: [from: number, to: number][] = doors.map(([, s], i) => [
  s + flight.half,
  doors[i + 1] ? doors[i + 1][1] - flight.half : frontLong - 0.1,
])
/** Railing of the basement windows, and the bed behind it. */
export const areaOut = 1.2
export const bedHigh = 0.35
/** Wall beside the steps of no. 1. */
export const sideWall = { s: -0.12, low: 2.35, high: 3.1 }

export const newnhamTerraceEdges: Solid[] = [
  ...beds.map(([l, r], i) => {
    const out = wallThick / 2
    return solidQuad(
      'newnham-terrace-bed-' + i,
      [spot(l, 0), spot(r, 0), spot(r, wallOut(r) + out), spot(l, wallOut(l) + out)],
      1.1
    )
  }),
  ...solidLine(
    'newnham-terrace-side',
    [spot(sideWall.s, 0), spot(sideWall.s, wallOut(0) + wallThick / 2)],
    wallThick,
    sideWall.low
  ),
]

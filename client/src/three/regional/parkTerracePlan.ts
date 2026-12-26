import type { Vec2 } from '../../geo'
import { frameAt, solidLine, solidPost, type Solid } from './solidSpans'

// Front gardens of 5 to 16 Park Street: the wall along the pavement with its openings, piers and
// gates, the hedges behind it, a conifer and a few shrubs. parkTerrace.ts draws them, and walkers
// and routes go round them. This file holds no drawing code, because the route planner loads it
// first. The houses themselves are data in streets/w27421491.ts.
//
// Seen in https://www.geograph.org.uk/photo/5377182 (14 January 2017), 5593764 (10 June 2017),
// 5626818 (14 December 2017) and 6384849 (6 February 2020). Nothing here was measured. The mapped
// axis of the street runs about 3 m too far east, so the gardens are a little shorter than the real ones.
export const parkWay = 'w27421491'

/** North and south end of each front, and the middle of the front door from the north end. */
export const fronts: { no: number; n: Vec2; s: Vec2; door: number; gate?: boolean }[] = [
  { no: 5, n: [180.2, -546.3], s: [182.3, -541.1], door: 4.6 },
  { no: 6, n: [178.1, -551.5], s: [180.2, -546.3], door: 1 },
  { no: 7, n: [176, -556.6], s: [178.1, -551.5], door: 1 },
  { no: 8, n: [173.9, -561.8], s: [176, -556.6], door: 1, gate: true },
  { no: 9, n: [171.8, -567], s: [173.9, -561.8], door: 1 },
  { no: 10, n: [169.7, -572.2], s: [171.8, -567], door: 1, gate: true },
  { no: 11, n: [167.6, -577.4], s: [169.7, -572.2], door: 1, gate: true },
  { no: 12, n: [165.5, -582.6], s: [167.6, -577.4], door: 0.95, gate: true },
  { no: 13, n: [163.4, -587.8], s: [165.5, -582.6], door: 3.75 },
  { no: 14, n: [161.4, -593], s: [163.4, -587.8], door: 4.6, gate: true },
  { no: 15, n: [159.1, -598.4], s: [161.4, -593], door: 5 },
  { no: 16, n: [156.9, -603.9], s: [159.1, -598.4], door: 3.95, gate: true },
]
/** Points of a house: `u` runs along its front from the north, `v` out to the street. */
export function houseAt(no: number) {
  const { n, s } = fronts.find((f) => f.no === no)!
  const yaw = Math.atan2(-(s[1] - n[1]), s[0] - n[0])
  return { at: frameAt(n, yaw), yaw, wide: Math.hypot(s[0] - n[0], s[1] - n[1]) }
}

/** The wall from the tall one beside Little Trinity up to Lower Park Street, in the middle of its bricks. */
export const wallLine: Vec2[] = [
  [175.3, -539.35],
  [168.87, -551.45],
  [165.03, -559.76],
  [157.28, -579.93],
  [153.4, -590.2],
  [150.5, -602.3],
  [147.5, -622],
]
/** Back edge of the drawn pavement, from the same end. */
export const pavement: Vec2[] = [
  [173.6, -538.55],
  [167.15, -550.64],
  [163.36, -559.08],
  [155.76, -579.41],
  [152.55, -589.95],
  [149.72, -602.13],
  [146.55, -622.1],
]
export const wall = { d: 0.23, h: 1.1, pier: 0.42, pierHigh: 1.4 }

const length = (a: Vec2, b: Vec2) => Math.hypot(b[0] - a[0], b[1] - a[1])
const runs = wallLine.slice(1).reduce((sum, p, i) => [...sum, sum[i] + length(wallLine[i], p)], [0])
export const wallEnd = runs.at(-1)!
/** Point of the wall line at a distance from its south end. */
export function onWall(s: number): Vec2 {
  let i = 0
  while (i < runs.length - 2 && s > runs[i + 1]) i++
  const t = (s - runs[i]) / (runs[i + 1] - runs[i]),
    [a, b] = [wallLine[i], wallLine[i + 1]]
  return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]
}
/** Where a straight line from p towards q meets the wall. */
function meets(p: Vec2, q: Vec2) {
  const [dx, dz] = [q[0] - p[0], q[1] - p[1]]
  for (let i = 1; i < wallLine.length; i++) {
    const [a, b] = [wallLine[i - 1], wallLine[i]]
    const side = (r: Vec2) => dx * (r[1] - p[1]) - dz * (r[0] - p[0])
    const [m, n] = [side(a), side(b)]
    if (m > 0 !== n > 0) return runs[i - 1] + ((runs[i] - runs[i - 1]) * m) / (m - n)
  }
  throw new Error('No wall in front of the door')
}
const doorway = (no: number) => {
  const { at } = houseAt(no),
    { door } = fronts.find((f) => f.no === no)!
  return meets(at(door, 0), at(door, 10))
}
/**
 * The private footway w1383797169 comes through the garden of 12 and 13. Its opening takes in the path to 13.
 */
const footway = meets([165.4, -583.5], [151.6, -578])

const half = 0.68
/** Openings from south to north. Those of 11 to 16 stand between piers. One pier parts 12 from 13. */
export const gaps = fronts
  .map(({ no, gate }) => {
    const s = doorway(no)
    return no === 13
      ? { no, from: footway - 0.84, to: s + 0.7, gate: false }
      : { no, from: s - half, to: s + (no === 12 ? 0.54 : half), gate: !!gate }
  })
  .sort((a, b) => a.from - b.from)

export type Stretch = { from: number; to: number; no: number; piers: [boolean, boolean]; hedge?: boolean }
/** Lengths of wall between the openings. `no` is the opening at the north end, or 17 at the end of the wall. */
export const stretches: Stretch[] = []
{
  let from = 0,
    before = 0
  for (const { no, from: a, to: b } of [...gaps, { no: 17, from: wallEnd, to: wallEnd }]) {
    if (a > from) stretches.push({ from, to: a, no, piers: [before >= 11, no >= 11], hedge: no === 12 })
    from = b
    before = no
  }
}
/** Clipped hedges behind the wall, by the opening at its north end, and their height. */
export const hedges: { no: number; high: number }[] = [
  { no: 14, high: 1.62 },
  { no: 15, high: 1.55 },
  { no: 16, high: 1.5 },
]

/** The dark conifer at the front of 11, 12.5 m high in the 2022 height survey. */
export const conifer = { at: houseAt(11).at(2.75, 7.35), h: 12.4, r: 2.9, girth: 0.24 }
/** Shrubs at the walls of the houses: house, place along the front, distance from it, width and height. */
export const shrubs: [no: number, u: number, v: number, wide: number, high: number][] = [
  [6, 2.35, 0.75, 1.1, 1.25],
  [7, 5.05, 0.8, 1.5, 1.35],
  [8, 2.5, 0.8, 1.3, 1.3],
  [8, 5.05, 0.75, 1.1, 1.05],
  [9, 2.35, 0.7, 0.9, 0.9],
  [10, 5.1, 0.7, 1, 0.95],
]

const cut = (s: Stretch) => {
  // Bends of the line inside a stretch are corners of the wall as well.
  const bends = runs.filter((r) => r > s.from + 0.05 && r < s.to - 0.05)
  return [s.from, ...bends, s.to].map(onWall)
}
/** Corners of one stretch of wall. */
export const wallPoints = cut
/** The same line moved towards the houses. */
export function behind(points: Vec2[], d: number): Vec2[] {
  return points.map(([x, z], i) => {
    const a = points[Math.max(0, i - 1)],
      b = points[Math.min(points.length - 1, i + 1)],
      l = length(a, b)
    return [x - ((b[1] - a[1]) * d) / l, z + ((b[0] - a[0]) * d) / l]
  })
}

/** An open leaf stands back from the wall at the south side of its opening. */
export const leaf = 1.02
export const leaves = gaps
  .filter((g) => g.gate)
  .map(({ no, from }) => {
    const hinge = onWall(from + 0.03),
      [far] = behind([hinge, onWall(from + 0.6)], leaf)
    return { no, hinge, far }
  })

export const parkTerraceEdges: Solid[] = [
  ...stretches.flatMap((s, i) => solidLine('wall-' + i, cut(s), wall.d, s.hedge ? 1.5 : wall.h)),
  ...stretches.flatMap((s, i) =>
    s.piers.flatMap((pier, end) =>
      pier
        ? [solidPost(`pier-${i}-${end}`, onWall(end ? s.to - 0.21 : s.from + 0.21), wall.pier, wall.pierHigh)]
        : []
    )
  ),
  ...hedges.flatMap(({ no, high }) =>
    solidLine('hedge-' + no, behind(cut(stretches.find((s) => s.no === no)!), 0.42), 0.5, high)
  ),
  ...leaves.flatMap(({ no, hinge, far }) => solidLine('gate-' + no, [hinge, far], 0.05, 1.05)),
  solidPost('conifer', conifer.at, 2 * conifer.girth, 3),
  ...shrubs.map(([no, u, v, wide, high], i) => {
    const { at, yaw } = houseAt(no)
    return solidPost('shrub-' + i, at(u, v), 0.62 * wide, high, yaw)
  }),
].map((s) => ({ ...s, id: 'park-terrace-' + s.id }))

import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'

// Thoday Street from St Philip's Road to Mill Road: kerbs, bays and parked cars, lamps,
// the two trees at the crossing and the boards between the homes. ../thodaySouth.ts
// draws them, and streets/w143755564.ts has the homes with the telegraph poles.
//
// The fronts of 13 to 39 stand only 3.7 to 4.1 m from the mapped line, so the west kerb
// follows them with a pavement of 1.35 m. The east kerb follows 8 to 18 in the same way.
const points: Vec2[] = [
  [2019.8, 551.5],
  [2004.5, 590.1],
  [1962.5, 699.9],
  [1945.4, 742.5],
]
const reaches = points.slice(1).map((b, i) => Math.hypot(b[0] - points[i][0], b[1] - points[i][1]))
/** Metres from St Philip's Road and to the right of the mapped line, which is the west side. */
export function on(s: number, r: number): { at: Vec2; along: Vec2 } {
  let i = 0
  while (i < reaches.length - 1 && s > reaches[i]) s -= reaches[i++]
  const [x, z] = points[i],
    d = reaches[i],
    dx = (points[i + 1][0] - x) / d,
    dz = (points[i + 1][1] - z) / d
  return { at: [x + dx * s - dz * r, z + dz * s + dx * r], along: [dx, dz] }
}

/** Distance from St Philip's Road, then the kerb and the back of the pavement from the mapped line. */
export type Edge = [s: number, kerb: number, back: number][]
export const west: Edge = [
  [0, 2.95, 4.43],
  [1.6, 2.5, 3.9],
  [3.4, 2.36, 3.73],
  [41.5, 2.4, 3.76],
  [65.3, 2.7, 4.07],
  [68, 2.9, 4.35],
  [112, 2.95, 4.43],
  [131.4, 2.75, 4.2],
  [159.6, 2.95, 4.43],
  [206, 2.95, 4.43],
]
export const east: Edge = [
  [0, 2.95, 4.43],
  [128, 2.95, 4.43],
  [134, 2.9, 4.33],
  [142, 2.76, 4.19],
  [148, 2.64, 4.07],
  [151.9, 2.66, 4.05],
  [157.4, 2.8, 4.3],
  [160, 2.95, 4.43],
  [206, 2.95, 4.43],
]
export function kerbAt(edge: Edge, s: number) {
  const i = Math.max(
      1,
      edge.findIndex((p) => p[0] >= s)
    ),
    [a, b] = [edge[i - 1], edge[i]]
  return a[1] + ((b[1] - a[1]) * (s - a[0])) / (b[0] - a[0])
}
/** Kerbs which drop to the road: the way to School Court and the one beside 6A. */
export const dropped = { west: [[118.2, 122.4]] as Vec2[], east: [[157.6, 161.6]] as Vec2[] }

/** St Philip's Road and Mill Road leave no kerb. */
export const mouths: Vec2[] = [
  [0, 1.6],
  [200, 205.8],
]

/** Marked bays. */
export const bays: [side: -1 | 1, from: number, to: number][] = [
  [1, 9.5, 104],
  [1, 133, 157],
  [-1, 8.5, 112],
  [-1, 124.9, 147],
]
/** Double yellow lines. Those beside the old pipe are in the photograph. */
export const lines: [side: -1 | 1, from: number, to: number][] = [
  [1, 1.7, 9],
  [-1, 4.8, 8],
  [1, 104.6, 118],
  [1, 158, 199],
  [-1, 162, 199],
]
/** The cars stand partly on the pavement, as the marks allow: metres over the kerb. */
export const onto = { west: 0.15, east: 0.2 }
// Which bays are taken and the paint of the cars are illustrative. No car stands across a
// front door, so that every home can be reached from the street.
export const cars = (
  [
    [1, 12.2, 3],
    [1, 21, 0],
    [1, 38.7, 5],
    [1, 47.6, 2],
    [1, 56.4, 6],
    [1, 84.5, 1],
    [1, 90.05, 4],
    [1, 96.4, 3],
    [1, 102.5, 0],
    [1, 145.8, 4],
    [1, 155, 2],
    [-1, 10.7, 6],
    [-1, 19.9, 2],
    [-1, 29, 4],
    [-1, 56.6, 1],
    [-1, 65.8, 3],
    [-1, 74.9, 0],
    [-1, 84.1, 5],
    [-1, 103.6, 2],
    [-1, 126.95, 5],
    [-1, 136.9, 6],
    [-1, 144.4, 4],
  ] as [side: -1 | 1, s: number, paint: number][]
).map(([side, s, paint]) => {
  const out = side > 0 ? kerbAt(west, s) + onto.west : kerbAt(east, s) + onto.east
  const { at, along } = on(s, side * (out - 0.905))
  const scale = 1 - (paint % 3) * 0.058
  return {
    centre: at,
    along,
    yaw: Math.atan2(-along[1], along[0]) - (side * Math.PI) / 2,
    paint,
    scale,
    height: paint % 2 ? 1.05 : 0.982,
  }
})

/** Street lamps: beside 20 and at School Court as in the photographs, the others by estimate. */
export const lamps: [s: number, r: number][] = [
  [106.9, 3.22],
  [124.95, -4.36],
  [73.6, 3.2],
  [29.4, 3.55],
  [38.7, -4.55],
  [92.9, -4.8],
  [136.3, 4.05],
]
/** Fluted iron pipe on the kerb before School Court, cut down to 1.2 m. */
export const pipe = on(109, 3.23).at
/** Cabinet of a telephone company against the wall between 18 and 20. */
export const cabinet = { s: 129.75, r: [-4.42, -4.08] as Vec2, wide: 0.68, high: 0.86 }
/** No entry from Mill Road into the street, which runs one way to the south. */
export const sign = on(196.6, -3.3).at
/**
 * Yellow marker posts on the kerbs that narrow the crossing, each with a black bollard: beside the
 * bed before 70 and at the end wall of 39. Seen in the photographs, placed by estimate.
 */
export const markers: Vec2[] = [on(1.95, -2.62).at, [2013.6, 549.35]]
export const bollards: Vec2[] = [on(1.9, -3.3).at, [2012.6, 549.75]]
/** No entry to St Philip's Road from the crossing. */
export const closed: Vec2 = [2014.3, 549.75]
/**
 * Kerbed bed with shrubs and a tree in front of 70. The survey has the crown there. The size of
 * the bed is an estimate.
 */
export const bed = { s: [2.4, 4.6] as Vec2, r: [-2.3, -3.42] as Vec2 }
export const trees = [
  { at: on(3.5, -2.86).at, h: 8.1, r: 2.7, girth: 0.16 },
  // Between the end wall of 39 and St Philip's Road, on the pavement.
  { at: [2011.2, 548.5] as Vec2, h: 8, r: 2.6, girth: 0.16 },
]
/**
 * Tarmac where the map leaves grass: along the end walls of 39 and 70 to the pavement of
 * St Philip's Road, and the open yard between 24 and 22. The height survey shows level ground
 * there. The surface is an estimate.
 */
export const aprons: Vec2[][] = [
  [
    [2008, 550.5],
    [2006.95, 548.55],
    [2016.2, 551],
    [2015.1, 553.3],
  ],
  [[2023.7, 554.7], on(1.6, -4.4).at, on(-0.1, -4.4).at, [2032.4, 556.2], [2031.1, 557.6]],
  [on(112.6, -4.4).at, on(117.3, -4.4).at, on(117.3, -10.6).at, on(112.6, -10.6).at],
]
/** Boards across the gaps between the homes, from and to a place along the street and beside it. */
export const gates: [name: string, from: Vec2, to: Vec2, high: number][] = [
  ['30', [93.42, -5.5], [94.45, -5.5], 1.8],
  ['24', [112.55, -10.6], [117.35, -10.6], 1.8],
  ['20', [122.75, -5.3], [124.4, -5.3], 1.85],
  ['8', [151.95, -4.7], [152.45, -4.7], 1.7],
]

type Square = [Vec2, Vec2, Vec2, Vec2]
const square = ([x, z]: Vec2, half: number): Square => [
  [x - half, z - half],
  [x + half, z - half],
  [x + half, z + half],
  [x - half, z + half],
]
const patch = ([s0, s1]: Vec2, [r0, r1]: Vec2): Square => [
  on(s0, r0).at,
  on(s1, r0).at,
  on(s1, r1).at,
  on(s0, r1).at,
]
export default {
  bounds: [1941, 545, 2034, 745],
  ways: ['w143755564'],
  kerbs: { w143755564: { [-1]: east, 1: west } },
  onto: Math.max(onto.west, onto.east),
  // Crowns behind the houses in the height survey. The kinds are not known.
  trees: [[1945, 630, 18, 11]],
  walls: gates.map(([name, from, to, high]): [string, Vec2[], number, number] => [
    'gate-' + name,
    [on(...from).at, on(...to).at],
    0.08,
    high,
  ]),
  solids: [
    ...cars.map(({ centre: [x, z], along: [dx, dz], scale, height }, i): [string, Square, number] => {
      const corner = (a: number, b: number): Vec2 => [x + dx * a - dz * b, z + dz * a + dx * b]
      const [l, w] = [2.2 * scale, 0.905]
      return ['car-' + i, [corner(-l, -w), corner(l, -w), corner(l, w), corner(-l, w)], 1.42 * height]
    }),
    ['bed', patch(bed.s, bed.r), 0.7],
    ...trees.map(({ at }, i): [string, Square, number] => ['trunk-' + i, square(at, 0.2), 4]),
    ...lamps.map(([s, r], i): [string, Square, number] => ['lamp-' + i, square(on(s, r).at, 0.08), 4]),
    ['sign', square(sign, 0.08), 2.6],
    ['closed', square(closed, 0.08), 2.6],
    ...markers.map((at, i): [string, Square, number] => ['marker-' + i, square(at, 0.16), 1.2]),
    ...bollards.map((at, i): [string, Square, number] => ['bollard-' + i, square(at, 0.1), 1]),
    ['pipe', square(pipe, 0.15), 1.2],
    ['cabinet', patch([cabinet.s - cabinet.wide / 2, cabinet.s + cabinet.wide / 2], cabinet.r), cabinet.high],
  ],
} satisfies PlacePlan

import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'

// Thoday Street from Fairfax Road to St Philip's Road: kerbs, bays and parked cars,
// the planted island at the crossing and the gates between the homes.
// ../thodayStreet.ts draws them, and streets/w3959590.ts has the homes of the west
// side with the poles and lamps.
//
// The fronts of 76 to 128 stand only 3.8 to 5 m from the mapped line, so the east kerb
// follows them with a pavement of 1.5 m. On the west side the usual kerb leaves
// room for the small forecourts.
const points: Vec2[] = [
  [2124.7, 219],
  [2120.8, 224.5],
  [2118.8, 230],
  [2119, 236.6],
  [2123.5, 263.4],
  [2123.1, 280.4],
  [2121.8, 289.2],
  [2119.2, 297.4],
  [2049.8, 481.6],
  [2026.3, 539.8],
  [2019.8, 551.5],
]
const reaches = points.slice(1).map((b, i) => Math.hypot(b[0] - points[i][0], b[1] - points[i][1]))
/** Metres from Fairfax Road and to the right of the mapped line, which is the west side. */
export function on(s: number, r: number): { at: Vec2; along: Vec2 } {
  let i = 0
  while (i < reaches.length - 1 && s > reaches[i]) s -= reaches[i++]
  const [x, z] = points[i],
    d = reaches[i],
    dx = (points[i + 1][0] - x) / d,
    dz = (points[i + 1][1] - z) / d
  return { at: [x + dx * s - dz * r, z + dz * s + dx * r], along: [dx, dz] }
}

/** Distance from Fairfax Road, then the kerb and the back of the pavement from the mapped line. */
export type Edge = [s: number, kerb: number, back: number][]
export const west: Edge = [
  [0, 2.95, 4.43],
  [336.2, 2.95, 4.43],
  [337, 2.45, 5.2],
  [347.8, 2.45, 5.2],
  [349.5, 2.95, 4.43],
  [354, 2.95, 4.43],
]
export const east: Edge = [
  [0, 2.95, 4.43],
  [206.8, 2.95, 4.43],
  [207.8, 2.95, 4.94],
  [222, 2.95, 4.76],
  [235.9, 2.95, 4.54],
  [237.4, 2.84, 4.34],
  [251.2, 2.5, 4],
  [261.1, 2.38, 3.88],
  [270, 2.45, 3.96],
  [279.3, 2.28, 3.77],
  [289.3, 2.33, 3.83],
  [302, 2.48, 3.98],
  [311.5, 2.55, 4.05],
  [325, 2.66, 4.16],
  [329, 2.78, 4.29],
  [332.6, 2.95, 4.47],
  [345, 2.95, 5.2],
  [354, 2.95, 4.43],
]
export function kerbAt(edge: Edge, s: number) {
  const i = Math.max(
      1,
      edge.findIndex((p) => p[0] >= s)
    ),
    [a, b] = [edge[i - 1], edge[i]]
  return a[1] + ((b[1] - a[1]) * (s - a[0])) / (b[0] - a[0])
}

/** Marked bays. */
export const bays: [side: -1 | 1, from: number, to: number][] = [
  [1, 131, 230.5],
  [1, 236, 250.5],
  [1, 255, 332],
  [-1, 124, 151],
  [-1, 156, 235],
  [-1, 239, 330],
]
/** Double yellow lines at the crossing. */
export const lines: [side: -1 | 1, from: number, to: number][] = [
  [1, 333, 348],
  [-1, 332, 347],
]
/** The cars stand partly on the pavement, as the marks allow: metres over the kerb. */
export const onto = { west: 0.45, east: 0.32 }
// Which bays are taken and the paint of the cars are illustrative. No car stands across a
// front door, so that every home can be reached from the street, nor before the path at 207 m.
export const cars = (
  [
    [1, 331.7, 4],
    [1, 318.9, 1],
    [1, 310.3, 6],
    [1, 293.1, 2],
    [1, 280, 5],
    [1, 262.6, 0],
    [1, 243, 3],
    [1, 222.1, 6],
    [1, 212, 4],
    [1, 188.9, 2],
    [1, 181.1, 5],
    [1, 159.2, 3],
    [1, 140, 6],
    [-1, 320.3, 2],
    [-1, 311.3, 3],
    [-1, 302.1, 0],
    [-1, 284.4, 6],
    [-1, 274.7, 1],
    [-1, 256.1, 4],
    [-1, 246.4, 5],
    [-1, 226.8, 2],
    [-1, 198.3, 3],
    [-1, 180.8, 1],
    [-1, 171.4, 4],
    [-1, 142.9, 0],
    [-1, 134.2, 6],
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

/**
 * Kerbed island with shrubs and a tree before 63 and 65. The pavement runs behind it. The way
 * to both front doors through its middle is an estimate, and the tree stands 1.5 m north of its
 * place in the height survey for that.
 */
export const beds: { s: Vec2; r: Vec2 }[] = [
  { s: [337.2, 341.6], r: [2.5, 3.95] },
  { s: [344.5, 347.2], r: [2.5, 3.95] },
]
export const tree = { at: on(340.5, 3.25).at, h: 8.2, r: 2.9, girth: 0.17 }
/** Black bollards at the corners, and the round signs that close the street to all but cycles. */
export const bollards: Vec2[] = [on(348, 3.2).at, on(348.2, 4.7).at, on(347.6, -3.35).at, on(347.9, -4.85).at]
export const signs: Vec2[] = [on(347.6, 2.75).at, on(346.6, -3.25).at]
/** Boards across the gaps between the homes, from and to a place along the street and beside it. */
export const gates: [name: string, from: Vec2, to: Vec2, high: number][] = [
  ['6a', [126.75, 12.6], [129.3, 12.6], 1.8],
  ['123', [196.75, 5.7], [198.75, 6.6], 1.9],
  ['111', [232.05, 5.75], [234.2, 5.95], 1.9],
  ['103', [251.5, 5.95], [254, 5.95], 1.85],
]

const square = ([x, z]: Vec2, half: number): [Vec2, Vec2, Vec2, Vec2] => [
  [x - half, z - half],
  [x + half, z - half],
  [x + half, z + half],
  [x - half, z + half],
]
export default {
  bounds: [2017, 334, 2109, 550],
  ways: ['w3959590'],
  kerbs: { w3959590: { [-1]: east, 1: west } },
  onto: onto.west,
  // Crowns in the height survey: three before the semis on the east side, up to 4 m from their
  // place to keep the drives open, then those over the west gardens. The kinds are not known.
  trees: [
    [...on(20.8, -6.2).at, 9.5, 5.5],
    [...on(30.6, -6.4).at, 9.5, 5.5],
    [...on(60.6, -6.4).at, 10, 5.5],
    [2088.8, 277, 7.1, 4],
    [2074, 304.3, 7, 4.5],
    [2071.8, 323, 5.5, 3.6],
    [2081.8, 327, 12, 5],
    [2057.8, 354, 17.8, 11],
    [2049.8, 377, 5.9, 4],
    [2041.7, 415, 5, 3.4],
    [2037.7, 439, 5.1, 3.4],
    [2024.7, 449, 5.4, 3.6],
    [2017.7, 455, 6.2, 4],
    [2026.7, 469, 4.8, 3.2],
  ],
  walls: gates.map(([name, from, to, high]): [string, Vec2[], number, number] => [
    'gate-' + name,
    [on(...from).at, on(...to).at],
    0.08,
    high,
  ]),
  solids: [
    ...cars.map(({ centre: [x, z], along: [dx, dz], scale, height }, i) => {
      const corner = (a: number, b: number): Vec2 => [x + dx * a - dz * b, z + dz * a + dx * b]
      const [l, w] = [2.2 * scale, 0.905]
      return ['car-' + i, [corner(-l, -w), corner(l, -w), corner(l, w), corner(-l, w)], 1.42 * height] as [
        string,
        [Vec2, Vec2, Vec2, Vec2],
        number,
      ]
    }),
    ...beds.map(({ s, r }, i): [string, [Vec2, Vec2, Vec2, Vec2], number] => [
      'bed-' + i,
      [on(s[0], r[0]).at, on(s[1], r[0]).at, on(s[1], r[1]).at, on(s[0], r[1]).at],
      0.7,
    ]),
    ['trunk', square(tree.at, 0.2), 4],
    ...[...bollards, ...signs].map((at, i): [string, [Vec2, Vec2, Vec2, Vec2], number] => [
      'post-' + i,
      square(at, 0.09),
      1,
    ]),
  ],
} satisfies PlacePlan

import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'

// Hedges, gates and porches in front of 1 to 29 Radegund Road, which the shared painter
// of the homes has no type for, and the fences of the path to Gisborne Road.
// ../radegundFronts.ts draws them and names the photographs. Places are in the frame of each home: metres to the right along
// its front and metres towards the back, so the gardens have negative numbers.
type Frame = [x: number, z: number, turn: number]
/** Front left corner of each home and the turn of its front in degrees, as the shared kit has them. */
export const frames = {
  w172783992: [2080.97, 1221.01, -9.96],
  w172783950: [2089.21, 1222.25, -13.47],
  w172783963: [2097.91, 1224.07, -12.53],
  w172783974: [2193.9, 1246.7, -11.58],
  w173140015: [2206.1, 1249.2, -11.31],
  w172783999: [2219.1, 1252.4, -11.82],
  w173140018: [2227.7, 1254.2, -11.2],
  w172783943: [2239.2, 1256.9, -11.56],
  w173140019: [2248, 1258.7, -11.53],
  w172783940: [2260.4, 1261.6, -10.91],
  w173140016: [2268.71, 1263.17, -11.39],
} satisfies Record<string, Frame>
export type Front = keyof typeof frames
export function at(id: Front, u: number, v: number): Vec2 {
  const [x, z, turn] = frames[id]
  const [c, s] = [Math.cos((turn * Math.PI) / 180), Math.sin((turn * Math.PI) / 180)]
  return [x + u * c - v * s, z - u * s - v * c]
}

/** Clipped hedges: home, both ends, height, depth and leaf. */
export const hedges: [id: Front, from: Vec2, to: Vec2, high: number, deep: number, leaf: string][] = [
  // The yellow-green evergreens of 5.
  ['w172783963', [-0.1, -16.1], [7.5, -16.05], 1.85, 0.9, '#97a83c'],
  // One dark line from 17 to 23 and again at 27 and 29.
  ['w172783974', [-0.7, -14.05], [11, -14.14], 1.55, 0.75, '#5f7a3a'],
  ['w173140015', [1.45, -14.17], [12.35, -14.31], 1.65, 0.75, '#5f7a3a'],
  ['w172783999', [-0.7, -13.75], [7.35, -13.78], 1.7, 0.75, '#5a7538'],
  ['w173140018', [1.42, -13.8], [10.6, -13.94], 1.75, 0.75, '#5a7538'],
  ['w173140019', [1.42, -13.62], [11.1, -13.71], 1.6, 0.75, '#667f3d'],
  ['w172783940', [-1.2, -13.35], [7.02, -13.5], 1.8, 0.75, '#5f7a3a'],
]

/** Pairs of grey picket gates where two paths meet: left home, right home, line and the four posts. */
export const pickets: { homes: [Front, Front]; v: Vec2; left: Vec2; right: Vec2 }[] = [
  { homes: ['w172783974', 'w173140015'], v: [-14.2, -14.2], left: [11.09, 12.2], right: [0.25, 1.36] },
  { homes: ['w172783999', 'w173140018'], v: [-13.82, -13.82], left: [7.46, 8.59], right: [0.2, 1.31] },
  { homes: ['w172783943', 'w173140019'], v: [-13.65, -13.65], left: [7.7, 8.78], right: [0.2, 1.31] },
  { homes: ['w172783940', 'w173140016'], v: [-13.55, -13.6], left: [7.13, 8.25], right: [0.2, 1.31] },
]
export const leaf = { long: 0.98, high: 1.15 }

/** Wall of No. 1 between the gates of the hall and its own path: piers along it and rails between them. */
export const railing = {
  from: [-0.2, -15.86] as Vec2,
  to: [6.4, -16.06] as Vec2,
  wall: 0.92,
  high: 1.32,
  piers: [0.12, 3.15, 6.2],
}

/** Board fences on both sides of the path to Gisborne Road, from the fronts of 46 and 48 to its bend. */
export const alley: Vec2[][] = [
  [
    [2287.29, 1301.85],
    [2279.53, 1337],
  ],
  [
    [2289.52, 1303.36],
    [2281.64, 1339.01],
  ],
]
/** Shrubs of the garden of 48 which hang over the fence. */
export const overhang: [x: number, z: number, size: number][] = [
  [2288.1, 1316.6, 1.9],
  [2287.6, 1318.7, 2.2],
  [2287.1, 1321, 1.8],
]

export default {
  bounds: [2076, 1235, 2291, 1341],
  // The footpath between the fences.
  ways: ['w4196886'],
  walls: [
    ...alley.map((line, i): NonNullable<PlacePlan['walls']>[number] => ['alley-' + i, line, 0.1, 1.9]),
    ...hedges.map(([id, a, b, high, deep], i): NonNullable<PlacePlan['walls']>[number] => [
      'hedge-' + i,
      [at(id, ...a), at(id, ...b)],
      deep,
      high,
    ]),
    // The gates stand open along the outer side of each path. A short run of pickets fills the middle.
    ...pickets.flatMap(
      ({ homes: [a, b], v, left, right }, i): NonNullable<PlacePlan['walls']> => [
        ['gate-l' + i, [at(a, left[0], v[0]), at(a, left[0], v[0] + leaf.long)], 0.06, leaf.high],
        ['gate-r' + i, [at(b, right[1], v[1]), at(b, right[1], v[1] + leaf.long)], 0.06, leaf.high],
        ['pickets-' + i, [at(a, left[1], v[0]), at(b, right[0], v[1])], 0.08, leaf.high],
      ]
    ),
  ],
} satisfies PlacePlan

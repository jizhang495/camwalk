import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import type { Bed, Sign } from '../../rossRoad'
import { wayFrame, type Edge } from '../../sturtonEdges'

// Ross Street from St Philip's Road to Fairfax Road: its kerbs, the marks of the bays
// and the gates between the terraces. ../rossStreet.ts draws them. The cars, poles and
// lamps are in streets/w143755560.ts with the homes.
//
// The mapped line runs about a metre west of the middle of the road here. The fronts of
// 113 to 135 stand only 2.8 to 3.6 m from it, so the west kerb follows them with a
// pavement of 1.3 to 1.5 m. The east kerb keeps its usual place.
const points: Vec2[] = [
  [2082.8, 569.6],
  [2153.5, 380],
  [2167.7, 343.3],
  [2175.7, 324.8],
  [2180.4, 315.9],
  [2187.3, 306.6],
  [2197.9, 297.3],
  [2206.5, 291.2],
  [2233.2, 275.8],
  [2241.1, 269.2],
  [2247.3, 260.9],
  [2254.5, 248.1],
  [2261.5, 225],
]
const frame = wayFrame(points)
/** Metres from St Philip's Road and to the right of the mapped line, which is the east side. */
export const on = (s: number, r: number) => frame(s, r).at

/** Where Ross Street meets Fairfax Road. */
export const end = 398.4
const westRows: [s: number, kerb: number, back: number, paved?: number][] = [
  [0, 2.95, 4.43],
  [6, 2.42, 3.98],
  [36, 2.42, 3.98],
  [52, 2.12, 3.6],
  [66, 2.05, 3.7],
  [79, 2.2, 4],
  // Three bay windows of Bill Briggs Court stand over the pavement. The paving runs on under them.
  [80.8, 2.17, 3.96],
  [81, 2.17, 3.15, 3.96],
  [84.1, 2.13, 3.15, 3.89],
  [84.3, 2.13, 3.89],
  [95.8, 1.97, 3.63],
  [97.2, 1.72, 2.8, 3.61],
  [100.6, 1.72, 2.8, 3.53],
  [102, 1.86, 3.5],
  [109, 1.78, 3.35],
  [115.5, 1.65, 3.19],
  [117, 1.36, 2.32, 3.15],
  [120.8, 1.36, 2.32, 3.06],
  [122.2, 1.5, 3.02],
  [123, 1.5, 3],
  [140.4, 1.46, 2.95],
  [141.2, 1.48, 3.3],
  [162, 1.62, 3.05],
  [163, 1.64, 3.7],
  [172, 1.92, 3.7],
  [178.4, 1.76, 3.7],
  // Before 137 to 147, which have small walled gardens.
  [181.6, 1.73, 3.7],
  [182, 1.73, 3.2],
  [201, 1.95, 3.36],
  [207, 2.95, 4.43],
  [end, 2.95, 4.43],
]
export const west: Edge = westRows.map(([s, kerb, back]) => [s, kerb, back])
/** As far as the ground is paved behind that kerb. */
export const westPaving: Edge = westRows.map(([s, kerb, back, paved = back]) => [s, kerb, paved])
export const east: Edge = [
  [0, 2.95, 4.43],
  [end, 2.95, 4.43],
]
/** How far the marks of a bay run on over the kerb. */
export const onto = 0.4
/** Marked bays, half on the pavement. Their ends are estimates. */
export const bays: [side: -1 | 1, from: number, to: number][] = [
  [1, 12.5, 98],
  [1, 104, 181],
  [1, 203, 238],
  [-1, 84, 95.5],
  [-1, 126, 238],
]
/** Double yellow lines at the crossing and at the mouth of Bill Briggs Court. */
export const lines: [side: -1 | 1, from: number, to: number][] = [
  [-1, 6, 30],
  [-1, 62, 70],
  [-1, 78.5, 83],
  [-1, 105, 124],
]
/**
 * Planted bed with a pear, between the crossing and the door of 64. Its kerb leaves one lane. Length
 * and depth are estimates.
 */
export const bed: Bed = [on(4.9, 3), on(5.9, 1.15), on(8.3, 1.15), on(9.2, 3)]
export const tree = { at: on(7.4, 2.1), h: 10.2, r: 3.7, girth: 0.2, clear: 2.7 }
export const bollards: Vec2[] = [on(4.7, 3.3), on(6, 1.6), on(7.2, -2.66)]
const [a, b] = [on(9, 0), on(5, 0)]
/** Cycles both ways, everything else north only. */
export const signs: Sign[] = [{ at: on(6.3, 2.3), yaw: Math.atan2(b[0] - a[0], b[1] - a[1]), kind: 'cycles' }]
/**
 * Fences between the back gardens of 113 to 135, which stand on the pavement. They begin behind the
 * rear wings and leave the paths to Thoday Street open. Their places follow the party lines, their
 * length is an estimate.
 */
const back = -25.5
const party: [s: number, from: number][] = [
  [124.1, -10.4],
  [128, -14.9],
  [132, -10.4],
  [136, -14.9],
  [139.6, -10.4],
  [142, -10.6],
  [145.3, -15.1],
  [149.5, -10.6],
  [153.6, -15.1],
  [157.7, -10.6],
  [162.4, -10.8],
  [166.8, -11],
  [170.6, -15.5],
  [174.5, -11],
  [178.6, -11],
]
export const fences: [name: string, line: Vec2[]][] = [
  ...party.map(([s, r], i): [string, Vec2[]] => ['party-' + i, [on(s, r), on(s, back)]]),
  ['back-113', [on(124.1, back), on(139.6, back)]],
  ['back-121', [on(142, back), on(178.6, back)]],
]
/**
 * Low walls with piers before 137 to 147, open at each door: https://www.geograph.org.uk/photo/6860712
 * (7 June 2021). They stand nearer to the fronts than in the picture, so that the pavement stays open.
 */
export const fronts: [from: number, to: number][] = [
  [181, 186.05],
  [187.15, 187.95],
  [189.05, 194.45],
  [195.55, 196.35],
  [197.45, 201.2],
]
export const frontLine = (s: number) => on(s, -3.46)
/** Boards across the gaps between the terraces, from and to a place along the street and beside it. */
export const gates: [name: string, from: Vec2, to: Vec2, high: number][] = [
  ['86', [60.9, 6.95], [62.5, 6.95], 1.85],
  ['112', [122.4, 7.9], [126.7, 7.9], 1.8],
  ['131', [162.05, -3.75], [162.95, -3.75], 1.9],
  ['137', [178.4, -4.1], [179.5, -4.1], 1.9],
]

const square = ([x, z]: Vec2, half: number): Bed => [
  [x - half, z - half],
  [x + half, z - half],
  [x + half, z + half],
  [x - half, z + half],
]
export default {
  bounds: [2080, 296, 2199, 570],
  ways: ['w143755560'],
  // Crowns in the height survey of December 2019, moved up to 1.5 m clear of paths. The kinds are not known.
  trees: [
    [2109.2, 446.2, 5.2, 3.2],
    [2120.4, 409.6, 4.8, 3.2],
    [2136.6, 364.4, 6.7, 3.4],
  ],
  kerbs: { w143755560: { [-1]: west, 1: east } },
  onto,
  walls: [
    ...gates.map(([name, from, to, high]): [string, Vec2[], number, number] => [
      'gate-' + name,
      [on(...from), on(...to)],
      0.08,
      high,
    ]),
    ...fronts.map(([a, b], i): [string, Vec2[], number, number] => [
      'front-' + i,
      [frontLine(a), frontLine(b)],
      0.2,
      0.9,
    ]),
    ...fences.map(([name, line]): [string, Vec2[], number, number] => [name, line, 0.1, 1.7]),
  ],
  solids: [
    ['bed', bed, 0.7],
    ['trunk', square(tree.at, 0.2), 4],
    ...[...bollards, ...signs.map((sign) => sign.at)].map((at, i): [string, Bed, number] => [
      'post-' + i,
      square(at, 0.09),
      1,
    ]),
  ],
} satisfies PlacePlan

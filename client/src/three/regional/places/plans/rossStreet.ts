import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'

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
]
const d = Math.hypot(points[1][0] - points[0][0], points[1][1] - points[0][1])
/** Metres from St Philip's Road and to the right of the mapped line, which is the east side. */
export function on(s: number, r: number): Vec2 {
  const [x, z] = points[0],
    dx = (points[1][0] - x) / d,
    dz = (points[1][1] - z) / d
  return [x + dx * s - dz * r, z + dz * s + dx * r]
}

/** Distance from St Philip's Road, then the kerb and the back of the pavement from the mapped line. */
export type Edge = [s: number, kerb: number, back: number][]
/** Where Ross Street meets Fairfax Road. */
export const end = 398.4
export const west: Edge = [
  [0, 2.95, 4.43],
  [6, 2.5, 3.98],
  [36, 2.42, 3.98],
  [52, 2.12, 3.6],
  [66, 2.05, 3.7],
  [79, 2.2, 4],
  [109, 1.78, 3.35],
  [123, 1.5, 3],
  [140.4, 1.46, 2.95],
  [141.2, 1.48, 3.3],
  [162, 1.62, 3.05],
  [163, 1.64, 3.7],
  [178.4, 2.1, 3.7],
  [179.6, 2.13, 3.95],
  [201, 2.75, 4.25],
  [206, 2.95, 4.43],
  [end, 2.95, 4.43],
]
export const east: Edge = [
  [0, 2.95, 4.43],
  [end, 2.95, 4.43],
]
export function kerbAt(edge: Edge, s: number) {
  const i = Math.max(
      1,
      edge.findIndex((p) => p[0] >= s)
    ),
    [a, b] = [edge[i - 1], edge[i]]
  return a[1] + ((b[1] - a[1]) * (s - a[0])) / (b[0] - a[0])
}

/** How far the marks of a bay run on over the kerb. */
export const onto = 0.4
/** Marked bays, half on the pavement. Their ends are estimates. */
export const bays: [side: -1 | 1, from: number, to: number][] = [
  [1, 10, 98],
  [1, 104, 181],
  [-1, 84, 104],
  [-1, 126, 200],
]
/** Double yellow lines at the crossing and at the mouth of Bill Briggs Court. */
export const lines: [side: -1 | 1, from: number, to: number][] = [
  [1, 6, 9.5],
  [-1, 6, 30],
  [-1, 62, 70],
  [-1, 78.5, 83],
  [-1, 105, 124],
]
/** Boards across the gaps between the terraces, from and to a place along the street and beside it. */
export const gates: [name: string, from: Vec2, to: Vec2, high: number][] = [
  ['86', [60.9, 6.95], [62.5, 6.95], 1.85],
  ['112', [122.4, 7.9], [126.7, 7.9], 1.8],
  ['131', [162.05, -3.75], [162.95, -3.75], 1.9],
  ['137', [178.4, -4.1], [179.5, -4.1], 1.9],
]

export default {
  bounds: [2080, 379, 2154, 567],
  ways: ['w143755560'],
  kerbs: { w143755560: { [-1]: west, 1: east } },
  onto,
  walls: gates.map(([name, from, to, high]): [string, Vec2[], number, number] => [
    'gate-' + name,
    [on(...from), on(...to)],
    0.08,
    high,
  ]),
} satisfies PlacePlan

import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import study from '../../streets/w3733133'

// Radegund Road between Coleridge Road and Suez Road and on to the school:
// oak posts, two narrow places with an island for cycles on either side, the
// blue signs before them and the zebra by the school gate. ../radegundRoad.ts draws all of it.
const from: Vec2 = [2000.5, 1228.4],
  to: Vec2 = [2481, 1330.9]
const long = Math.hypot(to[0] - from[0], to[1] - from[1])
/** Direction of the road, the X axis of everything here. */
export const [dx, dz] = [(to[0] - from[0]) / long, (to[1] - from[1]) / long]
export const kerb = 2.95
/** Metres along the road from Coleridge Road and to the right of its axis, which is the south side. */
export const on = (s: number, r: number): Vec2 => [from[0] + dx * s - dz * r, from[1] + dz * s + dx * r]

/** Reaches with oak posts, as metres along the road, for each side. */
const posted: Record<-1 | 1, Vec2[]> = {
  [-1]: [
    [207, 291],
    [363, 437],
  ],
  1: [
    [207, 291],
    [364, 372],
  ],
}
/** On the grass behind the kerb, clear of drives, lamps and telegraph poles. */
export const posts: Vec2[] = study.verges.flatMap(([, side, a, b]) => {
  const inside = posted[side as -1 | 1].some(([s, S]) => a >= s - 0.01 && b <= S + 6)
  if (!inside) return []
  const n = Math.max(1, Math.floor((b - a - 0.7) / 2.1))
  return Array.from(
    { length: n + 1 },
    (_, i): Vec2 => [a + 0.35 + ((b - a - 0.7) * i) / n, side * (kerb + 0.3)]
  ).filter(([s, r]) => study.posts.every(([, t, u]) => t !== Math.sign(r) || Math.abs(u - s) > 0.6))
})
// Two more oak posts between the grey lamp and the school crossing.
// N Chadwick, 25 June 2021, https://www.geograph.org.uk/photo/7151808
posts.push([355.6, -kerb - 0.3], [357.25, -kerb - 0.3])

/** Middle of each narrow place. */
export const narrows = [54.5, 239]
/** Islands between the carriageway and the cycle lane. */
export const island = { r: 1.62, wide: 0.42, long: 1.7 }
export const islands = narrows.flatMap((s) => [-1, 1].map((side): Vec2 => [s, side * island.r]))
/** Blue signs, on the left of whoever rides towards an island. */
export const signs: Vec2[] = [
  [40.5, -(kerb + 0.45)],
  [74.4, kerb + 0.45],
  [231.4, -(kerb + 0.45)],
  [249.4, kerb + 0.45],
]
/** Warning of humps and a narrow road by the corner, then the sign for priority. Both face Coleridge Road. */
export const warning: Vec2 = [7.4, -(kerb + 0.45)]
export const priority: Vec2 = [22.6, -(kerb + 0.45)]
/** The school-side lamp stands just west of the gap in the grass. */
export const zebra = { s: 361.6, wide: 2.8 }
export const schoolLamp = 5.45
export const beacons: Vec2[] = [
  [zebra.s - 1.9, -(kerb + 0.42)],
  [zebra.s - 2.1, kerb + 0.42],
]

const block = ([s, r]: Vec2, l: number, w: number): [Vec2, Vec2, Vec2, Vec2] => [
  on(s - l / 2, r - w / 2),
  on(s + l / 2, r - w / 2),
  on(s + l / 2, r + w / 2),
  on(s - l / 2, r + w / 2),
]
export default {
  bounds: [2005, 1225, 2467, 1330],
  // Geograph 7151808. Retain the centre on the grass at the east of
  // the zebra. The EA returns above 8 m span about 4 m along the road.
  // The summer crown is narrow enough to see the clock past its edge.
  trees: [[...on(364.1, -kerb - 1.15), 11.9, 4.6, 'Betula']],
  solids: [
    ...posts.map((p, i) => ['post-' + i, block(p, 0.16, 0.16), 1] as const),
    ...islands.map((p, i) => ['island-' + i, block(p, island.long, island.wide), 1] as const),
    ...[...signs, warning, priority].map((p, i) => ['sign-' + i, block(p, 0.12, 0.12), 2.6] as const),
    ...beacons.map((p, i) => ['beacon-' + i, block(p, 0.14, 0.14), p[1] < 0 ? schoolLamp : 3] as const),
  ].map(([name, outline, height]) => [name, outline, height]),
} satisfies PlacePlan

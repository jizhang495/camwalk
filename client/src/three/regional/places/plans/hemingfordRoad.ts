import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'

// Hemingford Road and Romsey Road: the planted build-out before 48 and 46, the signs at the two
// corners, a bollard and the trees of the back gardens. ../hemingfordRoad.ts draws them. The kerbs
// of the south half are in narrowStreets.ts, the homes, cars and lamps in streets/.
//
// The frames count metres along the mapped line and to its right: `on` runs from St Philip's Road to
// Mill Road and `north` from the recreation ground to Romsey Road, both with the west side on the
// right, `romsey` from Vinery Road with the north side on the right.
const frame = ([x, z]: Vec2, [u, v]: Vec2) => {
  const d = Math.hypot(u - x, v - z),
    [dx, dz] = [(u - x) / d, (v - z) / d]
  return (s: number, r: number): Vec2 => [x + dx * s - dz * r, z + dz * s + dx * r]
}
export const on = frame([2160.2, 595.9], [2108.4, 729.9])
const north = frame([2226.4, 415.4], [2194.3, 499.8]),
  romsey = frame([2313.4, 533.4], [2194.3, 499.8])

/**
 * Soil inside two rows of bricks, from and to along the street, inner and outer edge. The real bed begins
 * between the doors of 50 and 48. Here both keep a straight way to the road.
 */
export const bed: { s: Vec2; r: Vec2 } = { s: [8.2, 13.4], r: [-0.8, -1.68] }
/** Blue plate with the arrow for the traffic from St Philip's Road. */
export const arrow: Vec2 = on(8.36, -1.24)
/** Black, with two red bands. */
export const bollard: Vec2 = on(13.24, -1.24)
/** Name plate on two low posts at the garden wall of 100: its left and right end. */
export const plate: [Vec2, Vec2] = [
  [2201.83, 494],
  [2202.82, 494.36],
]
/**
 * Low walls before 9 to 23 and 41 to 47, open at every door and passage. The map puts the fronts closer
 * to the road than they stand, so these gardens are shallower than the real ones.
 */
const line = (from: number, to: number, a = 3.17, b = a): [Vec2, Vec2] => [on(from, a), on(to, b)]
export const fronts: [kind: 'wall' | 'hedge', line: [Vec2, Vec2]][] = [
  ['wall', line(110.6, 107.5)],
  ['wall', line(106.3, 102.7, 3.19)],
  ['wall', line(101.5, 100.8, 3.2)],
  ['wall', line(99.6, 96.6, 3.21)],
  ['wall', line(95.3, 92.9, 3.23)],
  ['wall', line(91.7, 90.95, 3.24)],
  ['wall', line(89.8, 87.3, 3.25)],
  ['hedge', line(40.3, 37.6, 3.24, 3.2)],
  ['wall', line(34.1, 30.9, 3.12, 3.08)],
  ['wall', line(30.6, 27.9, 3.08, 3.06)],
  ['wall', line(25.7, 22.4, 3.04, 3)],
]
/** Bushes behind them: along the street, from the line, size. */
export const bushes: [s: number, r: number, size: number][] = [
  [39.5, 3.74, 0.8],
  [38.4, 3.72, 0.95],
  [33.3, 3.62, 0.75],
  [31.9, 3.6, 0.6],
  [30, 3.58, 0.85],
  [28.8, 3.56, 0.7],
  [24.6, 3.52, 0.6],
]
/** Tall clipped hedge of the recreation ground, from the path at the north end to the toilets. */
export const tall: [Vec2, Vec2] = [north(1.2, -6.2), north(29.5, -6.2)]
/** Pavement from the kerb line of Romsey Road to the garden wall and the low side room of 100. */
export const apron: Vec2[] = [
  romsey(118.3, 4.38),
  romsey(97.4, 4.38),
  romsey(97.4, 7.9),
  romsey(108.1, 7.02),
  romsey(118.4, 7.83),
]
/** Low hump of brick across Romsey Road. */
export const hump = { s: [38.9, 42.2], r: [-2.85, 2.85], high: 0.04 } as const

type Ring = [Vec2, Vec2, Vec2, Vec2]
const square = ([x, z]: Vec2, half: number): Ring => [
  [x - half, z - half],
  [x + half, z - half],
  [x + half, z + half],
  [x - half, z + half],
]
export default {
  bounds: [2116, 407, 2278, 714],
  trees: [
    // In the build-out, on https://capturingcambridge.org/romsey/hemingford-road/50-hemingford-road/
    // (undated, uploaded in 2021). Kind and height are estimates.
    [...on(9.2, -1.52), 8.2, 5, 'Acer'],
    [...on(12.4, -1.52), 7.4, 4.2, 'Acer'],
    // Behind the hedge of the recreation ground, https://www.geograph.org.uk/photo/7273462
    // (4 September 2022). Places are estimates.
    [...north(7.5, -8.8), 9, 6.4],
    [...north(17, -9), 8.4, 5.8],
    // Back gardens. Places and heights from the Environment Agency survey of 11 December 2019,
    // crowns from the same, less where a house stands close. Kinds unknown.
    [2132.7, 576.7, 9.3, 3],
    [2267.7, 580.7, 8.7, 4.6],
    [2257.7, 463.7, 8.7, 7.4],
    [2092.7, 724.7, 7.8, 5.6],
    [2264.7, 462.7, 7.7, 6.5],
    [2196.7, 414.7, 7.2, 6.1],
    [2282.7, 488.7, 7.1, 4.6],
    [2228.7, 455.7, 7, 3.6],
    [2294.7, 474.7, 6.3, 3.6],
    [2085.7, 714.7, 6.2, 5.3],
    [2174.7, 467.7, 6.1, 4.6],
    [2193.7, 420.7, 5.7, 4.8],
    [2219.7, 449.7, 5.3, 4.5],
    [2170.7, 497.7, 5.3, 3.6],
    [2269.7, 476.7, 5, 4.2],
    [2299.7, 475.7, 5, 3.6],
    [2288.7, 565.7, 4.9, 3.6],
    [2189.7, 452.7, 4.7, 3.6],
    [2259.7, 482.7, 4.7, 4],
    [2288.7, 487.7, 4.5, 3],
    [2283.7, 599.7, 4.4, 3.7],
    [2248.7, 476.7, 4.3, 3.6],
    [2170.7, 489.7, 4.3, 3.6],
  ],
  walls: [
    ['plate', plate, 0.1, 1.05],
    ['tall', tall, 0.9, 2.1],
    ...fronts.map(([kind, at], i): [string, Vec2[], number, number] => [
      'front-' + i,
      at,
      kind === 'hedge' ? 0.36 : 0.22,
      kind === 'hedge' ? 1.25 : 0.7,
    ]),
  ],
  solids: [
    [
      'bed',
      [on(bed.s[0], bed.r[0]), on(bed.s[1], bed.r[0]), on(bed.s[1], bed.r[1]), on(bed.s[0], bed.r[1])],
      0.9,
    ],
    ['arrow', square(arrow, 0.06), 2.8],
    ['bollard', square(bollard, 0.09), 1],
  ],
} satisfies PlacePlan

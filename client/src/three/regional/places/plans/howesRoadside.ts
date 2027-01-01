import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'
import { carSolids } from '../../sturtonEdges'

// The centre of the T at Lawrence Weaver Road. U goes towards Cambridge
// along Huntingdon Road, V across it towards King's Court.
export const yaw = -Math.atan2(23.5, 29.4)
const road = frameAt([-1533.7, -2001.8], yaw)
export const at = (u: number, v: number) => road(u, -v)
const ways = [
  'w1032682138',
  'w1032682147',
  'w1032682146',
  'w1104888397',
  'w1032682148',
  'w1032682150',
  'w1032682149',
  'w155192034',
  'w434898540',
]

// Position the crossings at n3997543790, n9514771822 and n1676092997.
// The first and last have no recorded kerb geometry. Estimate the posts
// from the kerb lines, the two Stanley Howe views and the three stop boxes.
// The keep-left signs stand inside the noses of the refuges.
const turn = Math.PI / 2
type Post = [u: number, v: number, angle: number]
export const signals: Post[] = [
  [-130.45, -2.29, -turn],
  [-126.03, -14.56, turn],
  [-13.44, 10.87, -turn],
  [-13.35, 0.15, -turn],
  [24.23, -8.04, turn],
  [24.26, -0.73, turn],
  [2.02, 12.3, Math.PI],
  [10.02, 15.36, Math.PI],
  [15.68, 10.35, turn],
]
export const bollards: Post[] = [
  [-23.4, -0.46, -turn],
  [15.58, -0.46, turn],
  [-0.92, 10.37, 0],
]
export const lamps: Post[] = [
  [-139.7, -2.47, 0],
  [-115.83, 1.64, 0],
  [-87.22, -11.91, Math.PI],
  [-55.82, 9.08, 0],
  [-27.07, 10.99, 0],
  [-8.05, 23.26, turn],
  [13.58, 20.45, -turn],
  [-6.31, 42.53, turn],
  [9.38, 42.64, -turn],
  [39.56, -9.64, Math.PI],
  [71.35, 3.66, 0],
]
// NaPTAN 0500CCITY003 (no shelter, checked May 2026) and 0500CCITY009.
// The inbound stop lies on the island inside the protected track.
export const stops: Post[] = [
  [-82.87, -10.81, -turn],
  [59.74, 1.37, turn],
]
export const shelter: Vec2 = at(56.2, 1.54)
export const rails: [Vec2, Vec2][] = [
  [at(-1.43, 11.43), at(-1.43, 14.91)],
  [at(-1.43, 11.43), at(1.58, 11.43)],
  [at(2.13, 16.74), at(2.13, 20.88)],
  [at(-1.02, 20.88), at(2.13, 20.88)],
]

// The line of parked cars visible from the lights. Leave the paved
// approach to the main door at v=31.6 between two cars. The colours,
// number and spacing are illustrative.
export const cars = [
  [-6.06, 26.45, 4, -0.065],
  [-5.44, 35.66, 6, Math.PI - 0.09],
  [-4.89, 41.4, 3, -0.09],
  [-3.78, 49.68, 7, -0.187],
].map(([u, v, paint, angle]) => ({
  centre: at(u, v),
  along: [Math.sin(yaw + angle), Math.cos(yaw + angle)] as Vec2,
  yaw: yaw + angle,
  paint,
  scale: paint === 3 ? 1 : 0.95,
  height: paint === 4 ? 1.05 : 0.98,
}))

// EA 1 m first returns less terrain, TL4060, 11 December 2019.
// https://environment.data.gov.uk/dataset/df4e3ec3-315e-48aa-aaaf-b5ae74d7b2bb
// https://environment.data.gov.uk/dataset/13787b9a-26a4-4775-8523-806d13af58fc
// Estimate spreads and stems under the crowns, behind the road edge.
// The first group east of the lane is already in whitehouseLane.
const trees = [
  [-167.1, 4.4, 14.7, 10.6],
  [-158.5, 4.7, 13.9, 10.4],
  [-148.3, 11.1, 16.8, 12.8],
  [-147.8, 3.9, 13.7, 9.9],
  [-140.5, 5.7, 14.9, 12.1],
  [-138.9, 11.9, 18.8, 13.6],
  [-133.1, 3.9, 11.5, 8.9],
  [-123.1, 12.5, 13.3, 10.2],
  [-114.1, 11.31, 12.2, 11.1],
  [-121.7, 17.3, 15.3, 11],
  [-116.1, 21.5, 12, 9.2],
  [-122.1, 29.5, 17.5, 13],
  [-118.4, 36.1, 11.5, 10.3],
  [-124.5, 42.7, 17.2, 13.2],
  [-121.4, 51.5, 11.9, 10],
  [-123, 58.9, 11.4, 8.6],
  // Follow the avenue round its bend, between the road and w261882283.
  [-126.2, 66.5, 12.2, 9.4],
  [-125, 74.9, 13.6, 10.1],
  [-126, 82.9, 14.1, 11],
  [-128.8, 93.3, 11.3, 8.5],
  [-128.2, 97.5, 12, 9.3],
  [-129.3, 108.3, 10, 8.6],
  [-132.3, 114.5, 11.2, 8.4],
  [-137.5, 123.1, 14.9, 11.4],
  [-131.9, 132.3, 10.2, 8.2],
  [-136.7, 148.7, 8.9, 7.1],
  [-105.5, 37.6, 11.9, 8.1],
  [-106.9, 49.2, 11.7, 9.5],
  [-108.6, 74, 11.3, 8.5],
  [-110.6, 80.8, 12.5, 9.2],
  [-111, 88, 12.2, 9.6],
  [-112, 96, 11.9, 8.8],
  [-115, 105, 11.3, 8.9],
  [-117.5, 113.2, 9.2, 7.1],
  [-117.5, 128.2, 9.3, 7.4],
  [-118.5, 136.2, 9.9, 7.7],
  // Young trees at the pavement edge along Lawrence Weaver Road.
  [-8.01, 27.78, 4.49, 2.71],
  [-7.12, 37.78, 3.11, 2.13],
  [-6.29, 50.39, 2.31, 1.78],
  [10.13, 28.02, 2.6, 1.96],
  [9.53, 38.02, 3.27, 2.52],
  [9.12, 48.22, 2.69, 1.92],
  [8.89, 61.82, 3.52, 2.49],
  [19.37, 19.63, 4.78, 3.94],
  [19.95, 28.84, 4.85, 4.1],
  [20.13, 40.24, 4.69, 4.6],
  [19.91, 53.84, 4.59, 4.1],
  // Garden trees behind the service road and the shared path.
  [-52.2, -17.62, 10.4, 7.1],
  [-46.8, -16.37, 9.1, 6.7],
  [-30.92, -18.3, 10.4, 8.3],
  [-23.4, -18.7, 9.7, 7.7],
  [-17.8, -18.84, 8.5, 7.2],
  [-12.7, -19.5, 10.2, 8],
  [-6.2, -19.6, 8.1, 6.5],
  [0.7, -20.2, 7.2, 5.6],
  [7.3, -18.64, 7.5, 6.3],
  [16.7, -18.8, 10.1, 7.6],
  [27.36, -18.4, 7.7, 6.3],
  [44.23, -18.25, 12.8, 10.1],
  [48.3, -18.7, 11.7, 8.4],
  [78.45, -18.5, 7, 6.7],
].map(([u, v, h, w]): [number, number, number, number] => [...at(u, v), h, w])

type Wall = NonNullable<PlacePlan['walls']>[number]
export const planting: Wall[] = [
  ['playing-field', [at(-171.8, -1.35), at(-153.5, 0.1), at(-140, 1.63), at(-130.9, 2.53)], 1.26, 2.4],
  ['lane', [at(-114.7, 10.34), at(-116, 20.14), at(-118.7, 39), at(-122.4, 59.7)], 1.39, 2.15],
  // Stand back from both public paths and the gap at the rear of the court.
  [
    'institute',
    [at(31.24, 13.5), at(22.04, 14.18), at(18.73, 17.02), at(18.04, 40.6), at(17.9, 54.35)],
    2.09,
    3.98,
  ],
  ['flats', [at(-11.68, 39.93), at(-11.38, 46.69), at(-11.26, 50.2)], 0.84, 1.18],
  ['corner', [at(-11.82, 24.76), at(-11.87, 30.11)], 0.79, 1.09],
  ['return', [at(-11.86, 33.19), at(-11.8, 36.25)], 0.8, 1.18],
]
export const fence = [at(-125.46, 3.58), at(-114.61, 5.69), at(-114.72, 10.25)]

const post = ([u, v]: Post, i: number): NonNullable<PlacePlan['solids']>[number] => {
  const sign = i < bollards.length
  const r = sign ? 0.175 : 0.082
  return [
    'post-' + i,
    [at(u - r, v - r), at(u + r, v - r), at(u + r, v + r), at(u - r, v + r)],
    sign ? 1.08 : 3,
  ]
}

export default {
  bounds: [-1681, -2131, -1453, -1925],
  ways,
  unraised: ways,
  // Drop both Whitehouse Lane pavements through crossing n9514692012.
  mouths: { w4076068: 6.5 },
  trees,
  walls: [
    ...planting,
    ['lane-fence', fence, 0.13, 1.85],
    ...rails.map((line, i): Wall => ['guard-' + i, line, 0.065, 1.06]),
    ['shelter-back', [at(54.65, 2.08), at(57.75, 2.08)], 0.09, 2.32],
    ['shelter-left', [at(54.65, 2.08), at(54.65, 1.3)], 0.09, 2.32],
    ['shelter-right', [at(57.75, 2.08), at(57.75, 1.3)], 0.09, 2.32],
    ['bench', [at(54.85, 1.85), at(57.05, 1.85)], 0.4, 0.52],
  ],
  solids: [...[...bollards, ...lamps, ...signals, ...stops].map(post), ...carSolids(cars)],
} satisfies PlacePlan

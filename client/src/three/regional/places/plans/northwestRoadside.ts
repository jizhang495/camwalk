import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'

// Girton Corner, looking towards Cambridge. The origin is the middle of the
// crossing w1552970674. +u runs down Huntingdon Road and +v faces Bunkers Hill.
// OSM December 2026 locates both parts of the signal crossing, the new cycle
// paths at the Girton Road mouth and both bus stops. The signs and island
// profiles are estimated from Geograph 5151269 (2016) and 6963261 (2021).
export const yaw = -Math.atan2(0.607, 0.795)
export const at = frameAt([-2100.38, -2434.22], yaw)
export const line = (...points: number[]) =>
  Array.from({ length: points.length / 2 }, (_, i) => at(points[2 * i], points[2 * i + 1]))
const turn = Math.PI / 2
type Post = [u: number, v: number, facing: number]
export const signals: Post[] = [
  [-2.42, -9.83, -turn],
  [1.85, -9.87, -turn],
  [-2.19, -1.97, -turn],
  [2.01, -1.94, -turn],
  [-1.98, 1.92, turn],
  [2.23, 1.93, turn],
  [-1.69, 8.63, turn],
  [2.61, 8.61, turn],
]
export const rails = [
  line(-5.5, -1.46, -2.64, -1.46, -2.43, 1.43, -5.32, 1.43),
  line(5.32, -1.46, 2.42, -1.46, 2.64, 1.43, 5.5, 1.43),
]
export const lamps: Post[] = [
  [-82, -10.58, 0],
  [-55, 7.87, Math.PI],
  [-21, -12.98, 0],
  [6.6, 10.81, Math.PI],
  [33.3, -14.34, 0],
  [51.6, 9.08, Math.PI],
  [77, 8.86, Math.PI],
  [104, 8.91, Math.PI],
]
export const stops: Post[] = [
  [-43.26, 8.52, -turn],
  [62.19, -9.17, turn],
]
export const give: Post = [33.64, -13.07, Math.PI + 0.31]
export const ahead: Post = [35.62, -12.34, Math.PI + 0.78]
export const left: Vec2[] = [
  [-75.3, -0.29],
  [-35.8, -0.27],
  [24, -0.25],
  [43.2, -0.49],
  [53.1, -0.14],
  [74.86, 0.24],
]
export const direction: Vec2 = [19.4, 0.35]
export const binSpot: Vec2 = [-41.81, 9.67]
export const cabinet: Vec2 = [-5.16, -13.4]
// Keep the stop flag in place and the shelter on its Cambridge side,
// beyond the front garden and central approach of w204826640.
export const shelter: Vec2 = [66.87, -10.59]
export const fence = line(-25.2, 15, -25.78, 11.74, -12.2, 11.37, 9.2, 11.42, 9.37, 16.7)
export const returnFence = line(18.82, 16.35, 18.77, 11.48, 43.6, 11.2, 61.6, 10.95, 61.68, 14.7)
export const college = line(
  -89.1,
  -11.5,
  -50.6,
  -12.19,
  -34,
  -12.41,
  -22.1,
  -13.52,
  -4.2,
  -14.12,
  9.5,
  -15.1,
  12.2,
  -17.6,
  14.5,
  -22.6
)
export const corner = line(
  31.58,
  -26.5,
  37.22,
  -19.51,
  41.25,
  -16.19,
  45.46,
  -13.87,
  49.43,
  -12.08,
  53.23,
  -11.87
)

// The understorey is broken at the two mapped paths through the grounds,
// the service entrance and the mouth of Bunkers Hill.
export const cover: NonNullable<PlacePlan['walls']> = [
  ['woodland-west', line(-86, -14.8, -63.4, -14.2, -43.8, -14.11, -34.2, -14.26), 2.06, 2.46],
  ['woodland-middle', line(-31, -14.28, -21.2, -14.92, -15.8, -14.68), 1.33, 2.96],
  ['woodland-east', line(-11.2, -15.37, -2.1, -16.3, 9.64, -17.53), 1.89, 3.34],
  ['corner-laurel', line(33.33, -26.14, 38.9, -20, 46.73, -15.76, 51.31, -13.82), 2.27, 3.19],
  ['garden-west', line(-24.55, 13.36, -11.24, 13.96, -3.28, 13.02), 1.87, 3.28],
  ['garden-east', line(21.41, 13.4, 27.72, 13.92, 40.9, 13.47, 47.62, 13.33), 2.24, 3.71],
]

type Solid = NonNullable<PlacePlan['solids']>[number]
const box = ([u, v]: Vec2, w: number, d: number): Solid[1] => [
  at(u - w / 2, v - d / 2),
  at(u + w / 2, v - d / 2),
  at(u + w / 2, v + d / 2),
  at(u - w / 2, v + d / 2),
]
const roads = ['w31476855', 'w1037522444', 'w1037522443', 'w10566429', 'w1037522447', 'w1458612065', 'w4076067']

export default {
  bounds: [-2177, -2500, -2011, -2358],
  ways: [
    ...roads,
    'w1552970674',
    'w1552970677',
    'w1552970678',
    'w1037522445',
    'w488764268',
    'w1458612067',
    'w1328845508',
    'w1458612066',
    'w240569145',
  ],
  unraised: roads,
  walls: [
    ['garden', fence, 0.11, 1.87],
    ['garden-return', returnFence, 0.11, 1.81],
    ['college', college, 0.09, 1.08],
    ['corner', corner, 0.13, 1.96],
    ...cover,
    ...rails.map((points, i): [string, Vec2[], number, number] => ['island-' + i, points, 0.07, 1.04]),
  ],
  solids: [
    ['cabinet', box(cabinet, 1.12, 0.5), 1.22],
    ['bin', box(binSpot, 0.5, 0.5), 1.07],
    ['shelter-back', box([shelter[0], shelter[1] - 0.58], 3.24, 0.09), 2.25],
    ['seat', box([shelter[0] - 0.25, shelter[1] - 0.36], 2.22, 0.28), 0.58],
    ...[-1, 1].map(
      (s): Solid => ['shelter-side-' + s, box([shelter[0] + 1.58 * s, shelter[1]], 0.08, 1.26), 2.25]
    ),
    ...[-1, 1].map(
      (s): Solid => ['direction-' + s, box([direction[0], direction[1] + 0.43 * s], 0.12, 0.12), 1.63]
    ),
    ...[...signals, ...lamps, ...stops, give, ahead].map(
      ([u, v], i): Solid => ['pole-' + i, box([u, v], 0.14, 0.14), 3]
    ),
    ...left.map((p, i): Solid => ['bollard-' + i, box(p, 0.25, 0.36), 1.05]),
  ],
  // Environment Agency 1 m last returns above terrain, TL4060. Crown spread,
  // smaller trees and trunk positions beneath the overhangs are estimates.
  // Dark, full crowns use evergreen forms. Species are unknown.
  trees: [
    [...at(-89.1, -20.9), 10.1, 10, 'Taxus'],
    [...at(-77, -21), 13.3, 13.2, 'Quercus ilex'],
    [...at(-68, -14.9), 9.3, 9.5, 'Taxus'],
    [...at(-60.5, -15.3), 5.1, 5],
    [...at(-53.1, -21.5), 12.3, 11.1],
    [...at(-47.2, -13.8), 8.7, 8.8, 'Taxus'],
    [...at(-38.1, -21), 9.1, 9.2],
    [...at(-33.5, -14.2), 11.6, 11.7, 'Quercus ilex'],
    [...at(-27.8, -22.1), 11.8, 11.7, 'Taxus'],
    [...at(-24.75, -14.18), 10.2, 8.65],
    [...at(-19.8, -21.2), 10.6, 8.7],
    [...at(-14.1, -22.2), 8.9, 7.4],
    [...at(-7.6, -15.5), 18.7, 15.9, 'Quercus ilex'],
    [...at(1.3, -18.9), 9.9, 9.7, 'Taxus'],
    [...at(10.3, -21.2), 10.6, 9.9],
    [...at(39.13, -21.4), 8.7, 9.2, 'Taxus'],
    [...at(44.2, -17.7), 11.9, 11.2, 'Quercus ilex'],
    [...at(49.1, -19.2), 16.1, 12.4],
    [...at(-89, 16), 21, 13.7],
    [...at(-79.1, 15.4), 12.8, 10],
    [...at(-65.3, 21), 19.3, 15.7, 'Quercus ilex'],
    [...at(-54.9, 19.2), 19.3, 15.5, 'Pinus'],
    [...at(-42, 19.1), 18.2, 14.5],
    [...at(-36.2, 15.3), 19.9, 15, 'Quercus ilex'],
    [...at(-21.2, 14.3), 21.2, 16.4, 'Quercus ilex'],
    [...at(-14.7, 13.2), 17.4, 13, 'Pinus'],
    [...at(-7.3, 15), 20, 15, 'Quercus ilex'],
    [...at(0.4, 13.1), 18, 12.2],
    [...at(6.4, 15), 16, 10.2],
    [...at(20.35, 13.1), 18.1, 15.7, 'Quercus ilex'],
    [...at(25, 13.42), 15.4, 10.6],
    [...at(41.27, 16.72), 10.7, 10.8, 'Taxus'],
    [...at(44.5, 12.7), 13.9, 12.8, 'Quercus ilex'],
    [...at(54.1, 12.8), 7.8, 7.7, 'Taxus'],
    [...at(62.3, 12.6), 8.1, 6.4],
    [...at(94.2, 17.2), 7.8, 7.8, 'Taxus'],
  ],
} satisfies PlacePlan

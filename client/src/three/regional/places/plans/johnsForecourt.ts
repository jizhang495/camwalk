import type { Vec2 } from '../../../../geo'
import { boxAt } from '../../laidStreet'
import type { PlacePlan } from '../../places'

// Forecourt of St John's College between the Chapel and the two ranges by Maufe.
// Read from:
//   https://www.geograph.org.uk/photo/1012092 (2008), fan setts, the lodge and its bicycles
//   https://www.geograph.org.uk/photo/1257529 (2009), cars, the cherry tree and the gate
//   https://www.geograph.org.uk/photo/7193884 (2021), cars before the Chapel
// Which cars stand there, and the exact places of the cherry trees' beds, are estimates.
export const ground: Vec2[] = [
  [46.35, -479.8],
  [44.85, -480.2],
  [43.15, -479.95],
  [42.1, -478.45],
  [39.5, -479.55],
  [38.5, -477.4],
  [37.5, -476.8],
  [35.6, -476.95],
  [25.15, -482.45],
  [24.3, -480.9],
  [18.6, -481.3],
  [8.5, -485.4],
  [4.3, -487.7],
  [6.85, -492.5],
  [-3.1, -497.8],
  [5.8, -514.9],
  [13.5, -510.75],
  [16.9, -510.75],
  [38.7, -499.75],
  [40.4, -496.05],
  [46.1, -493.55],
  [47.55, -492.6],
  [47.7, -491],
  [47.2, -489.95],
  [49, -489],
  [48.85, -487.45],
  [50.05, -486.5],
]
/** Planting at the foot of the Chapel, between the buttresses and along the organ chamber. */
export const beds: Vec2[][] = [
  [
    [35.4, -477.1],
    [25.2, -482.5],
    [25.6, -483.3],
    [35.9, -477.9],
  ],
  [
    [18.4, -480.3],
    [15.4, -481.85],
    [15.85, -482.75],
    [18.85, -481.2],
  ],
  [
    [13.9, -482.7],
    [9.8, -484.75],
    [10.25, -485.65],
    [14.35, -483.6],
  ],
]
/** Middle and radius of the round beds under the two trees. */
export const cherries: [x: number, z: number, r: number][] = [
  [25.7, -494.7, 1.7],
  [18.5, -498.5, 1.7],
]
// Along the Chapel the cars stand nose in, and before the east range they stand in a second row.
const nose = Math.atan2(-0.883, -0.469),
  range = Math.atan2(0.46, -0.888)
const row = (x: number, z: number, u: number): Vec2 => [x + 0.883 * u, z + 0.469 * u]
export const cars: { at: Vec2; yaw: number; paint: number }[] = [
  { at: row(27, -485.8, 0), yaw: nose, paint: 0 },
  { at: row(27, -485.8, 2.7), yaw: nose, paint: 3 },
  { at: row(27, -485.8, 5.5), yaw: nose + Math.PI, paint: 1 },
  { at: row(27, -485.8, -8.3), yaw: nose, paint: 4 },
  { at: row(27, -485.8, -11), yaw: nose + Math.PI, paint: 2 },
  { at: [6.6, -503.3], yaw: range, paint: 5 },
  { at: [7.9, -505.8], yaw: range + Math.PI, paint: 0 },
  { at: [22.5, -505.1], yaw: -0.467, paint: 2 },
]
/** Bicycles on hoops behind the railings and against the wall of the lodge. */
export const bikes = [
  ...[0, 1, 2, 3, 4, 5].map((i) => ({
    at: [45.35 + i * 0.27, -492.5 + i * 0.78] as Vec2,
    yaw: 0.35,
    kind: i * 5 + 2,
  })),
  ...[0, 1, 2, 3, 4].map((i) => ({
    at: [41.3 + i * 0.72, -494.75 + i * 0.32] as Vec2,
    yaw: Math.PI / 2 - 0.3,
    kind: i * 3 + 1,
  })),
]

export default {
  bounds: [-5, -517, 52, -475],
  trees: [
    [25.7, -494.7, 5.2, 5, 'Prunus'],
    [18.5, -498.5, 5.6, 5.4, 'Prunus'],
  ],
  solids: [
    ...cars.map(({ at, yaw }, i): [string, ReturnType<typeof boxAt>, number] => [
      'car-' + i,
      boxAt(at, yaw, 4.3, 1.8),
      1.45,
    ]),
    ...bikes.map(({ at, yaw }, i): [string, ReturnType<typeof boxAt>, number] => [
      'bike-' + i,
      boxAt(at, yaw, 1.7, 0.4),
      1,
    ]),
  ],
} satisfies PlacePlan

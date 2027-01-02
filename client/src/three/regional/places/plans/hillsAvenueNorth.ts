import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'
import { post } from '../../yardPlan'

// D06 B780. Metres south from Luard Road, then east from the centre
// of Hills Road. The axis changes by about half a metre by Blinco Grove.
export const yaw = Math.atan2(37.8, 99.4)
const across = frameAt([1473.5, 2190.1], yaw)
export const road = (s: number, east: number) => across(east, s)
export const court = frameAt([1521.8, 2258.6], Math.atan2(2.1, 7.3))
export const terrace = frameAt([1529.6, 2275.3], Math.atan2(7.8, 28.3))
export const sapling = road(94.9, 8.86)
// The posts stand behind the separate pavement. A kerb post here
// would stand in the red cycle track. Offsets and heights estimated.
export const lamps = [
  [-40.07, -8.37, 8.9],
  [-9.13, 8.59, 8.7],
  [34.75, -8.47, 8.83],
  [40.27, 8.54, 8.94],
]
export const poles = [
  { at: road(62.84, 9.12), height: 9.84 },
  { at: road(78.94, -8.78), height: 8.62 },
]
export const bayDepth = 0.68
export const bayHalf = 1.6
export const bays = [
  // Homerton Court. Return each wide bay against the mapped face.
  frameAt(court(0, -12.95), Math.atan2(2.1, 7.3) - Math.PI / 2),
  frameAt(court(7.6, 4.35), Math.atan2(2.1, 7.3) - Math.PI / 2),
  frameAt(court(11.17, 7.7), Math.atan2(2.1, 7.3)),
  frameAt(court(21.45, 4.07), Math.atan2(2.1, 7.3) + Math.PI / 2),
]

// Keep the side streets, the shared way to 237 and each residential
// approach open. The white posts are in the grass, clear of the red strip.
export const markers = [
  -11.7, -4.8, 2.4, 9.55, 16.7, 23.82, 30.95, 38.04, 45.1, 60.2, 74.85, 82, 89.15, 96.2,
].map((s) => road(s, 6.16))
export const thickets = [
  [road(-11.3, 11.55), road(3.3, 10.65), road(27.26, 10.76)],
  [road(27.26, 10.76), road(32.04, 10.82)],
  [road(36.21, 10.84), road(46.83, 10.92), road(50.32, 16.66)],
  [road(60.2, 10.67), road(65.5, 10.32)],
  [road(71.1, 10.39), road(83.5, 10.51)],
]
export const fencing = [
  [road(83.5, 10.51), road(102.04, 10.73), road(103.08, 15.82), terrace(1.62, 5.7)],
  [terrace(5.09, 5.95), terrace(11.84, 6.86)],
  [terrace(15.19, 7.07), terrace(20.25, 7.98)],
  [terrace(23.54, 8.3), terrace(29.47, 9.28)],
]

export default {
  homes: ['w172152119', 'w212737164'],
  bounds: [1424, 2078, 1562, 2295],
  trees: [
    // Break up the planting around the western garden drives. The smaller
    // trees and walls on the plots themselves are in the adjoining plans.
    [...road(-48, -10.93), 15.47, 11.43],
    [...road(-29.84, -10.77), 16.06, 12.32],
    [...road(-13.21, -11.38), 10.35, 8.14],
    [...road(12.57, -9.18), 12.8, 9.67],
    [...road(44.82, -10.6), 12.19, 10.42],
    [...road(51.48, -10.22), 14.83, 12.82],
    [...road(71.24, -10.27), 12.36, 11.12],
    [...road(76.68, -10.32), 10.65, 8.26],
    // The young tree in the 2023 view stands in front of the boarded
    // corner. Keep a clear strip past its stakes on the pavement.
    [...road(-43.89, 10.49), 14.72, 10.45],
    [...road(-27.63, 13.03), 12.75, 10.37],
    [...road(-6.27, 12.4), 11.34, 9.56],
    [...road(6.76, 11.87), 9.25, 7.95],
    [...road(16.84, 12.53), 10.67, 8.27],
    [...road(24.37, 11.66), 12.19, 9.53],
    [...road(30.36, 11.38), 8.56, 6.7],
    [...road(45.36, 12.81), 8.1, 5.44],
    [...road(62.4, 13.77), 8.32, 6.54],
    [...road(75.44, 14.03), 7.62, 5.97],
    [...road(81.66, 12.54), 7.84, 7.41],
    [...road(86.68, 16.37), 8.84, 6.99],
    [...sapling, 3.63, 1.92],
    [...road(98.5, 16.44), 14.94, 11.7],
  ],
  walls: [
    ...thickets.map((line, i): NonNullable<PlacePlan['walls']>[number] => ['hedge-' + i, line, 1.23, 2.04]),
    ...fencing.map((line, i): NonNullable<PlacePlan['walls']>[number] => ['boards-' + i, line, 0.115, 1.72]),
  ],
  solids: [
    ...lamps.map(([s, e, h], i): NonNullable<PlacePlan['solids']>[number] => [
      'lamp-' + i,
      post(road(s, e), 0.14),
      h,
    ]),
    ...poles.map(({ at, height }, i): NonNullable<PlacePlan['solids']>[number] => [
      'pole-' + i,
      post(at, 0.28),
      height,
    ]),
    ...markers.map((p, i): NonNullable<PlacePlan['solids']>[number] => ['marker-' + i, post(p, 0.11), 0.42]),
    ...bays.map((at, i): NonNullable<PlacePlan['solids']>[number] => [
      'bay-' + i,
      [at(-bayHalf, -0.02), at(bayHalf, -0.02), at(1, bayDepth), at(-1, bayDepth)],
      8.45,
    ]),
  ],
} satisfies PlacePlan

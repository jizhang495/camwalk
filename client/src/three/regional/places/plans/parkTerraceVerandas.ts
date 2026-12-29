import { boxAt, type Corners, parkedRow, ruler, solids } from '../../laidStreet'
import type { PlacePlan } from '../../places'

// Parker’s Piece from Parkside, David Howard, 25 June 2023.
// https://www.geograph.org.uk/photo/7523208
// Measure along segment 4 of Park Terrace towards Parkside. The seats face
// the lawn, in gaps in the mapped tree row beyond the cycleway w584422380.
// Distances are estimates from the alignment with those trunks.
const terrace = ruler([
  [609.2, 100.6],
  [669.3, -6.8],
])
export const yaw = terrace.yaw(0)
export const seats = [terrace.at(64.4, 8.62), terrace.at(84.4, 8.93)]
export const bins = [terrace.at(3.4, 8.85), terrace.at(72.2, 8.72)]
// Illustrative occupancy of the park-side kerb on this straight only.
// Leave gaps to cross and face the one-way traffic towards Parkside.
export const cars = parkedRow(
  terrace,
  [
    [0, 2.95],
    [terrace.long, 2.95],
  ],
  [
    [21.4, 0],
    [27.2, 4],
    [41.7, 6],
    [47.4, 2],
    [57.3, 3],
    [66.9, 7],
    [73.2, 4],
    [79.1, 0],
  ]
)

export default {
  homes: ['w172008805', 'w161131050'],
  bounds: [618, 30, 660, 103],
  // The row continues beyond the bend on the lawn side of w363806903.
  // EA 1 m lidar (11 Dec 2019) shows separate crowns of 8.69 and 8.17 m
  // above ground by Hobbs Pavilion. Estimate summer sizes from Howard
  // and the right edge of N Chadwick's July 2023 view across the Piece.
  // https://www.geograph.org.uk/photo/7873697
  trees: [
    [607.9, 133.9, 10.4, 8],
    [609.2, 149.9, 11.6, 8.9],
  ],
  solids: [
    ...solids.cars(cars),
    ...seats.map((p, i): [string, Corners, number] => ['bench-' + i, boxAt(p, yaw, 1.8, 0.6), 0.89]),
    ...bins.map((p, i): [string, Corners, number] => ['bin-' + i, boxAt(p, yaw, 0.6, 0.6), 1.4]),
  ],
} satisfies PlacePlan

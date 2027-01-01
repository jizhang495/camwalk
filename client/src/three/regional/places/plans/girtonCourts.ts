import type { Vec2 } from '../../../../geo'
import { box, on, type Grid } from '../../churchillCollegeGrids'
import type { PlacePlan } from '../../places'
import { at, tower } from './girtonAvenue'

// Campbell Court in the frame of the Duke Building's lawn elevation.
// The tables can move. Keep the diagonal between the two gates clear.
// https://www.girton.cam.ac.uk/sites/default/files/2021-09/map%20A3%20garden%20140619%20FINAL%20for%20college.pdf
export const campbell: Grid = { at: [-2274.2, -2655.6], yaw: -0.66933 }
export const courtTables: Vec2[] = [
  [5.25, -12.05],
  [10.94, -16.84],
]
export const laurels: [number, number, number, number] = [9.2, -15.42, 13.93, -12.9]

// The western terrace and the lawn follow the 2026 restoration, in the
// same frame as the Tower Drive approach. Keep the east path to the gate.
// https://www.girton.cam.ac.uk/news/cloister-court-plaque
export const terrace: Vec2[] = [
  [-35.16, -27.9],
  [-35.05, -35.07],
  [-35.21, -41.44],
]
export const pool: Grid = { at: at(29.35, -61.53), yaw: tower.yaw + 0.041 }
export const seat: Vec2 = [18.12, -61.47]

// The private ranges and service buildings share the Tower Wing approach.
export default {
  bounds: [-2344, -2780, -2233, -2650],
  trees: [
    [...on(campbell, 10.62, -14.38), 3.24, 1.36, 'Photinia'],
    [...on(campbell, 12.97, -14.83), 3.48, 1.58, 'Photinia'],
  ],
  solids: [
    ['pool-bench', box(tower, seat[0] - 0.31, seat[1] - 1.09, seat[0] + 0.31, seat[1] + 1.09), 0.91],
    ...terrace.map(([u, v], i): NonNullable<PlacePlan['solids']>[number] => [
      'court-table-' + i,
      box(tower, u - 0.68, v - 0.83, u + 0.68, v + 0.83),
      0.83,
    ]),
    ['laurels', box(campbell, ...laurels), 1.24],
    ...courtTables.map(([u, v], i): NonNullable<PlacePlan['solids']>[number] => [
      'study-table-' + i,
      box(campbell, u - 0.86, v - 0.81, u + 0.86, v + 0.81),
      0.9,
    ]),
  ],
  homes: [
    'w155223718',
    'w155223721',
    'w155223722',
    'w155223723',
    'w155223724',
    'w155223725',
    'w155223728',
    'w155223730',
    'w155223732',
    'w155223735',
    'w155223737',
    'w155223738',
    'w155223740',
    'w155223745',
    'w155223746',
    'w155223755',
    'w155223763',
    'w155223764',
    'w155223765',
    'w273081503',
    'w274229458',
    'w61568822',
    'w61737337',
  ],
} satisfies PlacePlan

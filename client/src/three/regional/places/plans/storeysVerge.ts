import type { Vec2 } from '../../../../geo'
import { solids } from '../../laidStreet'
import type { PlacePlan } from '../../places'

// The north pavement stays open outside the planted bank. Tall trees by
// Storey’s Way and lower trees in front of Benians Court are distinct in
// the EA December 2019 returns. Heights away from the peaks are estimated.
export const planting: Vec2[][] = [
  [
    [-948.9, -830.5],
    [-940, -830.9],
    [-932.5, -830.6],
    [-926.6, -830.9],
  ],
  [
    [-916.8, -830.5],
    [-909.8, -830.4],
    [-899.6, -831.4],
  ],
  [
    [-894.7, -829.9],
    [-886.5, -830.9],
    [-876.5, -830.4],
    [-869.9, -830],
  ],
  [
    [-869.4, -830],
    [-861.2, -830.6],
    [-851.4, -830.7],
  ],
  [
    [-846.7, -830.4],
    [-840, -830.3],
    [-836.8, -829.75],
  ],
  // Keep the approach around the south corner of w148315495 clear.
  [
    [-833.4, -829.2],
    [-826.8, -828.4],
  ],
]
export const stops: Vec2[] = [
  [-870.9, -824.4],
  [-889.6, -814.7],
]
export const lamps: [at: Vec2, yaw: number][] = [
  [[-942.6, -814.8], Math.PI],
  [[-904.6, -823.67], 0],
  [[-864.5, -824.4], -0.066],
  [[-826.9, -811.8], 3.01],
]

// Additional trunks in the gaps between the mature trees in fullerWay.
const young: [number, number, number, number][] = [
  [-894.7, -832.2, 8.3, 7.4],
  [-877.6, -832.5, 8.9, 7.4],
  [-870.3, -831.2, 6.6, 5.7],
  [-856.2, -830.8, 8.8, 6.7],
]
// Both groups have low dense branches visible from the opposite footway.
export const lowTrees: [number, number, number, number][] = [
  ...young,
  [-890.9, -830.6, 9.5, 6.5],
  [-884.1, -831.1, 9.2, 7.8],
  [-874.1, -830.4, 8.7, 6.2],
  [-861.4, -831.7, 11.7, 9.4],
]

export default {
  bounds: [-951, -837, -825, -810],
  trees: [
    [-945, -834.1, 15.5, 10.4],
    [-939.1, -840.3, 17, 11.2],
    [-934.9, -834.7, 16.5, 10.4],
    [-929.4, -836, 16.8, 9.6],
    [-926.8, -831.5, 10, 6.5],
    [-907.8, -830.8, 10.2, 6.5],
    ...young,
    [-844.3, -831.7, 6.5, 5.8],
    [-836.7, -830.1, 5.8, 5.4],
  ],
  walls: planting.map((line, i): [string, Vec2[], number, number] => ['bank-' + i, line, 1.35, 1.65]),
  solids: [
    ...solids.posts('stop', stops, 0.15, 2.94),
    ...solids.posts(
      'lamp',
      lamps.map(([point]) => point),
      0.18,
      9.8
    ),
  ],
} satisfies PlacePlan

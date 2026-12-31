import type { Vec2 } from '../../../../geo'
import { boxAt, type Corners, ruler, solids } from '../../laidStreet'
import type { PlacePlan } from '../../places'

// Stephen Taylor Court, King's College, opened 2022. The 2019 survey predates
// this layout. Young trees and bicycle stands follow the FCBStudios site plan,
// with clearances adjusted to the mapped garden paths. Heights are estimates.
export const racks: [a: Vec2, b: Vec2, count: number, occupied: number[]][] = [
  [[-824.5, 829.88], [-823.64, 822.21], 8, [0, 1, 2, 3, 5, 6]],
  [[-820.08, 858.84], [-814.54, 861.15], 6, [0, 2, 3, 4]],
  [[-785.18, 863.06], [-780.25, 862.16], 5, [1, 2]],
  [[-811.38, 810.98], [-805.69, 811.39], 6, []],
  [[-786.86, 812.72], [-781.17, 813.13], 6, []],
]
export const lights: Vec2[] = [
  [-828.69, 830.68],
  [-822.53, 821.12],
  [-805.84, 839.21],
  [-803.68, 843.23],
  [-809.47, 852.02],
  [-791.82, 830.88],
  [-791.12, 842.68],
  [-795.63, 854.11],
  [-809.94, 869.93],
  [-802.34, 870.88],
  [-790.28, 870.8],
  [-815.28, 867.66],
  [-797.35, 811.15],
  [-794.55, 811.33],
]
export const benches: [Vec2, number][] = [
  [[-833.82, 832.07], -0.11],
  [[-794.95, 832.08], -1.67],
]
export const borders: [Vec2, Vec2][] = [
  [
    [-811.95, 809.54],
    [-806.82, 809.91],
  ],
  [
    [-804.61, 810.07],
    [-797.15, 810.6],
  ],
  [
    [-794.78, 810.76],
    [-784.3, 811.51],
  ],
  [
    [-781.97, 811.67],
    [-780.47, 811.78],
  ],
  // Low seating edge in front of Building B. Leave the two entrances clear.
  [
    [-789.73, 818.52],
    [-790.54, 829.19],
  ],
  [
    [-790.65, 831.25],
    [-790.88, 834.5],
  ],
  [
    [-790.88, 834.54],
    [-790.02, 847.34],
  ],
  [
    [-789.47, 850.52],
    [-787.72, 860.75],
  ],
]

// The four raised allotment beds fan out across Holmcroft's south terrace.
// Keep a gap between their front ends and the mapped path w1564132014.
const arc = (degrees: number, r: number): Vec2 => {
  const t = ((degrees + 3.19) * Math.PI) / 180
  return [-837.33 + r * Math.cos(t), 869.41 + r * Math.sin(t)]
}
export const terrace: Vec2[] = [
  [-841.53, 866.55],
  [-829.39, 867.18],
  ...Array.from({ length: 19 }, (_, i) => arc(i * 10, 9.65)),
]
export const allotments = [
  [11, 39],
  [51, 84],
  [96, 129],
  [141, 169],
].map(([from, to]) =>
  Array.from({ length: 3 }, (_, i): Corners => {
    const a = from + ((to - from) * i) / 3,
      b = from + ((to - from) * (i + 1)) / 3
    return [arc(a, 5.48), arc(a, 8.96), arc(b, 8.96), arc(b, 5.48)]
  })
)

export default {
  bounds: [-848, 808, -778, 880],
  ways: ['w209354823', 'w1564054867', 'w1564132011', 'w1564132012', 'w1564132013', 'w1564132014'],
  trees: [
    // Central lawn w1564054870. The drives and diagonal footpaths remain open.
    [-797.03, 817.11, 3.66, 2.51],
    [-792.73, 817.82, 4.17, 2.92],
    [-799.02, 821.04, 3.23, 2.81],
    [-797.13, 830.68, 3.74, 3.01],
    [-792.22, 836.08, 3.92, 2.86],
    [-802.15, 842.04, 4.17, 3.21],
    [-795.52, 844, 3.18, 2.71],
    [-799.68, 849.58, 4.51, 3.76],
    [-802.49, 855.01, 4.03, 3.34],
    [-794.55, 860.19, 3.8, 3.14],
    [-806.21, 862.98, 3.44, 2.72],
    [-791.02, 864.46, 3.12, 2.39],
    // Older trees in the west garden between Croft Gardens House and Holmcroft.
    [-824.04, 811.97, 8.55, 5.95],
    [-833.52, 835.83, 10.74, 8.88],
    [-842.74, 845.23, 12.32, 9.51],
    [-833.41, 848.02, 9.46, 7.53],
    [-826.17, 846.37, 6.01, 4.3],
    // Rear garden w1564054871.
    [-820.08, 885.35, 9.18, 6.89],
    [-813.75, 888.46, 6.03, 4.86],
    [-805.4, 890.43, 11.69, 8.93],
    [-797.22, 889.43, 7.68, 5.85],
    [-790.91, 887.65, 9.41, 6.92],
    [-784.33, 890.21, 11.43, 8.6],
  ],
  solids: [
    ...solids.posts(
      'loggia',
      [
        [-829.54, 865.05],
        [-829.68, 867.62],
        [-833.1, 867.42],
        [-836.31, 867.25],
        [-839.56, 867.06],
        [-841.09, 866.98],
      ],
      0.11,
      2.83
    ),
    ...allotments.flat().map((p, i): [string, Corners, number] => ['allotment-' + i, p, 0.51]),
    ...solids.posts('light', lights, 0.13, 0.98),
    ...benches.map(([p, yaw], i): [string, Corners, number] => ['bench-' + i, boxAt(p, yaw, 2.6, 0.67), 0.46]),
    ...racks.map(([a, b, , occupied], i): [string, Corners, number] => {
      const line = ruler([a, b])
      const depth = occupied.length ? 1.72 : 0.78
      return ['rack-' + i, boxAt(line.at(line.long / 2, 0), line.yaw(0), line.long - 0.26, depth), 0.83]
    }),
  ],
  walls: borders.map((line, i): [string, Vec2[], number, number] => ['border-' + i, line, 0.25, 0.36]),
} satisfies PlacePlan

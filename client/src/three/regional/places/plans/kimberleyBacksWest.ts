import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { feet, slantedGardens, until, type Slanted } from '../../slantedGardens'
import { guards, merge, type Yard } from '../../yardPlan'

// The back gardens of 1 to 57 Kimberley Road. They end at the fence which
// plans/pretoriaGardens.ts draws behind the gardens of Pretoria Road.
//
// Measured on the Environment Agency 1 m height survey of 11 December 2019: the
// shorter gardens of 1 to 7, the sheds and the trees. Sheds stand about as far
// from the fence as in the survey. Party lines run on from the walls of the houses.
// Estimates: terraces, paths, beds, shrubs, and the make and height of the fences.

const back: [Vec2, Vec2] = [
  [811.1, -1135],
  [809.8, -1003],
]
const near: Slanted['lines'] = until(
  [
    [864.7, -1151.7],
    [863.9, -1144.3],
    [863.4, -1139.2],
    [862.9, -1134.5],
    [862.5, -1130.2],
  ],
  [-1, -0.085],
  [
    [829.3, -1156],
    [829.3, -1130],
  ]
)
near[0][1] = [829.3, -1151.6]
const row: Slanted['lines'] = until(
  [
    [862.5, -1130.2],
    [862, -1125.7],
    [861.3, -1120.4],
    [860.9, -1114.2],
    [860.5, -1108],
    [860.2, -1101.8],
    [859.5, -1095.8],
    [858.8, -1089.6],
    [858, -1083.5],
    [856.9, -1076.8],
    [855.9, -1070.3],
    [855, -1064.7],
    [854.5, -1060.4],
    [854, -1055.7],
    [853.5, -1051.1],
    [853, -1046.5],
    [852.5, -1042],
    [852, -1037.3],
    [851.1, -1031.7],
    [849.7, -1023.3],
    [848.7, -1015.3],
    [848, -1010.4],
    [847.3, -1005.5],
  ],
  [-1, -0.085],
  back
)
const corner: Slanted['lines'] = [
  [
    [847.3, -1005.5],
    [822.2, -1007.65],
  ],
  [
    [846.5, -999],
    [822.2, -1001.2],
  ],
]
const felt = 'matte:#55585a',
  // Doors look to the houses.
  east = Math.PI / 2 + 0.1
const rest: Yard = {
  edges: [
    {
      kind: 'hedge',
      line: [
        [844.4, -1153.9],
        [829.5, -1151.7],
      ],
      height: 1.7,
      tint: '#4b6a38',
    },
    { kind: 'board', line: feet(near), height: 1.8, tint: '#86755d' },
    // Side of the Hamilton Road gardens.
    {
      kind: 'board',
      line: [
        [829.3, -1133.02],
        [811.2, -1134.5],
      ],
      height: 1.75,
      tint: '#7d6c56',
    },
    // Garden of 57, up to its wall on Aylestone Road.
    {
      kind: 'board',
      line: [
        [822.2, -1007.6],
        [822.2, -990.2],
        [827.2, -989.5],
      ],
      height: 1.75,
      tint: '#8a7558',
    },
  ],
  sheds: [
    { at: [830.8, -1147.2], yaw: east, size: [3.8, 2.2, 1.8, 2.2], walls: 'matte:#7a6650', roof: felt },
    {
      at: [814.4, -1121],
      yaw: east,
      size: [4.6, 5, 2.4, 2.4],
      walls: 'gault:#b3a27c',
      roof: 'metal:#83888a',
      door: '#4c5b52',
    },
    { at: [813.2, -1115.2], yaw: east, size: [4.4, 2.5, 2.2, 2.7], walls: 'matte:#6c6d5d', roof: felt },
    { at: [813.6, -1102.4], yaw: east, size: [4.6, 3.6, 2.3, 2.9], walls: 'matte:#86735a', roof: felt },
    {
      at: [813.6, -1096.4],
      yaw: east,
      size: [4.4, 3.6, 2.5, 3.2],
      walls: 'brick:#8d6351',
      roof: 'slate:#73706c',
    },
    {
      at: [814, -1090.3],
      yaw: east,
      size: [4.8, 4.6, 2.6, 4.1],
      walls: 'gault:#b3a27c',
      roof: 'slate:#73706c',
      door: '#e8e6de',
    },
    { at: [812.4, -1077], yaw: east, size: [4.4, 2.3, 1.9, 2.3], walls: 'matte:#746049', roof: felt },
    { at: [813, -1061.8], yaw: east, size: [3, 4, 2.2, 2.6], walls: 'matte:#7d6b55', roof: felt },
    { at: [813, -1057.3], yaw: east, size: [3, 4, 2.2, 2.7], walls: 'matte:#68705f', roof: felt },
    {
      at: [812.8, -1048.2],
      yaw: east,
      size: [3.2, 3, 2.5, 3.1],
      walls: 'brick:#8d6351',
      roof: 'slate:#73706c',
    },
    { at: [824.4, -997.6], yaw: east, size: [4.4, 2.6, 1.8, 2.1], walls: 'matte:#7a6650', roof: felt },
  ],
}
export const yard = merge(
  slantedGardens({ lines: near, rears: [16, 17, 16, 17.1], seed: 7, skip: [0] }),
  slantedGardens({
    lines: row,
    rears: [
      17.1, 14, 16, 14.8, 17, 16.5, 16.5, 16, 13.3, 14.2, 17, 13.7, 15, 15, 17.5, 17.5, 15, 14, 16.6, 15, 15,
      15,
    ],
    seed: 5,
    skip: [0],
    thin: 4,
  }),
  slantedGardens({ lines: corner, rears: [14.6], seed: 8, skip: [0] }),
  rest
)
const { walls, solids } = guards(yard)

export default {
  bounds: [809, -1156, 854, -989],
  trees: [
    [829.6, -1122.9, 8.4, 4],
    [819.5, -1083.2, 6.3, 4],
    [817.8, -1040.4, 7.6, 3.8],
    [830.6, -1079.6, 4.6, 3.8],
  ],
  walls,
  solids,
} satisfies PlacePlan

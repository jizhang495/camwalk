import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { feet, slantedGardens, until, type Slanted } from '../../slantedGardens'
import { guards, merge, type Yard } from '../../yardPlan'

// The back gardens of 2 to 54 Kimberley Road.
//
// Measured on the Environment Agency 1 m height survey of 11 December 2019: the
// boundary behind the gardens, the hedge behind 14 and 16, the larger sheds and
// the trees. Party lines run on from the walls of the houses.
// Estimates: terraces, paths, beds, shrubs, and the make and height of the fences.

const near: Slanted['lines'] = [
  [
    [882.5, -1154.6],
    [908, -1153],
  ],
  [
    [882.2, -1148.3],
    [908, -1146.8],
  ],
  [
    [881.9, -1142.4],
    [908, -1140.9],
  ],
]
const north: Slanted['lines'] = [
  [
    [881.9, -1142.4],
    [917.9, -1140.3],
  ],
  ...until(
    [
      [881.5, -1136.6],
      [881, -1130],
      [880.4, -1123.4],
      [880, -1117],
      [879.5, -1110.7],
      [879, -1104.3],
    ],
    [1, 0.065],
    [
      [917.9, -1140],
      [917.4, -1101],
    ]
  ),
]
const south: Slanted['lines'] = [
  north.at(-1)!,
  ...until(
    [
      [878.2, -1098.3],
      [877.3, -1092.6],
      [876.2, -1086.4],
      [875.4, -1080.5],
      [874.4, -1074.1],
    ],
    [1, 0.115],
    [
      [917.4, -1101],
      [913.4, -1068],
    ]
  ),
  ...until(
    [
      [873.7, -1068.5],
      [872.9, -1062.6],
      [872.2, -1057.2],
      [871.3, -1051.4],
      [870.7, -1046.4],
      [870.1, -1041.5],
      [869.5, -1035.3],
      [868.8, -1029.6],
      [868.3, -1025],
      [867.7, -1019.6],
      [867.1, -1014.6],
      [866.3, -1007.3],
    ],
    [1, 0.115],
    [
      [912.4, -1066],
      [911, -1002],
    ]
  ),
]
const corner: Slanted['lines'] = [
  [
    [866.3, -1007.3],
    [886.8, -1004.9],
  ],
  [
    [864.7, -996.6],
    [886.8, -994.1],
  ],
  [
    [864.2, -984.8],
    [886.8, -982],
  ],
]
const felt = 'matte:#55585a',
  // Doors look to the houses.
  west = -Math.PI / 2 - 0.1
const rest: Yard = {
  edges: [
    // Hedge beside Hamilton Road, behind the pavement.
    {
      kind: 'hedge',
      line: [
        [881.6, -1157.6],
        [890, -1158.8],
        [908, -1160.6],
      ],
      height: 1.5,
      tint: '#4b6a38',
    },
    { kind: 'board', line: [[908, -1160], ...feet(near)], height: 1.8, tint: '#7d6c56' },
    { kind: 'board', line: feet(north), height: 1.75, tint: '#86755d' },
    { kind: 'board', line: feet(south), height: 1.7, tint: '#7b6b55' },
    {
      kind: 'leaves',
      line: [
        [916.2, -1122.4],
        [916, -1110.6],
      ],
      height: 2.4,
      depth: 1.4,
      tint: '#4f6b3a',
    },
    // 54 and its side garden, behind the pavement of Aylestone Road.
    { kind: 'board', line: feet(corner), height: 1.75, tint: '#8a7558' },
    {
      kind: 'wall',
      line: [
        [864.9, -984.7],
        [886.6, -981.9],
      ],
      height: 1.6,
      tint: 'gault:#ad9a72',
      coping: 'gault:#94825f',
    },
  ],
  sheds: [
    {
      at: [900.3, -1132.6],
      yaw: west,
      size: [4.6, 2.8, 2.3, 2.3],
      walls: 'gault:#b3a27c',
      roof: 'metal:#83888a',
      door: '#e8e6de',
    },
    { at: [912.6, -1133.4], yaw: west, size: [4.4, 3.4, 1.7, 2], walls: 'matte:#7a6650', roof: felt },
    {
      at: [902.8, -1086.6],
      yaw: 0,
      size: [2.2, 4.6, 1.3, 1.9],
      walls: 'matte:#7a6650',
      roof: 'glass',
      glass: true,
    },
    { at: [915, -1083.6], yaw: west, size: [4.2, 2.6, 2.3, 2.9], walls: 'matte:#6f6351', roof: felt },
    {
      at: [914.4, -1077.4],
      yaw: west,
      size: [4, 2.8, 2.4, 3.2],
      walls: 'brick:#8d6351',
      roof: 'slate:#73706c',
    },
    { at: [909.9, -1061.2], yaw: west, size: [4.2, 3, 2.1, 2.5], walls: 'matte:#746049', roof: felt },
    { at: [909.7, -1043.6], yaw: west, size: [4, 3, 2.4, 3.2], walls: 'gault:#b3a27c', roof: 'slate:#73706c' },
    { at: [909.4, -1034.4], yaw: west, size: [4.2, 3, 2.2, 2.7], walls: 'matte:#68705f', roof: felt },
    // Flat-roofed room which fills the width of the garden of 46.
    {
      at: [900, -1018.9],
      yaw: west,
      size: [4.3, 7, 2.6, 2.6],
      walls: 'matte:#8d7a60',
      roof: 'metal:#6d7376',
      door: '#3d4447',
    },
    { at: [884.9, -990.4], yaw: west, size: [4.4, 2.4, 2.1, 2.6], walls: 'matte:#7d6b55', roof: felt },
  ],
}
export const yard = merge(
  slantedGardens({ lines: near, rears: [14.9, 15], seed: 4, skip: [2] }),
  slantedGardens({ lines: north, rears: [15.5, 15.5, 16, 14.8, 15.5, 15.3], seed: 9, thin: 3 }),
  slantedGardens({
    lines: south,
    rears: [15.3, 15.7, 14.8, 15.8, 15.5, 16, 14.9, 15.1, 15, 14.6, 15.3, 15.5, 15, 15.5, 15.5, 15.4, 15.4],
    seed: 2,
    skip: [0],
    thin: 3,
  }),
  slantedGardens({ lines: corner, rears: [17.5, 17], seed: 6, skip: [0, 2], deep: 2 }),
  rest
)
const { walls, solids } = guards(yard)

export default {
  bounds: [864, -1162, 920, -981],
  trees: [
    [913.4, -1098.4, 8, 4.4],
    [910.4, -1078.8, 4.9, 4],
    [906.8, -1048.6, 6.4, 5],
    [902.5, -1036.4, 6.8, 4.4],
    [893.2, -1015.6, 6.3, 4],
    [905.5, -1001, 7.7, 3.4],
    [890.6, -999.4, 8.8, 3.6],
    [881.4, -984.9, 6.5, 3.6],
    // In front of 17 Aylestone Road.
    [894.2, -982.6, 9.3, 3.8],
    [901.6, -984, 10, 5],
  ],
  walls,
  solids,
} satisfies PlacePlan

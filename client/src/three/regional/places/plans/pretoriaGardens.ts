import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { gardenRow, guards, merge, post, type Yard } from '../../yardPlan'

// The back gardens of Pretoria Road and the passage w587485537 from Ferry Path.
//
// Measured on the Environment Agency 1 m height survey of 11 December 2019:
// the party lines, the back boundary between Pretoria Road and Kimberley Road,
// the bent garden line of 41 to 45, every shed and every tree.
// Estimates: terraces, paths, beds, shrubs, and the make and height of the fences.

/** Line of the fences along Ferry Path, which places/ferryPath.ts draws. */
const lane = 719.3
const west = gardenRow({
  parties: [
    -1137, -1130.7, -1125.2, -1118.8, -1112.9, -1107, -1101, -1094.5, -1088.5, -1082.4, -1076.5, -1070, -1064.2,
    -1058.5, -1051.8, -1046.8, -1041.7, -1036.3, -1031,
  ],
  rears: [
    741.1, 741.1, 740.7, 737.3, 737.3, 739.2, 739.3, 741.5, 741.5, 741.6, 738.5, 737.5, 737.5, 740.4, 740.4, 738.7,
    740.9, 741,
  ],
  // The white outbuilding takes the end of the first two gardens.
  foot: [723.9, 723.9, ...Array<number>(16).fill(lane)],
  skip: [0],
  seed: 3,
})
/** 41, 43 and 45, south of the passage. */
const corner = gardenRow({
  parties: [-1013.7, -1007.9, -1002.3, -996.5],
  rears: [740.8, 740.5, 737.6],
  foot: [717.3, 717.2, 722.5],
  skip: [0, 3],
  seed: 11,
})
const back = (z: number) => 811 - ((z + 1142) / 145) * 1.5
const eastParties = [
  -1141.6, -1133.3, -1126.6, -1120.4, -1115.4, -1110.1, -1104.9, -1100.6, -1095.5, -1089.4, -1083.5, -1077.4,
  -1071.2, -1065.2, -1059.6, -1052.6, -1046.4, -1040.4, -1034.5, -1029, -1021.2, -1013.8, -1008, -1002.8, -997,
]
const east = gardenRow({
  parties: eastParties,
  rears: [
    791.9, 795, 793, 795.6, 794.8, 794.9, 789.3, 795, 788.9, 788.9, 789.1, 792, 792.6, 792.6, 788.6, 795.7, 791.1,
    792.6, 792.6, 790.9, 789.1, 791.8, 791.9, 791,
  ],
  foot: eastParties.slice(1).map((z) => back(z)),
  skip: [0, 24],
  seed: 5,
})

export const passage: [north: Vec2[], south: Vec2[]] = [
  [
    [721.6, -1018.25],
    [746.6, -1018.4],
  ],
  [
    [718.4, -1013.7],
    [740.8, -1013.6],
  ],
]
const felt = '#55585a',
  quarter = Math.PI / 2
const rest: Yard = {
  edges: [
    { kind: 'palings', line: passage[0], height: 1.75, tint: '#8d7a60' },
    { kind: 'palings', line: passage[1], height: 1.8, tint: '#7f6f5a' },
    // Behind the gardens of 41 to 45, toward The Taka and the river path.
    {
      kind: 'board',
      line: [
        [717.4, -1013.4],
        [717.1, -994],
        [721, -991.6],
        [726, -992.1],
        [731, -994.6],
        [735, -998.4],
        [737.6, -999.4],
      ],
      height: 1.8,
      tint: '#86755d',
    },
    // The back boundary, along the sheds of both roads.
    {
      kind: 'board',
      line: [-1141.6, -1105.5, -1066, -1052.2, -1029, -1003].map((z): Vec2 => [back(z), z]),
      height: 1.7,
      tint: '#7b6b55',
    },
    // Side of the last garden, beside Aylestone Road.
    {
      kind: 'wall',
      line: [
        [791.6, -994.2],
        [809.4, -992.8],
        [809.2, -996],
      ],
      height: 1.75,
      tint: 'gault:#ad9a72',
      coping: 'gault:#94825f',
    },
  ],
  sheds: [
    // Against the fences of Ferry Path.
    { at: [720.75, -1123.5], yaw: quarter, size: [2, 1.9, 1.75, 2.1], walls: 'matte:#7a6650', roof: 'matte:' + felt },
    { at: [721.1, -1099.9], yaw: quarter, size: [2.4, 2.1, 1.7, 2], walls: 'matte:#6c6d5d', roof: 'matte:' + felt },
    { at: [720.6, -1090.6], yaw: quarter, size: [2.6, 1.6, 2.3, 2.3], walls: 'brick:#8d6351', roof: 'matte:' + felt },
    { at: [727.8, -1061.2], yaw: quarter, size: [2, 2.6, 2.1, 2.7], walls: 'matte:#86735a', roof: 'matte:' + felt },
    // Low rooms behind 27 and 17, which the map leaves out.
    { at: [740.1, -1073.9], yaw: -quarter, size: [4.4, 3.2, 3.1, 3.1], walls: 'gault:#b3a27c', roof: 'metal:#83888a', door: '#e8e6de' },
    { at: [739.6, -1044.4], yaw: -quarter, size: [4.6, 1.9, 2.8, 2.8], walls: 'gault:#b3a27c', roof: 'metal:#83888a', door: '#4c5b52' },
    // Behind 18, 30 and at the foot of the east gardens.
    { at: [792, -1098], yaw: quarter, size: [4.7, 5.2, 2.9, 2.9], walls: 'gault:#b3a27c', roof: 'metal:#83888a', door: '#e8e6de' },
    { at: [790.5, -1074.3], yaw: quarter, size: [5.2, 3, 3, 3], walls: 'gault:#b3a27c', roof: 'metal:#83888a', door: '#e8e6de' },
    { at: [798.5, -1058.6], yaw: 0, size: [3.8, 2.2, 1.35, 1.95], walls: 'matte:#7a6650', roof: 'glass', glass: true },
    { at: [808.75, -1056.2], yaw: -quarter, size: [3.4, 2, 2.1, 2.5], walls: 'matte:#746049', roof: 'matte:' + felt },
    { at: [808.6, -1062.6], yaw: -quarter, size: [5, 2.4, 2.7, 3.1], walls: 'brick:#8d6351', roof: 'slate:#73706c' },
    { at: [808.75, -1037.7], yaw: -quarter, size: [3.2, 2.2, 1.9, 2.3], walls: 'matte:#68705f', roof: 'matte:' + felt },
    { at: [806, -998.6], yaw: -quarter, size: [4.6, 3.6, 2.1, 2.4], walls: 'matte:#7d6b55', roof: 'matte:' + felt },
  ],
}

export const yard = merge(west, corner, east, rest)
const { walls, solids } = guards(yard)

/** Post of the notice to cyclists beside the flank of 41. */
export const notice: Vec2 = [755.1, -1013.62]

export default {
  bounds: [716, -1143, 812, -991],
  trees: [
    [728.5, -1121.8, 10.1, 6.2],
    [721.8, -1056, 4.5, 3],
    [729.5, -1022.6, 5.4, 3.6],
    [731.6, -1055, 3.7, 2.8],
    [734, -1068.3, 3.8, 2.6],
    [725.5, -1011.2, 9.4, 5],
    [720.4, -1010.6, 6.8, 4.2],
    [719.8, -999.6, 6.5, 4.2],
    [795.5, -1016.6, 5.2, 3.6],
    [801.2, -1016.6, 6.2, 4.2],
    [807.4, -1016.8, 9, 5.8],
    [807.6, -1031.4, 6.5, 4.4],
    [807.2, -1005.4, 8, 5],
    [798, -1043, 3.5, 2.8],
    [803.5, -1079.4, 3.6, 2.8],
    [806.5, -1086, 4.3, 3.2],
    [808.4, -1080.6, 7.7, 5],
    [807.6, -1043, 7.7, 5],
    [797, -1137, 4.1, 3],
    [798.6, -1118, 3.6, 2.8],
    [807, -1129.4, 4.4, 3.4],
  ],
  walls,
  solids: [...solids, ['cycle-notice', post(notice), 2.3]],
} satisfies PlacePlan

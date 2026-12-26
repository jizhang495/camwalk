import type { Vec2 } from '../../../../geo'
import type { HomeOptions } from '../../homeTypes'
import type { PlacePlan } from '../../places'

// Ferry Path between Hamilton Road and the river, w3994640. The west side is
// the garden walls of its homes. See streets/w3994640.ts.
// The east side is the ends of the gardens of Pretoria Road.
//
// Positions of the fences, hedges, trees and of the white outbuilding:
// Environment Agency 1 m height survey, 11 December 2019, moved 2.3 m west to
// the outlines of the map.

/** A point beside the path: map Z and metres east of its mapped line. */
export const beside = (z: number, r: number): Vec2 => [717.3 - (1.4 * (z + 1135.5)) / 119.6 + r, z]
const run = (from: number, to: number, r: number): Vec2[] => [beside(from, r), beside(to, r)]

export type Fence = {
  from: number
  to: number
  height: number
  tint: string
  /** Middle of each garden door, by map Z. */
  doors?: number[]
  /** Open rails along the top. */
  lattice?: boolean
}
/** Along the line of the garden ends, from north to south. */
export const line = 1.95
export const fences: Fence[] = [
  { from: -1125.2, to: -1116.5, height: 1.85, tint: '#7b4a3b', doors: [-1118.4] },
  { from: -1116.5, to: -1110.2, height: 1.7, tint: '#9c7f5b' },
  { from: -1110.2, to: -1092.4, height: 1.75, tint: '#857460', doors: [-1099.3] },
  { from: -1092.4, to: -1076.6, height: 1.8, tint: '#8a7a66', doors: [-1079.4] },
  { from: -1076.6, to: -1059.4, height: 1.75, tint: '#94805f', doors: [-1070.8] },
  { from: -1059.4, to: -1044.2, height: 1.8, tint: '#7d705f', doors: [-1057] },
  { from: -1044.2, to: -1030.6, height: 1.8, tint: '#87765f', doors: [-1035], lattice: true },
  { from: -1030.6, to: -1018.4, height: 1.65, tint: '#9b7d58' },
]
/** The fence turns the corner into the passage to Pretoria Road, w587485537. */
export const corner: Vec2[] = [beside(-1018.4, line), [721.6, -1018.25]]
/** Leaves over the fences: from, to and height. */
export const overgrown: [from: number, to: number, height: number][] = [
  [-1109.6, -1094.2, 2.7],
  [-1091.6, -1084.2, 2.3],
  [-1066.4, -1061.2, 2.6],
  [-1050.4, -1045.2, 2.2],
]
/** Rendered building at the north end, not on the map. */
export const outbuilding = { from: -1135.4, to: -1125.2, deep: 4.4, eaves: 2.2, ridge: 3.4 }
export const lamps: Vec2[] = [beside(-1060.8, -2.14), beside(-1096.4, -2.16)]
/** Across both ends of the path. The second at the north end has a broad white band. */
export const bollards: Vec2[] = [
  beside(-1134.9, 1.3),
  beside(-1134.9, 0.16),
  beside(-1134.9, -0.98),
  beside(-1134.9, -2.1),
  beside(-1018.2, 1.25),
  beside(-1018.2, 0),
  beside(-1018.2, -1.25),
]
/** Tall hedge at the corner of 4, grown over the clipped one of its garden, and that of 5. */
export const hedges: Vec2[][] = [
  [
    [713.6, -1137.4],
    [716.6, -1139.38],
  ],
  [
    [714.9, -1132.8],
    [714.92, -1135.1],
  ],
]
/** Low wall before 3, from the gate to the wall of 2. */
export const frontWall: Vec2[] = [
  [715.55, -1140.95],
  [714.24, -1144.7],
]
/**
 * Front gardens of the houses with steps up to the door, 12 and 18 to 23. The
 * lines are the railing along the path and the one between two gardens.
 */
export const gardens: Record<string, { style: HomeOptions; lines: Vec2[][]; bins?: Vec2; foot: Vec2 }> = {
  w879828865: {
    style: { garden: 'rail', divider: 'rail' },
    lines: [
      [
        [711.6, -1100.47],
        [714.49, -1100.45],
        [714.54, -1105.12],
      ],
    ],
    foot: [712.05, -1105.65],
  },
  w879828871: {
    style: { garden: 'rail', divider: 'rail', bins: true },
    lines: [
      [
        [711.6, -1070.67],
        [714.14, -1070.65],
        [714.18, -1073.72],
      ],
    ],
    bins: [713.2, -1071.75],
    foot: [712.3, -1074.25],
  },
  w879828872: {
    style: { garden: 'rail', divider: 'rail', gardenWall: 'gault:#b8a273', piers: 'cap', paving: 'tiles' },
    lines: [
      [
        [711.6, -1067.57],
        [714.04, -1067.57],
      ],
      [
        [714.12, -1068.77],
        [714.14, -1070.52],
      ],
    ],
    foot: [712.3, -1068.24],
  },
  w879828862: {
    style: { garden: 'rail', divider: 'rail', gardenWall: 'gault:#b8a273', piers: 'cap', paving: 'tiles' },
    lines: [
      [
        [711.6, -1064.07],
        [714, -1064.07],
      ],
      [
        [714.08, -1065.37],
        [714.1, -1067.42],
      ],
    ],
    foot: [712.3, -1064.84],
  },
  w879828861: {
    style: { garden: 'picket', divider: 'picket' },
    lines: [
      [
        [711.3, -1060.59],
        [714.02, -1060.33],
        [714.04, -1062.35],
      ],
    ],
    foot: [712.2, -1063.05],
  },
  w879828873: {
    style: { garden: 'rail', divider: 'rail', gardenWall: 'gault:#bba57a', bins: true },
    lines: [
      [
        [711.3, -1055.47],
        [713.96, -1055.45],
        [714.01, -1059.12],
      ],
    ],
    bins: [713.03, -1056.55],
    foot: [712, -1059.65],
  },
  w879828874: {
    style: { garden: 'rail', divider: 'rail', gardenWall: 'gault:#bba57a', piers: 'cap' },
    lines: [
      [
        [711.2, -1049.36],
        [713.89, -1049.29],
        [713.94, -1053.86],
      ],
    ],
    foot: [711.98, -1054.43],
  },
}
/** Young tree on three stakes in the bed before the fence. */
export const sapling = beside(-1052.6, 1.65)
export const cabinet = beside(-1028.4, 1.62)
export const board = beside(-1019.6, 1.6)

const square = ([x, z]: Vec2, w: number, d: number): [Vec2, Vec2, Vec2, Vec2] => [
  [x - w / 2, z - d / 2],
  [x + w / 2, z - d / 2],
  [x + w / 2, z + d / 2],
  [x - w / 2, z + d / 2],
]
const { from, to, deep } = outbuilding

export default {
  bounds: [710, -1152, 727, -1013],
  ways: ['w3994640'],
  trees: [
    [...beside(-1107.6, 3.1), 4.8, 3.6],
    [...beside(-1102.8, 2.9), 4.2, 3],
    [...beside(-1096.4, 3.2), 5.4, 3.8],
    [...beside(-1082.4, 3.2), 4.3, 3],
    [...beside(-1064.6, 3), 4.1, 2.9],
    [...sapling, 3.7, 1.8],
  ],
  walls: [
    ...fences.map((f, i): [string, Vec2[], number, number] => [
      'fence-' + i,
      run(f.from, f.to, line),
      0.08,
      f.height,
    ]),
    ...hedges.map((hedge, i): [string, Vec2[], number, number] => ['hedge-' + i, hedge, 0.8, 2.05]),
    ['corner', corner, 0.08, 1.65],
    ['front', frontWall, 0.23, 0.95],
    ...Object.entries(gardens).flatMap(([id, { lines }]) =>
      lines.map((rail, i): [string, Vec2[], number, number] => [id + '-' + i, rail, 0.08, 0.92])
    ),
    ...overgrown.map(([a, b, height], i): [string, Vec2[], number, number] => [
      'leaves-' + i,
      run(a, b, line + 0.75),
      1,
      height,
    ]),
  ],
  solids: [
    [
      'outbuilding',
      [
        beside(from, line - 0.1),
        beside(from, line - 0.1 + deep),
        beside(to, line - 0.1 + deep),
        beside(to, line - 0.1),
      ],
      3.2,
    ],
    ...lamps.map((p, i): [string, [Vec2, Vec2, Vec2, Vec2], number] => ['lamp-' + i, square(p, 0.16, 0.16), 6]),
    ...bollards.map((p, i): [string, [Vec2, Vec2, Vec2, Vec2], number] => [
      'bollard-' + i,
      square(p, 0.15, 0.15),
      1,
    ]),
    ...Object.entries(gardens).flatMap(([id, { bins }]) =>
      bins ? [['bins-' + id, square(bins, 0.72, 1.24), 1.07] as [string, [Vec2, Vec2, Vec2, Vec2], number]] : []
    ),
    ['cabinet', square(cabinet, 0.42, 0.8), 1.15],
    ['board', square(board, 0.1, 1.1), 1.9],
  ],
} satisfies PlacePlan

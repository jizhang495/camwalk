import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { feet, slantedGardens, until, type Slanted } from '../../slantedGardens'
import { guards, merge, type Yard } from '../../yardPlan'

// The gardens south of Aylestone Road: 56 to 90 Kimberley Road as far as the
// private path behind them (w1165394672), 61 to 71 as far as Banhams Close, and
// 4 to 26 Aylestone Road.
//
// Measured on the Environment Agency 1 m height survey of 11 December 2019: the
// sheds on both sides of the path, the trees and most of the outer boundaries.
// The big tree beside 92 also stands in an agent's picture without a date, online on
// 25 December 2026: https://www.rightmove.co.uk/properties/88299462
// Estimates: terraces, paths, beds, shrubs, and the make and height of the fences.

/** Fences on both sides of the path, 1.1 m from its middle. */
const lane: [west: [Vec2, Vec2], east: [Vec2, Vec2]] = [
  [
    [866.43, -860.86],
    [892.43, -968.56],
  ],
  [
    [868.57, -860.34],
    [894.57, -968.04],
  ],
]
const along = ([[a, b], [c, d]]: [Vec2, Vec2], z: number): Vec2 => [
  +(a + ((c - a) * (z - b)) / (d - b)).toFixed(2),
  z,
]
const terrace: Slanted['lines'] = [
  [
    [858.8, -974.6],
    [892.6, -970.5],
  ],
  ...until(
    [
      [858.1, -965.9],
      [857.4, -960.9],
      [856.8, -956],
      [856.1, -951.2],
      [855.4, -946.4],
      [854.7, -941.2],
      [854, -936.1],
      [853.3, -931.3],
      [852.6, -926.5],
      [852, -921.7],
      [851.3, -916.9],
      [850.7, -912.3],
      [850, -907.7],
      [849.4, -903.3],
      [848.8, -898.9],
      [848.2, -894.9],
      [847.7, -890.9],
    ],
    [1, 0.14],
    lane[0]
  ),
  [
    [847.1, -886.5],
    [871.8, -883.6],
  ],
]
/** Behind the pavement of Banhams Close. */
const close: [Vec2, Vec2] = [
  [793.4, -940.6],
  [817.4, -909.6],
]
const opposite: Slanted['lines'] = [
  [
    [837.5, -942.5],
    [801, -946.2],
  ],
  ...until(
    [
      [836.6, -934.4],
      [835.8, -928.4],
      [835.1, -923.1],
      [834.4, -917.9],
      [833.3, -911.5],
    ],
    [-1, -0.13],
    close
  ),
]
const behind: [Vec2, Vec2] = [
  [843, -942],
  [776, -948.8],
]
const aylestone: Slanted['lines'] = [
  // Along the pavement of Kimberley Road.
  [
    [845.4, -973.7],
    [839.7, -942.35],
  ],
  ...until(
    [
      [839.9, -974.4],
      [834.7, -975],
      [829.1, -975.7],
      [822.8, -976.4],
      [817.1, -977.2],
      [811.9, -977.8],
      [806.3, -978.5],
      [800, -979.3],
      [794.2, -979.9],
      [789, -980.6],
      [783.4, -981.3],
      [777.4, -982],
    ],
    [-0.124, 0.992],
    behind
  ),
]
const felt = 'matte:#55585a'
/** Doors look to the houses. */
const west = -Math.PI / 2 - 0.14,
  out = Math.PI / 2 - 0.24
const rest: Yard = {
  edges: [
    { kind: 'board', line: feet(terrace), height: 1.75, tint: '#7d6c56' },
    // Wall of 56 along the pavement of Aylestone Road.
    {
      kind: 'wall',
      line: [
        [868.4, -973.45],
        [892.4, -970.55],
      ],
      height: 1.7,
      tint: 'gault:#ad9a72',
      coping: 'gault:#94825f',
    },
    // Across the path, behind the gardens of De Freville Avenue.
    { kind: 'board', line: [along(lane[1], -969), along(lane[1], -937)], height: 1.7, tint: '#86755d' },
    { kind: 'board', line: [along(lane[1], -937), along(lane[1], -917.5)], height: 1.55, tint: '#6f6351' },
    {
      kind: 'leaves',
      line: [along(lane[1], -905), along(lane[1], -898)].map(([x, z]): Vec2 => [x + 0.7, z]),
      height: 1.9,
      tint: '#55703d',
    },
    { kind: 'board', line: [along(lane[1], -897), along(lane[1], -882.5)], height: 1.7, tint: '#8a7558' },
    { kind: 'board', line: feet(aylestone), height: 1.75, tint: '#7b6b55' },
    {
      kind: 'hedge',
      line: feet(opposite)
        .slice(1)
        .map(([x, z]): Vec2 => [x + 0.35, z]),
      height: 1.6,
      tint: '#4b6a38',
    },
    // Side of the garden of 71, round the bend of Banhams Close.
    {
      kind: 'hedge',
      line: [
        [817.2, -909.9],
        [822.4, -907.1],
      ],
      height: 1.4,
      tint: '#56753f',
    },
  ],
  sheds: [
    { at: [888.2, -965.4], yaw: west, size: [4.4, 4.8, 2.2, 2.6], walls: 'matte:#7d6b55', roof: felt },
    { at: [878.2, -920.7], yaw: west, size: [3.8, 3, 2, 2.4], walls: 'matte:#746049', roof: felt },
    { at: [876.7, -912], yaw: west, size: [3.4, 2.4, 1.9, 2.2], walls: 'matte:#6c6d5d', roof: felt },
    { at: [875.3, -906.6], yaw: west, size: [3.4, 2.4, 1.6, 1.9], walls: 'matte:#7a6650', roof: felt },
    {
      at: [899, -963.2],
      yaw: 0.08,
      size: [9, 5, 2.2, 2.3],
      walls: 'gault:#b3a27c',
      roof: 'metal:#83888a',
      door: '#e8e6de',
    },
    {
      at: [888.3, -932.8],
      yaw: out,
      size: [6.2, 2.6, 2.4, 3.5],
      walls: 'gault:#b3a27c',
      roof: 'slate:#73706c',
    },
    { at: [889.3, -925.2], yaw: out, size: [3.6, 6, 2.6, 3.8], walls: 'brick:#8d6351', roof: 'slate:#73706c' },
    { at: [883.2, -911.4], yaw: out, size: [10.6, 3, 2.3, 3.2], walls: 'gault:#b3a27c', roof: 'slate:#73706c' },
    {
      at: [897, -911.2],
      yaw: 0.05,
      size: [13.4, 3, 2.4, 3],
      walls: 'gault:#b3a27c',
      roof: 'metal:#83888a',
      door: '#4c5b52',
    },
  ],
}
export const yard = merge(
  slantedGardens({
    lines: terrace,
    rears: [17, 15.1, 13.9, 14.4, 12.9, 14.6, 14.1, 13.8, 14.6, 14.5, 14, 14, 14, 13.4, 14.3, 14.4, 14.5, 13.6],
    seed: 3,
    skip: [0],
    thin: 3,
  }),
  slantedGardens({ lines: opposite, rears: [11.9, 12.8, 12, 13, 12.3], seed: 10, skip: [0] }),
  slantedGardens({
    lines: aylestone,
    rears: [16.4, 16.4, 16, 16, 16.6, 16.4, 16, 15.3, 15.4, 15, 15, 15.3],
    seed: 1,
    skip: [0],
  }),
  rest
)
const { walls, solids } = guards(yard)

export default {
  bounds: [772, -983, 905, -882],
  trees: [
    [871.2, -889.4, 17, 12.5, 'Aesculus'],
    [879.8, -895.6, 14, 7.5],
    // Two tall trees in the gardens of 61 and 63, seen over Banhams Close.
    [804.6, -940.6, 12.2, 6.4],
    [809.4, -935, 15.1, 8],
    [801.9, -931.4, 8.3, 4],
    [818.4, -946.4, 5.6, 4.4],
    [828.6, -905, 7, 4.2],
    [887.4, -957.4, 5, 3.8],
    [898.2, -921.6, 7.5, 6.4],
    [890.6, -914.2, 8.1, 6],
    [812, -952.4, 5.2, 3.4],
  ],
  walls,
  solids,
} satisfies PlacePlan

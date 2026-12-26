import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { bushes, gardenRow, guards, merge, offset, parallel, parked, post, type Yard } from '../../yardPlan'

// Hamilton Road from Ferry Path to 51, with the car park of the Ashley Hotel
// and the ground between the terrace on Chesterton Road and the houses behind.
//
// Measured on the Environment Agency 1 m height survey of 11 December 2019: the
// row of parked cars behind the hotel, the trees and the garden walls along the
// south side. The heights of those walls, the rear gardens of 78 to 88 and the
// cars in the street are estimates.

/** The mapped axis from Ferry Path eastwards. */
export const axis: Vec2[] = [
  [722.8, -1142.5],
  [730.5, -1142.3],
  [765.7, -1146.9],
  [873, -1162.7],
  [977, -1174.9],
]
/** Ferry Path from Chesterton Road to its corner. */
export const lane: Vec2[] = [
  [722.4, -1197.3],
  [723, -1188.6],
  [721.9, -1152.5],
  [722.8, -1142.5],
]
/** Distance along the axis where Pretoria Road joins. */
export const mouth = 43.2

/** Behind the terrace: metres from the corner of 88 to the west, then to the south. */
const rear = (u: number, v: number): Vec2 => [
  791.8 - 0.9485 * u + 0.3168 * (v - 17.4),
  -1199.6 + 0.3168 * u + 0.9485 * (v - 17.4),
]
const wall = 'gault:#ad9a72',
  coping = 'gault:#94825f',
  boards = ['#8a7558', '#7a6a55', '#95826a', '#6f6351', '#86755d']
const parties = [0.2, 7.7, 16.5, 23.7, 31, 38.2, 45.6]
const plots: Yard = {
  paving: parties.slice(1).map((u, i) => ({
    ring: [rear(parties[i] + 0.1, 13), rear(u - 0.1, 13), rear(u - 0.1, 21.4 + (i % 3)), rear(parties[i] + 0.1, 21.4 + (i % 3))],
    finish: ['flags:#b9b1a1', 'brick:#8d6c5b', 'flags:#a8a59c'][i % 3],
  })),
  edges: [
    ...parties.slice(1).map((u, i) => ({
      kind: 'board' as const,
      line: [rear(u, 20.5), rear(u, 33.8)],
      height: 1.6 + (i % 3) * 0.1,
      tint: boards[i % 5],
    })),
    { kind: 'wall', line: [rear(45.6, 33.8), rear(24, 33.8), rear(0.2, 33.8)], height: 1.9, tint: wall, coping },
    { kind: 'board', line: [rear(0.2, 15), rear(0.2, 33.8)], height: 1.7, tint: boards[1] },
  ],
  sheds: [
    { at: rear(12, 32.1), yaw: Math.PI - 0.32, size: [2.6, 2, 1.9, 2.3], walls: 'matte:#7a6650', roof: 'matte:#55585a' },
    { at: rear(34.4, 32.1), yaw: Math.PI - 0.32, size: [2.4, 2.2, 1.8, 2.2], walls: 'matte:#6c6d5d', roof: 'matte:#55585a' },
  ],
  shrubs: parties.slice(1).flatMap((u, i) =>
    [0, 1, 2].map((j): [number, number, number, string] => [
      ...rear(u - 0.75, 24.6 + j * 3 + (i % 2) * 0.8),
      0.7 + ((i + j * 2) % 4) * 0.16,
      ['#5d7f45', '#6f8a45', '#4f7038', '#8c9a55'][(i + j) % 4],
    ])
  ),
}

const street: Yard = {
  paving: [
    // Tarmac of the car park, up to the gravel behind the hotel.
    {
      ring: [
        [726.9, -1182.9],
        [731.3, -1182.9],
        [735.2, -1171.6],
        [751.1, -1176.9],
        [753.3, -1169.4],
        [746.9, -1163],
        [746.7, -1148.6],
        [732.5, -1146.6],
        [726.4, -1148.6],
      ],
      finish: 'asphalt:#8f8a82',
    },
    // Between the side wall of the hotel and the footway.
    {
      ring: [
        [726.9, -1182.9],
        [727.4, -1190.4],
        [729.6, -1192.4],
        [731.6, -1189],
        [731.3, -1182.9],
      ],
      finish: 'asphalt:#a09b93',
    },
    // Before both studios.
    {
      ring: [
        [811.6, -1141],
        [812.2, -1149.6],
        [826.4, -1151.8],
        [825.8, -1147.2],
        [820.4, -1147.6],
        [819.5, -1146.2],
        [814, -1146.7],
        [813.9, -1144.3],
        [812.1, -1144.3],
      ],
      finish: 'asphalt:#a09b93',
    },
    // Forecourts of the garages, 13 and 15, back from the public footway.
    {
      ring: [
        [746.7, -1148.6],
        [747.4, -1153.6],
        [766, -1156.6],
        [777, -1158.2],
        [779.8, -1165],
        [783.8, -1158.7],
        [796.6, -1161.6],
        [804.8, -1163.4],
        [818.2, -1167.9],
        [819, -1159],
        [780, -1153.4],
      ],
      finish: 'asphalt:#a09b93',
      y: -0.036,
    },
    // The court behind 90 to 94 Chesterton Road.
    {
      ring: [
        [794, -1197.8],
        [811.6, -1203.8],
        [821.4, -1206.6],
        [826, -1190.6],
        [815.4, -1185.2],
        [797.4, -1183.4],
      ],
      finish: 'asphalt:#9a958d',
    },
    // Tarmac round the pub and the cycle shop, up to the footway of Ferry Path.
    {
      ring: [
        [710.7, -1150.6],
        [710.6, -1158.7],
        [714.4, -1159],
        [714.4, -1187.4],
        [719.6, -1190.4],
        [720, -1188.6],
        [718.9, -1152.6],
        [719.1, -1150.6],
      ],
      finish: 'asphalt:#8f8b84',
      y: -0.012,
    },
  ],
  edges: [
    // Garden walls of 1 and 2 Pretoria Road, and on to the studios.
    { kind: 'wall', line: parallel(axis, 4.8, 19, 4.75), height: 1.95, tint: wall, coping },
    { kind: 'wall', line: parallel(axis, 19, 33.4, 4.75), height: 1.05, tint: wall, coping },
    { kind: 'wall', line: parallel(axis, 53.4, 66, 4.75), height: 1.9, tint: 'gault:#b3a076', coping },
    { kind: 'palings', line: parallel(axis, 67.1, 89.6, 4.75), height: 1.75, tint: '#8a7a64' },
    // Low wall between Ferry Path and the car park.
    {
      kind: 'wall',
      line: [
        [727.7, -1182.4],
        [727.2, -1170.4],
      ],
      height: 1,
      tint: 'gault:#b3a27c',
      coping: 'stone:#a89f8d',
    },
    // Fence between the car park and the garages.
    {
      kind: 'board',
      line: [
        [746.7, -1158.6],
        [746.9, -1163],
        [753.2, -1169.2],
      ],
      height: 1.7,
      tint: '#7a6a55',
    },
    {
      kind: 'hedge',
      line: [
        [752.6, -1176],
        [754, -1170.2],
      ],
      height: 1.6,
      tint: '#50763c',
      depth: 0.7,
    },
  ],
  sheds: [],
  cars: [
    // The five spaces of the survey, seen from Chesterton Road on 15 March 2015.
    ...([-1171.3, -1167.7, -1164.3, -1161.1, -1158] as const).map((z, i) =>
      parked([733.6, z], [i % 3 === 1 ? 740 : 720, z + 0.1], [3, 4, 0, 6, 2][i], 0.96 + (i % 2) * 0.05)
    ),
    parked(offset(axis, 84.5, 1.95), offset(axis, 70, 1.95), 3, 0.98),
    parked(offset(axis, 90.6, 1.95), offset(axis, 70, 1.95), 4, 1),
    parked(offset(axis, 131, -1.95), offset(axis, 150, -1.95), 3, 0.94),
    parked(offset(axis, 157.5, -1.95), offset(axis, 180, -1.95), 2, 0.97),
  ],
}
export const yard = merge(plots, street)
const { walls, solids } = guards(yard)

export const cycleSign = offset(axis, 43.4, -4.75)
export const nameplate = offset(axis, 21, 4.62)

export default {
  bounds: [710, -1208, 909, -1137],
  trees: [
    // Limes and others in the forecourts and behind the walls.
    [731.2, -1147.5, 8.4, 5],
    [748.2, -1150.6, 6.8, 4.6],
    [778.2, -1154, 9, 7.4, 'Tilia'],
    [797.6, -1157, 9.4, 6.2, 'Tilia'],
    [730.4, -1136, 8.8, 5.2],
    [752.6, -1138.6, 8.4, 5],
    [782.4, -1143.5, 6.4, 4.4],
    [797.8, -1145.2, 6.9, 4.8],
    [913.8, -1173.2, 7.9, 5],
    [915.4, -1162.2, 11.7, 7],
    [933.4, -1175.3, 9.2, 5.6],
    [757.6, -1174.6, 7.4, 4.6],
    [748.4, -1179.6, 3.6, 2.6],
    [810.6, -1181, 10.4, 6],
    [788.6, -1196, 5.9, 3.8],
    [792.4, -1189.4, 6, 4],
  ],
  walls,
  solids: [...solids, ...bushes(yard), ['cycle-sign', post(cycleSign), 2.6]],
} satisfies PlacePlan

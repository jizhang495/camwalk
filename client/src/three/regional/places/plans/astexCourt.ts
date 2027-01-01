import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { guards, parked, plot, post, type Quad } from '../../yardPlan'

// 436 faces the head of the short spur off w4013864. Use a common
// axis for the measured frontage, its cycle shelters and the hedges.
export const office436 = [1547, 0, -3631.2, Math.atan2(-11.6, 18)] as const
const yaw = office436[3],
  c = Math.cos(yaw),
  s = Math.sin(yaw)
function map(x: number, z: number): Vec2 {
  return [office436[0] + x * c + z * s, office436[2] - x * s + z * c]
}
// The March 2024 view looks across the eastern edge of w4013864.
// Taper the shoulder into the existing turn and drop both path ends.
export const kerb = [
  map(-43.671, 15.021),
  map(-45.178, 15.535),
  map(-46.116, 16.417),
  map(-46.428, 17.559),
  map(-45.903, 25.159),
  map(-45.101, 39.932),
  map(-44.884, 53.615),
  map(-46.049, 57.952),
]
export const back = [
  map(-43.148, 16.84),
  map(-44.196, 17.157),
  map(-44.466, 17.793),
  map(-44.53, 18.526),
  map(-43.941, 25.16),
  map(-43.112, 39.932),
  map(-42.898, 53.615),
  map(-44.072, 57.952),
]
export const shoulder = [
  ...kerb,
  map(-47.988, 58),
  map(-48.221, 39.998),
  map(-48.934, 25.23),
  map(-50.587, 8.444),
  map(-44.184, 8.089),
]
export const spiral = [6.86, 1.402] as const
export const board = [-40.13, 16.453, -0.154] as const
export const fence = [-37.094, 12.52, 13.73] as const
export const vergeLamp = [-42.099, 15.29] as const
export const lights: Vec2[] = [
  [-29.456, 10.985],
  [-33.941, -4.885],
  [-8.883, 3.58],
  [-7.522, 8.729],
  [10.15, 9.676],
]
export const hedges: [number, number, number, number][] = [
  [-39.652, 15.095, 4.247, 0.694],
  [-20.908, 11.301, 15.083, 0.683],
  [-16.686, 9.592, 10.338, 0.673],
  [-25.533, -0.353, 0.743, 9.893],
  [-27.823, -0.545, 0.661, 10.311],
  [-11.956, 6.451, 0.847, 6.671],
  [-5.012, 9.121, 9.612, 0.717],
]
export const cover = [-43.84, -33.067, -11.193, -6.491] as const
export const stands = [-10.399, -7.289]
export const yard = {
  cars: [
    parked(map(-41.873, -3.682), map(-41.873, -1.383), 5, 1),
    parked(map(-41.761, 12.485), map(-41.761, 10.235), 2, 0.911),
    parked(map(-39.256, -18.118), map(-41.714, -18.118), 4, 0.983),
  ],
}
export default {
  bounds: [1475, -3673, 1555, -3606],
  solids: [
    ...guards(yard).solids,
    ['stair', plot(map(...spiral), yaw, 2.536, 2.536), 5.345],
    ['number', plot(map(board[0], board[1]), yaw + board[2], 2.382, 0.091), 1.896],
    ...stands.map((z, i): [string, Quad, number] => [
      'stands-' + i,
      plot(map((cover[0] + cover[1]) / 2, z), yaw, cover[1] - cover[0] + 0.094, 1.98),
      2.39,
    ]),
    ['fence', plot(map((fence[0] + fence[1]) / 2, fence[2]), yaw, fence[1] - fence[0], 0.104), 1.052],
    ['lantern', post(map(...vergeLamp), 0.148), 7.772],
    ...lights.map(([x, z], i): [string, Quad, number] => ['post-' + i, post(map(x, z), 0.139), 5.456]),
    ...hedges.map(([x, z, w, d], i): [string, Quad, number] => [
      'hedge-' + i,
      plot(map(x, z), yaw, w, d),
      0.859,
    ]),
  ],
  trees: [
    [...map(-22.411, -3.837), 5.244, 3.951, 'Acer'],
    [...map(-18.417, 1.968), 5.809, 4.078, 'Acer'],
    [...map(-20.455, 7.376), 5.669, 4.648, 'Acer'],
    [...map(-11.578, 3.691), 5.167, 4.19, 'Acer'],
    [...map(-40.504, -14.941), 9.441, 5.975, 'Betula'],
    // The crown line behind the shelter crosses the outer grass verge
    // w691068020. Leave the curved service loop between these and the bays.
    [...map(-44.91, -44.06), 7.623, 6.846, 'Acer'],
    [...map(-39.77, -50.6), 8.562, 7.237, 'Acer'],
    [...map(-32.43, -53.23), 8.756, 7.893, 'Acer'],
    [...map(-26.24, -58.9), 12.158, 8.984, 'Betula'],
    [...map(-18.55, -63.991), 10.531, 8.727, 'Acer'],
  ],
} satisfies PlacePlan

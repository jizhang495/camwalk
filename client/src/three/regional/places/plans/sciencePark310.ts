import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { guards, parked, plot, post, type Quad } from '../../yardPlan'

export const front310 = [1475.7, 0, -3228, -Math.atan2(32.2, 59.8)] as const
const yaw = front310[3],
  c = Math.cos(yaw),
  s = Math.sin(yaw)
function map(u: number, v: number): Vec2 {
  return [front310[0] + u * c + v * s, front310[2] - u * s + v * c]
}

export const shelter = [-6.553, -32.034, -0.132] as const
export const stair: Vec2 = [59.416, -53.736]
export const lamps: Vec2[] = [
  [1.788, -38.717],
  [12.628, -39.321],
  [14.691, -45.284],
  [49.317, -55.467],
]
export const benches: Vec2[] = [
  [55.18, -52.346],
  [50.118, -50.283],
  [42.779, -55.708],
]
export const lawn: Vec2[] = [
  [-0.914, -41.403],
  [4.194, -39.582],
  [8.879, -38.739],
  [10.583, -37.944],
]
export const returnBed: Vec2[] = [
  [21.73, -46.29],
  [27.857, -48.692],
  [33.449, -52.336],
]
export const bank: Vec2[] = [
  [-3.638, -30.972],
  [-2.814, -31.727],
  [2.136, -30.677],
  [7.786, -29.302],
]

// The hipped canopy belongs to the detached cycle shelter visible in
// the aerial photograph. The turning head remains open.
export const yard = {
  cars: [
    parked(map(-12.655, -21.522), map(-15.292, -21.522), 4, 0.931),
    parked(map(-12.665, -24.483), map(-15.322, -24.483), 7, 0.922),
    parked(map(65.832, -65.241), map(65.86, -61.642), 2, 0.949),
  ],
}
export default {
  bounds: [1468, -3268, 1571, -3233],
  solids: [
    ...guards(yard).solids,
    ['stair', plot(map(...stair), yaw, 2.41, 6.847), 5.364],
    ['cycles', plot(map(shelter[0], shelter[1]), yaw + shelter[2], 3.638, 7.719), 3.066],
    ...lamps.map(([x, z], i): [string, Quad, number] => ['light-' + i, post(map(x, z), 0.129), 4.638]),
    ...benches.map(([x, z], i): [string, Quad, number] => [
      'bench-' + i,
      plot(map(x, z), yaw, 1.707, 2.463),
      0.789,
    ]),
  ],
  walls: [lawn, returnBed, bank].map((line, i): [string, Vec2[], number, number] => [
    'bed-' + i,
    line.map(([x, z]) => map(x, z)),
    1.238,
    0.989,
  ]),
  trees: [
    [...map(-1.163, -29.337), 5.737, 4.471, 'Acer'],
    [...map(-1.875, -39.167), 8.198, 5.552, 'Acer'],
    [...map(0.479, -32.939), 5.125, 3.294, 'Acer'],
    [...map(5.361, -31.977), 4.934, 3.079, 'Acer'],
    [...map(25.673, -42.773), 5.873, 4.276, 'Acer'],
    [...map(31.117, -52.51), 7.777, 5.741, 'Acer'],
  ],
} satisfies PlacePlan

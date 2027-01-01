import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { guards, parked, plot, post, type Quad } from '../../yardPlan'

export const campus = [1184.1, 0, -3458.5, Math.atan2(-26.2, 50.1)] as const
const yaw = campus[3],
  c = Math.cos(yaw),
  s = Math.sin(yaw)
export function onCampus(x: number, z: number): Vec2 {
  return [campus[0] + x * c + z * s, campus[2] - x * s + z * c]
}

// The office frontage continues on columns across the approach to
// reception. Retain both footways and the turn onto w45869117.
export const piers = [12.157, 20.142, 28.126, 36.111, 44.103, 52.096, 56.766]
export const gate: Vec2[] = [
  [2.716, 13.151],
  [2.906, 11.964],
  [2.866, 10.938],
  [2.821, 9.867],
]
export const board = [50.448, 52.114, -0.129] as const
export const planting: Vec2[][] = [
  [
    [42.541, 48.225],
    [46.467, 47.964],
    [51.089, 47.511],
  ],
  [
    [49.486, 22.357],
    [49.551, 33.931],
    [49.416, 38.977],
  ],
]
export const curb: Vec2[] = [
  [44.105, 50.306],
  [45.859, 48.778],
  [48.136, 48.817],
  [52.043, 48.903],
]
export const benches: Vec2[][] = [
  [
    [1.02, 26.847],
    [1.746, 18.856],
  ],
  [
    [4.091, 16.739],
    [6.448, 17.128],
  ],
  [
    [6.996, 20.611],
    [8.513, 20.629],
  ],
]
export const borders: Vec2[][] = [
  [
    [0.226, 26.611],
    [0.84, 18.955],
  ],
  [
    [4.102, 15.767],
    [5.661, 16.053],
  ],
]
export const visitors = { cars: [parked(onCampus(33.168, 19.323), onCampus(33.168, 17), 6, 0.947)] }
export const pierLine = 6.146
export default {
  bounds: [1165, -3460, 1236, -3384],
  solids: [
    ...guards(visitors).solids,
    ...piers.map((x, i): [string, Quad, number] => ['pier-' + i, post(onCampus(x, pierLine), 0.308), 5.542]),
    ...gate.map(([x, z], i): [string, Quad, number] => ['post-' + i, post(onCampus(x, z), 0.124), 0.962]),
    ['campus', plot(onCampus(board[0], board[1]), yaw + board[2], 3.246, 0.327), 1.86],
  ],
  walls: [
    ...planting.map((line, i): [string, Vec2[], number, number] => [
      'hedge-' + i,
      line.map(([x, z]) => onCampus(x, z)),
      1.084,
      1.361,
    ]),
    ...benches.map((line, i): [string, Vec2[], number, number] => [
      'seat-' + i,
      line.map(([x, z]) => onCampus(x, z)),
      0.517,
      0.518,
    ]),
    ...borders.map((line, i): [string, Vec2[], number, number] => [
      'border-' + i,
      line.map(([x, z]) => onCampus(x, z)),
      1.201,
      i ? 0.984 : 1.318,
    ]),
    ['pond', curb.map(([x, z]) => onCampus(x, z)), 0.472, 0.611],
  ],
  trees: [
    [...onCampus(40.088, 40.33), 7.266, 5.543, 'Acer'],
    [...onCampus(40.074, 29.139), 6.023, 5.11, 'Acer'],
    [...onCampus(51.149, 39.768), 5.837, 4.818, 'Acer'],
  ],
} satisfies PlacePlan

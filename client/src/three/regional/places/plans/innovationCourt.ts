import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { guards, parked, post, type Quad } from '../../yardPlan'

export const innovation = [1519.5, 0, -3392.9, -Math.atan2(34.6, -2.6)] as const
const yaw = innovation[3],
  c = Math.cos(yaw),
  s = Math.sin(yaw)
function map(x: number, z: number): Vec2 {
  return [innovation[0] + x * c + z * s, innovation[2] - x * s + z * c]
}

export const posts: Vec2[] = [
  [5.228, 4.012],
  [5.337, 5.427],
  [0.287, 8.853],
  [13.974, 17.544],
  [24.717, 15.724],
]
export const shrubBeds: Vec2[][] = [
  [
    [-1.479, 5.661],
    [-4.74, 12.868],
  ],
  [
    [6.468, 1.136],
    [26.647, 1.067],
  ],
  [
    [24.291, 14.44],
    [27.811, 13.041],
    [31.318, 12.869],
  ],
]
export const yard = {
  cars: [
    parked(map(14.263, 4.873), map(14.263, 8.134), 6, 0.95),
    parked(map(17.027, 4.832), map(17.027, 8.134), 2, 0.932),
    parked(map(22.568, 4.76), map(22.568, 8.134), 1, 0.957),
  ],
}
export default {
  bounds: [1499, -3401, 1520, -3358],
  solids: [
    ...guards(yard).solids,
    ...posts.map(([x, z], i): [string, Quad, number] => [
      'post-' + i,
      post(map(x, z), 0.121),
      i < 3 ? 0.966 : 1.347,
    ]),
  ],
  walls: shrubBeds.map((line, i): [string, Vec2[], number, number] => [
    'bed-' + i,
    line.map(([x, z]) => map(x, z)),
    1.026,
    0.918,
  ]),
  trees: [
    [...map(4.081, 2.733), 7.483, 4.233, 'Acer'],
    [...map(28.729, 10.457), 8.865, 5.179, 'Acer'],
    [...map(33.618, 13.933), 5.215, 2.786, 'Betula'],
  ],
} satisfies PlacePlan

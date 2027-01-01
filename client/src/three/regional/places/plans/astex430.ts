import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { guards, parked, plot, post, type Quad } from '../../yardPlan'

export const office430 = [1391.8, 0, -3627.3, Math.atan2(-34.7, 56.6)] as const
const yaw = office430[3],
  c = Math.cos(yaw),
  s = Math.sin(yaw)
function map(x: number, z: number): Vec2 {
  return [office430[0] + x * c + z * s, office430[2] - x * s + z * c]
}

// The low yellow walls stop either side of the one-way drive w698050487.
export const gate = 50.83
export const walls: Vec2[] = [
  [0.123, 6.155],
  [13.123, 24.18],
]
export const lamp = [52.176, 5.453] as const
export const poles: Vec2[] = [
  [56.72, 3.181],
  [64.981, 3.414],
  [74.169, 13.362],
]
export const hedge = [52.177, 58.384, 4.612] as const
export const yard = {
  cars: [
    parked(map(40.547, 3.188), map(40.547, 5.373), 6, 0.971),
    parked(map(43.248, 3.226), map(43.226, 5.378), 1, 0.916),
    parked(map(45.925, 3.083), map(45.924, 0.947), 2, 0.991),
  ],
}
export default {
  bounds: [1407, -3616, 1457, -3568],
  solids: [
    ...guards(yard).solids,
    ...walls.map(([l, r], i): [string, Quad, number] => [
      'wall-' + i,
      plot(map(gate, (l + r) / 2), yaw, 0.361, r - l),
      1.982,
    ]),
    ...poles.map(([x, z], i): [string, Quad, number] => ['post-' + i, post(map(x, z), 0.162), 1.071]),
    ['lamp', post(map(...lamp), 0.134), 4.127],
    ['hedge', plot(map((hedge[0] + hedge[1]) / 2, hedge[2]), yaw, hedge[1] - hedge[0], 0.904), 0.707],
  ],
  trees: [
    [...map(53.289, 20.117), 9.785, 7.374, 'Acer'],
    [...map(56.71, 23.902), 15.346, 10.482, 'Acer'],
    [...map(71.678, 15.308), 7.589, 3.793, 'Betula'],
    [...map(74.81, 15.55), 7.747, 3.582, 'Betula'],
    [...map(56.719, 2.254), 4.894, 2.236, 'Betula'],
  ],
} satisfies PlacePlan

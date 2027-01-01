import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { guards, parked, plot, post, type Quad } from '../../yardPlan'

export const office406 = [1372.9, 0, -3371.2, Math.atan2(-36.2, -23.2)] as const
const yaw = office406[3],
  c = Math.cos(yaw),
  s = Math.sin(yaw)
function map(x: number, z: number): Vec2 {
  return [office406[0] + x * c + z * s, office406[2] - x * s + z * c]
}

// The estate view faces the visitor bays from across w1059887031.
export const columns: Vec2[] = [
  [16.675, 1.522],
  [22.611, 1.735],
  [28.503, 1.532],
]
export const spacing = 2.943
export const start = 21.976
export const yard = {
  cars: [
    parked(map(start + spacing * 0.5, 7.573), map(start + spacing * 0.5, 5), 2, 0.91),
    parked(map(start + spacing * 1.5, 7.706), map(start + spacing * 1.5, 5), 4, 0.991),
    parked(map(start + spacing * 2.5, 7.651), map(start + spacing * 2.5, 5), 6, 1.061),
    parked(map(start + spacing * 3.5, 7.693), map(start + spacing * 3.5, 5), 3, 0.974),
  ],
}
export const beds: Vec2[][] = [
  [
    [-6.354, 5.631],
    [-1.014, 5.684],
    [6.568, 5.109],
    [10.829, 5.698],
    [11.611, 6.438],
    [11.734, 9.202],
    [10.905, 10.273],
    [6.743, 10.576],
    [-3.77, 10.342],
    [-6.313, 9.744],
    [-6.354, 5.631],
  ],
  [
    [27.536, 3.043],
    [27.928, 4.157],
    [30.825, 4.123],
    [30.825, 3.073],
  ],
]
export default {
  bounds: [1328, -3384, 1375, -3334],
  walls: beds.map((line, i): [string, Vec2[], number, number] => [
    'bed-' + i,
    line.map(([x, z]) => map(x, z)),
    0.651,
    0.76,
  ]),
  solids: [
    ...guards(yard).solids,
    ['bay', plot(map(2.757, 0.603), yaw, 5.678, 1.287), 8.936],
    ...columns.map(([x, z], i): [string, Quad, number] => ['column-' + i, post(map(x, z), 0.324), 11.734]),
  ],
  trees: [
    [...map(6.387, 7.313), 3.528, 3.024, 'Acer'],
    [...map(1.945, 3.452), 6.882, 5.487, 'Acer'],
    [...map(-5.908, 7.548), 7.821, 5.676, 'Acer'],
    [...map(29.223, 3.518), 6.377, 5.213, 'Acer'],
  ],
} satisfies PlacePlan

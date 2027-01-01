import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { plot, post, type Quad } from '../../yardPlan'

export const westCourt = [1290.2, 0, -3577.5, Math.atan2(-48.9, -26.4)] as const
const yaw = westCourt[3],
  c = Math.cos(yaw),
  s = Math.sin(yaw)
function map(x: number, z: number): Vec2 {
  return [westCourt[0] + x * c + z * s, westCourt[2] - x * s + z * c]
}

// Leave the turn off w48872627 and both customer doors clear. The
// hedges separate the terrace from the teaching rooms and stair.
export const tables = [
  [13.744, 14.248, 0.698],
  [10.862, 8.735, 1.131],
  [11.147, 6.918, 0.343],
  [8.254, 7.466, -0.382],
  [7.551, 5.178, 0.487],
]
export const posts: Vec2[] = [
  [4.484, 17.591],
  [11.552, 17.495],
  [12.609, 11.352],
  [12.235, 4.973],
  [17.527, 5.963],
]
export const bins: Vec2[] = [
  [12.061, 11.348],
  [12.238, 4.063],
]
export const hedges: Vec2[][] = [
  [
    [1.64, 14.887],
    [1.655, 16.872],
    [10.897, 16.889],
    [10.887, 11.516],
    [1.643, 11.505],
  ],
  [
    [11.279, 1.404],
    [11.274, 4.481],
    [9.216, 4.433],
  ],
]
export default {
  bounds: [1251, -3591, 1294, -3548],
  solids: [
    ...tables.map(([x, z, a], i): [string, Quad, number] => [
      'table-' + i,
      plot(map(x, z), yaw + a, 1.633, 0.785),
      0.894,
    ]),
    ...posts.map(([x, z], i): [string, Quad, number] => ['post-' + i, post(map(x, z), 0.164), 1.037]),
    ...bins.map(([x, z], i): [string, Quad, number] => ['bin-' + i, post(map(x, z), 0.487), 1.007]),
  ],
  walls: hedges.map((line, i): [string, Vec2[], number, number] => [
    'hedge-' + i,
    line.map(([x, z]) => map(x, z)),
    0.732,
    1.016,
  ]),
  trees: [
    [...map(4.338, 12.176), 7.298, 4.903, 'Acer'],
    [...map(6.186, 6.234), 4.548, 2.939, 'Acer'],
    [...map(9.334, 3.303), 5.186, 3.473, 'Acer'],
  ],
} satisfies PlacePlan

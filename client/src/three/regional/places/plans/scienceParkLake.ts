import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { plot, post, type Quad } from '../../yardPlan'

export const lake334 = [1744, 0, -3284.9, -Math.atan2(6.7, 10.3)] as const
const yaw = lake334[3],
  c = Math.cos(yaw),
  s = Math.sin(yaw)
function map(x: number, z: number): Vec2 {
  return [lake334[0] + x * c + z * s, lake334[2] - x * s + z * c]
}

export const posts: Vec2[] = [
  [0.719, 11.196],
  [10.496, 11.169],
  [2.381, 3.417],
  [10.71, 3.438],
]
export const trees: Vec2[] = [
  [1.36, 5.602],
  [10.448, 5.588],
  [13.121, 27.747],
  [24.57, 25.371],
  [1.303, -31.269],
  [11.654, -31.166],
  [1.401, -28.112],
  [11.62, -28.071],
  [46.717, -35.651],
  [40.667, -35.508],
  [33.814, -35.487],
]
export const benches = [
  [2.676, 7.042, Math.PI / 2],
  [9.082, 7.316, Math.PI / 2],
  [1.387, 3.824, 0],
  [11.542, 26.423, -0.227],
  [14.455, 25.561, 0.531],
  [22.753, 24.549, -0.26],
  [26.414, 23.449, 0.62],
  [41.16, -32.663, 0],
  [46.038, -32.696, 0],
  [50.227, -32.488, 0],
] as const
export const tables = [
  [2.979, -35.011, 0],
  [6.553, -35.237, 0],
  [10.042, -35.063, 0],
  [4.378, -28.403, Math.PI / 2],
  [8.673, -28.459, Math.PI / 2],
  [4.373, -31.363, Math.PI / 2],
  [8.656, -31.373, Math.PI / 2],
] as const
// A clear passage between the tables joins the new garden path. The
// older grass footway remains on the open bank beyond the terrace.
export default {
  bounds: [1732, -3317, 1809, -3246],
  solids: [
    ...posts.map(([x, z], i): [string, Quad, number] => ['post-' + i, post(map(x, z), 0.162), 0.887]),
    ...benches.map(([x, z, a], i): [string, Quad, number] => [
      'seat-' + i,
      plot(map(x, z), yaw + a, 1.862, 0.571),
      0.46,
    ]),
    ...tables.map(([x, z, a], i): [string, Quad, number] => [
      'picnic-' + i,
      plot(map(x, z), yaw + a, 1.695, 2.449),
      0.77,
    ]),
  ],
  trees: trees.map(([x, z], i): [number, number, number, number, string] => [
    ...map(x, z),
    i < 4 ? 4.64 : i < 8 ? 3.287 : 3.558,
    i < 4 ? 2.323 : 1.847,
    i < 8 ? 'Betula' : 'Acer',
  ]),
} satisfies PlacePlan

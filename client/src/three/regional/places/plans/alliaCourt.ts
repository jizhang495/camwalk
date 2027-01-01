import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { guards, parked, plot, post, type Quad } from '../../yardPlan'

export const allia = [802, 0, -3421.4, Math.atan2(11.5, 62.5)] as const
export const workshop = [858.8, 0, -3478.5, -Math.atan2(5, 10.3)] as const
function region([x, , z, yaw]: readonly number[]) {
  const c = Math.cos(yaw),
    s = Math.sin(yaw)
  return (u: number, v: number): Vec2 => [x + u * c + v * s, z - u * s + v * c]
}
const front = region(allia),
  court = region(workshop)
// Keep the drive between the apron and the line of stainless posts.
export const posts: Vec2[] = [
  [3.217, 11.939],
  [4.732, 12.114],
  [6.052, 12.36],
  [7.442, 12.571],
  [8.807, 12.837],
  [10.373, 13.333],
  [10.254, 17.215],
  [11.644, 17.031],
]
export const doorPosts: Vec2[] = [
  [33.476, -18.9],
  [32.349, -18.499],
]
// The posts sit on the kerb side of both walks, outside the cycle line.
export const crossing: Vec2[] = [
  [-5.59, 9.001],
  [-5.255, 15.584],
]
export const lamps: Vec2[] = [
  [-16.743, 2.456],
  [3.526, 6.662],
]
export const cabinet = [-1.908, -3.456, -1.308] as const
export const beds: Vec2[][] = [
  [
    [6.187, 2.376],
    [15.894, 2.378],
  ],
  [
    [26.163, 2.418],
    [61.106, 2.473],
  ],
]
export const yard = {
  cars: [parked(court(11.316, 15.165), court(8.438, 15.543), 6, 0.941)],
}
export default {
  bounds: [785, -3479, 871, -3404],
  solids: [
    ...guards(yard).solids,
    ...posts.map(([x, z], i): [string, Quad, number] => ['post-' + i, post(court(x, z), 0.117), 0.963]),
    ...doorPosts.map(([x, z], i): [string, Quad, number] => ['door-' + i, post(front(x, z), 0.108), 1.278]),
    ...crossing.map(([x, z], i): [string, Quad, number] => ['signal-' + i, post(front(x, z), 0.118), 3.952]),
    ...lamps.map(([x, z], i): [string, Quad, number] => ['light-' + i, post(front(x, z), 0.169), 9.496]),
    ['cabinet', plot(front(cabinet[0], cabinet[1]), allia[3] + cabinet[2], 0.977, 0.523), 1.254],
  ],
  walls: beds.map((line, i): [string, Vec2[], number, number] => [
    'bed-' + i,
    line.map(([x, z]) => front(x, z)),
    0.883,
    1.233,
  ]),
  trees: [
    [...front(-21.856, -10.255), 5.031, 3.962, 'Acer'],
    [...front(-15.565, -10.951), 5.343, 4.13, 'Acer'],
    [...front(-10.043, -12.834), 4.284, 3.218, 'Acer'],
    [...front(-7.601, -2.286), 3.214, 2.164, 'Acer'],
    [...front(3.587, 4.622), 3.846, 2.46, 'Acer'],
    [...front(13.694, 4.212), 4.652, 3.161, 'Acer'],
    [...front(58.736, 4.441), 4.661, 2.871, 'Acer'],
  ],
} satisfies PlacePlan

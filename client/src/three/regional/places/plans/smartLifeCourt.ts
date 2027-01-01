import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { post, type Quad } from '../../yardPlan'

export const smart = [1209.5, 0, -3589.6, -Math.atan2(15.1, 29.4)] as const
const c = Math.cos(smart[3]),
  s = Math.sin(smart[3])
function map(x: number, z: number): Vec2 {
  return [smart[0] + x * c + z * s, smart[2] - x * s + z * c]
}

export const posts: Vec2[] = [[-2.432, -27.906]]
export const beds: Vec2[][] = [
  [
    [1.145, 3.528],
    [10.842, 3.561],
  ],
  [
    [13.689, 3.576],
    [20.585, 3.647],
  ],
  [
    [26.242, 3.67],
    [32.538, 3.701],
  ],
]

export default {
  bounds: [1203, -3625, 1240, -3570],
  solids: posts.map(([x, z], i): [string, Quad, number] => ['post-' + i, post(map(x, z), 0.174), 0.982]),
  walls: beds.map((line, i): [string, Vec2[], number, number] => [
    'bed-' + i,
    line.map(([x, z]) => map(x, z)),
    1.061,
    0.861,
  ]),
  trees: [
    [...map(3.461, 4.519), 4.672, 2.408, 'Acer'],
    [...map(8.297, 4.664), 4.159, 2.276, 'Acer'],
    [...map(18.874, 4.718), 2.752, 1.849, 'Acer'],
    [...map(26.986, 4.862), 3.483, 2.24, 'Acer'],
  ],
} satisfies PlacePlan

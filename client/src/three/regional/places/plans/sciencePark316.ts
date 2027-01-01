import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { plot, post, type Quad } from '../../yardPlan'

export const entry316 = [1492.6, 0, -3296.3, -Math.atan2(2.3, 17.6)] as const
const yaw = entry316[3],
  c = Math.cos(yaw),
  s = Math.sin(yaw)
function map(x: number, z: number): Vec2 {
  return [entry316[0] + x * c + z * s, entry316[2] - x * s + z * c]
}

export const posts: Vec2[] = [
  [26.541, -13.179],
  [28.115, -14.926],
  [30.841, -16.734],
  [19.305, -9.463],
]
export const hoops: Vec2[] = [
  [21.837, -11.256],
  [21.837, -12.097],
  [21.837, -12.948],
]
export const seats: Vec2[] = [
  [31.165, -1.589],
  [32.779, -1.042],
  [34.399, -0.811],
]
export const saplings: Vec2[] = [
  [30.503, -0.285],
  [34.618, -2.457],
  [42.698, -6.253],
  [42.494, -11.418],
]

// The new paved forecourt crosses an older mapped service loop.
// Keep the seats, cycle stands and planting clear of its turning lines.
export default {
  bounds: [1509, -3318, 1539, -3288],
  solids: [
    ...posts.map(([x, z], i): [string, Quad, number] => ['post-' + i, post(map(x, z), 0.127), 1.014]),
    ...hoops.map(([x, z], i): [string, Quad, number] => [
      'stand-' + i,
      plot(map(x, z), yaw, 0.821, 0.093),
      0.814,
    ]),
    ...seats.map(([x, z], i): [string, Quad, number] => [
      'seat-' + i,
      plot(map(x, z), yaw - 0.299, 1.496, 0.596),
      0.479,
    ]),
  ],
  trees: saplings.map(([x, z], i): [number, number, number, number, string] => [
    ...map(x, z),
    i % 2 ? 3.381 : 4.265,
    1.572,
    'Acer',
  ]),
} satisfies PlacePlan

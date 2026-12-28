import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'

// Hills Road, looking at edge 5 of w105301820. Metres right of its
// midpoint and out towards the footway. Gate spacing and the ends of
// the wall are estimates from Geograph 611563 and 7646207. Leave both
// gates open and pass behind the southernmost tree, clear of the walk.
export const yaw = Math.atan2(53.6, -26.1)
const c = Math.cos(yaw),
  s = Math.sin(yaw)
export const front = (u: number, v: number): Vec2 => [1067.55 + c * u + s * v, 1251.3 - s * u + c * v]
export const piers: Vec2[] = [
  [-10.46, 10.5],
  [-6.46, 10.86],
  [5.44, 11],
  [9.22, 10.81],
]
export const radius = 0.23
const square = ([u, v]: Vec2): [Vec2, Vec2, Vec2, Vec2] => [
  front(u - radius, v - radius),
  front(u + radius, v - radius),
  front(u + radius, v + radius),
  front(u - radius, v + radius),
]

export default {
  homes: ['w105301820', 'w171038691', 'w171039453'],
  bounds: [1055, 1219, 1091, 1275],
  walls: [
    ['south', [front(-29.35, 10.03), front(-10.7, 10.5)], 0.25, 1.12],
    ['lawn', [front(-6.22, 10.86), front(5.2, 11)], 0.25, 1.12],
    ['north', [front(9.46, 10.81), front(29.5, 10.45)], 0.25, 1.12],
  ],
  solids: piers.map((p, i) => ['pier-' + i, square(p), 1.5]),
} satisfies PlacePlan

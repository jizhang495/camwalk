import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'

// The front of 141 Newmarket Road, w171906799 edge 0. U towards the
// church, Z towards the pavement. Its back edge is 1.68–1.85 m out.
export const yaw = Math.atan2(3.7, 12.2)
const c = Math.cos(yaw),
  s = Math.sin(yaw)
export const point = (u: number, z: number): Vec2 => [1488.2 + u * c + z * s, -529.8 - u * s + z * c]

// The photo hides the front path. Leave 1.90 m clear at u=4.78 for
// the shared entrance. The side gate folds back against its west jamb.
export const beds = [
  [0.04, 3.83, 1.92],
  [5.73, 11.7, 2.34],
]
export const west = [point(-1.39, 0.05), point(-1.39, 1.39)]
export const east = [point(13.69, 1.06), point(15.9, 1.06)]
export default {
  bounds: [1486, -535, 1505, -527],
  walls: [
    ['west', west, 0.18, 2.73],
    ['east', east, 0.17, 2.1],
    ...beds.map(([l, r, h], i): NonNullable<PlacePlan['walls']>[number] => [
      'hedge-' + i,
      [point(l, 1.11), point(r, 1.11)],
      0.77,
      h,
    ]),
  ],
} satisfies PlacePlan

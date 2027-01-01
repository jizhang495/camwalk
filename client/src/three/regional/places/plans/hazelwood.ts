import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'

// South face of w124104756 on Walnut Tree Way. Keep the postbox just
// inside the paving, clear of the dogleg on footway w930742673.
export const at = (u: number, d: number): Vec2 => [-283 + u, -2723.3 + d]
export const bollards = [at(4.21, 0.26), at(5.52, 0.24)]
export const postbox = at(6.94, 2.38)

type Quad = [Vec2, Vec2, Vec2, Vec2]
function footprint([x, z]: Vec2, a: number, b: number): Quad {
  return [
    [x - a, z - b],
    [x + a, z - b],
    [x + a, z + b],
    [x - a, z + b],
  ]
}

export default {
  bounds: [-286, -2745, -274, -2719],
  solids: [
    ...bollards.map((p, i): [string, Quad, number] => ['bollard-' + i, footprint(p, 0.116, 0.116), 0.81]),
    ['postbox', footprint(postbox, 0.322, 0.284), 1.57],
  ],
} satisfies PlacePlan

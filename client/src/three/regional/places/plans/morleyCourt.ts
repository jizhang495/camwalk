import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'

// From the Blinco / Baldock corner, u along the row, z towards Baldock Way.
export function at(u: number, z: number): Vec2 {
  return [1852.3 + 0.20333 * u - 0.97911 * z, 1987 + 0.97911 * u + 0.20333 * z]
}
export default {
  homes: ['w177322331', 'w176973582', 'w177322328', 'w177322332'],
  bounds: [1857, 1999, 1879, 2028],
  walls: [
    ['back', [at(17.05, -10.23), at(17.05, -17.52), at(39.76, -17.52)], 0.53, 1.15],
    ['end', [at(40.11, -17.36), at(40.11, -2.21)], 0.56, 0.92],
  ],
} satisfies PlacePlan

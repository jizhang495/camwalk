import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'

// Local to the recessed office wall of w172265143 in w23911369.
// Positive z is out towards the gate. The railings are with the school.
export const at = (u: number, z: number): Vec2 => [
  1822.8 + 0.98551 * u + 0.16963 * z,
  1963.8 - 0.16963 * u + 0.98551 * z,
]
type Solid = NonNullable<PlacePlan['solids']>[number]
export const stands = [1.97, 2.97, 3.97, 4.97, 5.97, 6.97]
export default {
  bounds: [1823, 1959, 1850, 1975],
  solids: stands.map(
    (x, i): Solid => [
      'rack-' + i,
      [at(x - 0.043, 8.21), at(x + 0.043, 8.21), at(x + 0.043, 9.04), at(x - 0.043, 9.04)],
      0.81,
    ]
  ),
} satisfies PlacePlan

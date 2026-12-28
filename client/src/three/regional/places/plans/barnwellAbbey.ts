import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'

// Along the first edge of w171906783 from the former Oddfellows, then
// out towards Newmarket Road. The coping defines the full collision width.
const yaw = Math.atan2(2.8, 16.2)
const point = (u: number, z: number): Vec2 => [
  1470.8 + u * Math.cos(yaw) + z * Math.sin(yaw),
  -524.6 - u * Math.sin(yaw) + z * Math.cos(yaw),
]
export const gardenWalls = [
  { name: 'bay', l: 6.1, r: 8.95, z: 0.44 },
  { name: 'end', l: 12.61, r: 16.06, z: 0.21 },
]
export const depth = 0.214,
  height = 0.76
type Wall = NonNullable<PlacePlan['walls']>[number]

// Private house and commerce on the bend. No arrival at the private
// plots or businesses known only from the old survey. The separate public
// landmark w137126144 is the Chequer, beyond the garden on Beche Road.
export default {
  homes: ['w137124127', 'w137124146', 'w104337847', 'w171906783', 'w171906789', 'w171906793'],
  walls: gardenWalls.map(({ name, l, r, z }): Wall => [name, [point(l, z), point(r, z)], depth, height]),
} satisfies PlacePlan

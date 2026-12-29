import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'

// The garden front of w206376728, from point 5 towards point 7.
// Local +z is out onto K Lawn. Dimensions away from the house are estimates.
const angle = Math.atan2(3.85, 24.81)
const c = Math.cos(angle)
const s = Math.sin(angle)
export function at(x: number, z: number): Vec2 {
  return [-417.99 + c * x + s * z, 145.82 - s * x + c * z]
}

// Smb1001, 19 March 2022. The flag path falls slightly away from the
// perpendicular. Leave both ends open to the drive and the south range.
// https://commons.wikimedia.org/wiki/File:K_Block,_Gonville_%26_Caius,_West_Road,_Cambridge.jpg
export const walk = (z: number) => -9.045 + 0.105 * z
export const screen: Vec2[] = [at(walk(3.6) - 1.24, 3.6), at(walk(28.2) - 1.24, 28.2)]
export const screenDepth = 1.16
export const screenHeight = 1.67
export const border: Vec2[] = [at(walk(3.7) + 0.98, 3.7), at(walk(28.6) + 0.98, 28.6)]

export default {
  bounds: [-430, 140, -386, 178],
  walls: [
    ['screen', screen, screenDepth, screenHeight],
    ['porch-bed', [at(-1.41, 1.16), at(1.56, 1.16)], 0.96, 1.84],
  ],
  // Two first-return crowns on the west edge of the path in the EA 2022
  // composite TL4055. Keep the inferred feet on the drive side of the screen.
  trees: [
    [-427.18, 153.92, 6.95, 5.2],
    [-425.25, 161.22, 10.4, 7.25],
  ],
} satisfies PlacePlan

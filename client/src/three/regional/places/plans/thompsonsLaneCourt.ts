import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { boxAt } from '../../laidStreet'

// Court before the entrance of 5 Thompson's Lane, with a low brick wall, two
// olive trees and hoops for cycles. Read from
// https://www.geograph.org.uk/photo/2556549 (14 August 2011)
// Lengths and distances from the entrance are estimates.
const corner: Vec2 = [35.3, -623.5]
/** Metres along the front with the canopy from its west corner, then out from it. */
const at = (s: number, out: number): Vec2 => [
  corner[0] + 0.955 * s - 0.296 * out,
  corner[1] + 0.296 * s + 0.955 * out,
]
export const yaw = Math.atan2(-0.296, 0.955)
export const wall: Vec2[] = [at(-4.6, 4.3), at(3.1, 4.3)]
export const low: Vec2[] = [at(3.1, 4.3), at(4.1, 4.3)]
export const trees = [at(-1.3, 3.1), at(5.1, 5.3)]
export const hoops = [at(-3.9, 2.2), at(-2.7, 2.2)].map((p) => ({ at: p, yaw: yaw + Math.PI / 2 }))

export default {
  bounds: [29, -624, 42, -615],
  trees: trees.map(([x, z]): [number, number, number, number, string] => [x, z, 3.9, 2.6, 'Olea']),
  walls: [
    ['wall', wall, 0.24, 0.72],
    ['step', low, 0.24, 0.45],
  ],
  solids: hoops.map(({ at: p, yaw: turn }, i): [string, ReturnType<typeof boxAt>, number] => [
    'hoop-' + i,
    boxAt(p, turn, 1.75, 0.6),
    0.95,
  ]),
} satisfies PlacePlan

import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'

// Along edge 5 of 1–7 Signet Court and in towards its offices. No. 8
// meets this face 6.4 m from the return, just after the pedestrian turn.
export const courtYaw = -Math.atan2(10.5, 8.4)
export const party = 6.4
export const court = (along: number, inside: number): Vec2 => [
  2282.7 + along * Math.cos(courtYaw) - inside * Math.sin(courtYaw),
  -1089.8 - along * Math.sin(courtYaw) - inside * Math.cos(courtYaw),
]

export default {
  bounds: [2209, -1124, 2294, -1077],
  ways: ['w1304923076', 'w1304923077'],
} satisfies PlacePlan

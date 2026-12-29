import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { wayFrame } from '../../sturtonEdges'
import { post } from '../../yardPlan'

// Parker's Piece side of Gonville Place w52614856, final segment.
// Keep the lamp and signal between the guard and the -5.11 m walk.
const approach = wayFrame([
  [910.1, 204.2],
  [933.2, 165.2],
])
export const lamp = approach(17.72, -4.47)
export const head = approach(18.93, -4.47).at
export const farHead: Vec2 = [915.57, 156.45]
export const repeater: Vec2 = [920.43, 160.15]
export const limit: Vec2 = [911, 153.3]

export default {
  bounds: [905, 148, 927, 201],
  walls: [
    ['gonville', [approach(6.9, -4.31).at, approach(20.9, -4.31).at], 0.05, 1.37],
    // Stop short of the cycleway w3986755. Leave the crossing of
    // Parkside w484357363 open between the two runs.
    [
      'park',
      [
        [906.5, 149.7],
        [909.2, 151.65],
        [916, 156.95],
      ],
      0.065,
      1.06,
    ],
    [
      'corner',
      [
        [920.2, 160.2],
        [925.65, 164.07],
      ],
      0.065,
      1.06,
    ],
  ],
  solids: [
    ['column', post(lamp.at, 0.18), 8.67],
    ['signal', post(head, 0.13), 3.8],
    ['park-signal', post(farHead, 0.13), 3.8],
    ['repeater', post(repeater, 0.13), 3.8],
    ['speed', post(limit, 0.08), 3.75],
  ],
} satisfies PlacePlan

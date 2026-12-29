import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { post } from '../../yardPlan'

export const westTree: Vec2 = [-2191.4, -558.18]
export const eastTree: Vec2 = [-2176.55, -555.08]
export const pathLight: Vec2 = [-2194.28, -534.8]

// The two guards start south of the pedestrian spine w1496662718/19.
// The east one stands behind the pavement, 4.75 m off the mapped axis.
// Heights and tree centres estimated from Curt1us, 10 May 2017.
export default {
  bounds: [-2195, -569, -2166, -530],
  ways: ['w164369010'],
  walls: [
    [
      'east',
      [
        [-2192.78, -542.79],
        [-2193.89, -542.92],
        [-2194.71, -535.76],
      ],
      0.14,
      1.13,
    ],
    [
      'west',
      [
        [-2201.64, -543.8],
        [-2203.13, -530.75],
      ],
      0.14,
      1.09,
    ],
    [
      'lamp',
      [
        [-2182.08, -554.9],
        [-2181.92, -554.9],
      ],
      0.16,
      7.1,
    ],
  ],
  solids: [
    ['tree-west', post(westTree, 0.4), 3],
    ['tree-east', post(eastTree, 0.4), 3],
    ['path-light', post(pathLight, 0.13), 1.08],
  ],
} satisfies PlacePlan

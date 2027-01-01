import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'

// Pierced wall at the garage end of 2A. It finishes on the house
// side of the separate footway w764392126.
export const screen: [Vec2, Vec2] = [
  [844.783, -1926.332],
  [839.696, -1922.328],
]
// The street plate faces across the short end of Leys Avenue.
export const plate: [Vec2, Vec2] = [
  [912.619, -2007.144],
  [911.606, -2008.253],
]

// No through road except cycles, beside the timber fence.
export const signPost: Vec2 = [911.258, -2002.94]
export const cabinet: [Vec2, Vec2] = [
  [911.263, -2008.83],
  [910.797, -2009.34],
]

// The heat pump stands against the back wall of the covered entrance
// at No. 65. The space in front leads to the door on its right.
export const pump: [Vec2, Vec2] = [
  [801.994, -1917.61],
  [802.769, -1918.254],
]

const [x, z] = signPost
const half = 0.041
export default {
  bounds: [798, -2010, 934, -1901],
  walls: [
    ['screen', screen, 0.186, 1.037],
    ['plate', plate, 0.047, 0.856],
    ['cabinet', cabinet, 0.365, 0.952],
    ['heat-pump', pump, 0.386, 1.48],
  ],
  solids: [
    [
      'sign',
      [
        [x - half, z - half],
        [x - half, z + half],
        [x + half, z + half],
        [x + half, z - half],
      ],
      3.088,
    ],
  ],
} satisfies PlacePlan

import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'

// The two posts flank w163615826. Keep its full 3.6 m service lane open.
// The north fence follows the face of the brick hut w1298162136. The
// splay, the end of the south wall and the tree position are estimates.
export const south: Vec2 = [-828.5, 163.35]
export const north: Vec2 = [-827.34, 157.61]
export const wall: Vec2[] = [
  [-828.26, 163.94],
  [-850.85, 159.86],
]
export const fence: Vec2[] = [north, [-826.95, 157.18], [-826.62, 153.08], [-826.42, 150.15]]

// The stair and the painter share the frame of the east wall, edge 4.
export const corner: Vec2 = [-892.5, 147.7]
export const angle = Math.atan2(16.7, 3.3)
const east = (x: number, z: number): Vec2 => [
  corner[0] + Math.cos(angle) * x + Math.sin(angle) * z,
  corner[1] - Math.sin(angle) * x + Math.cos(angle) * z,
]
const post = ([x, z]: Vec2): Vec2[] => [
  [x, z - 0.14],
  [x, z + 0.14],
]

export default {
  homes: ['w163615823'],
  bounds: [-893, 130, -825, 165],
  trees: [[-845, 160.21, 11.5, 8.75, 'Betula']],
  walls: [
    ['south', wall, 0.35, 1.51],
    ['north', fence, 0.09, 2.16],
    ['concrete', post(south), 0.29, 2.18],
    ['timber', post(north), 0.28, 2.45],
  ],
  solids: [['stair', [east(4.94, 0), east(17.1, 0), east(17.1, 2.38), east(4.94, 2.38)], 5.5]],
} satisfies PlacePlan

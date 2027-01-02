import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'

// Metres north-east along the staggered crossing w1587285895, from
// w141699652 towards w1587285896, then right towards the southbound lane.
export const yaw = Math.atan2(4.4, 4.2)
const c = Math.cos(yaw),
  s = Math.sin(yaw)
export const at = (u: number, v: number): Vec2 => [-463.9 + u * c + v * s, -1118.7 - u * s + v * c]

// Keep the posts outside the crossing and its two staggered approaches.
export const posts = [
  at(-0.83, 1.78),
  at(2.6, 2.02),
  at(7.75, -0.38),
  // Matching poles on the two outside kerbs of Victoria Road.
  at(5.5, 10.55),
  at(8.74, -9.46),
]
export const keepLeft = [at(-1.49, 0.62), at(8.81, 0.24)]
const base = ([x, z]: Vec2, r: number): [Vec2, Vec2, Vec2, Vec2] => [
  [x - r, z - r],
  [x - r, z + r],
  [x + r, z + r],
  [x + r, z - r],
]
export default {
  bounds: [-469, -1134, -449, -1111],
  ways: ['w3905471', 'w136023194', 'w36885222', 'w136023185'],
  solids: [
    ...posts.map((p, i): NonNullable<PlacePlan['solids']>[number] => ['signal-' + i, base(p, 0.09), 3.95]),
    ['bollard', base(keepLeft[0], 0.2), 1.1],
    ['north-bollard', base(keepLeft[1], 0.2), 1.1],
  ],
} satisfies PlacePlan

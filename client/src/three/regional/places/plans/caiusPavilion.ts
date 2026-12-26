import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'

// Gonville & Caius, w209556815. Metres north along the veranda from
// the south wing, then towards the field. See the photograph cited
// in the block. Positions of the two benches are estimates.
export const front = [-576.6, 728.3, -575.7, 709] as const
export const benches = [5.6, 13.4]
const [x, z, X, Z] = front
const width = Math.hypot(X - x, Z - z),
  c = (X - x) / width,
  s = (Z - z) / width
const at = (u: number, v: number): Vec2 => [x + c * u - s * v, z + s * u + c * v]

const left = 3.9,
  right = 15.2
export const bays = 5
export const step = (right - left) / bays
export const posts = Array.from({ length: bays + 1 }, (_, i) =>
  Math.min(right - 0.09, Math.max(left + 0.09, left + i * step))
)

export default {
  walls: [
    // The centre bay is open all the way back to the recessed doors.
    ['south-rail', [at(posts[0], 0.02), at(posts[2], 0.02)], 0.09, 1.02],
    ['north-rail', [at(posts[3], 0.02), at(posts[5], 0.02)], 0.09, 1.02],
    ...posts.map((u, i): [string, Vec2[], number, number] => [
      'post-' + i,
      [at(u - 0.075, 0.02), at(u + 0.075, 0.02)],
      0.15,
      2.8,
    ]),
    ...benches.map((u, i): [string, Vec2[], number, number] => [
      'bench-' + i,
      [at(u - 0.85, 1), at(u + 0.85, 1)],
      0.44,
      0.9,
    ]),
  ],
} satisfies PlacePlan

import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'

// D04 B696, south of the entrance to Lammas Field. The neighbouring
// roofs step back at 3.4 m intervals in the 2022 EA 1 m composite.
// A road-facing setback at w174752184 restores that interval and room
// for the low garden wall. Keep the shared edge against w174752214.
const party = (x: number): Vec2 => [x, 931.7 + ((x + 488) * 0.8) / 8.4]
export const end: Vec2[] = [[-483.7, 938.1], party(-483.2), party(-491.335), [-491.832, 937.341]]
export const lammasEndWall = { corners: 4, ring: end.flat() }

const at = frameAt([-493, 931.2], Math.atan2(-6, -0.5))
const edge = (x: number) => at(x, -0.477 - 0.0298 * x)
export const low = [
  [at(-8.22, -4.831), at(-8.097, -0.655), at(-7.911, -0.331), edge(-7.647), edge(-7.123)],
  [edge(-5.614), edge(-1.952)],
  [edge(-0.544), edge(0.425)],
  [edge(1.862), edge(5.891), at(5.906, -1.513)],
]
export const paths = [
  [at(-6.812, -8.07), edge(-6.976), edge(-5.821), at(-5.697, -8.016)],
  [at(-1.779, -5.025), edge(-1.792), edge(-0.691), at(-0.578, -5.025)],
  [at(0.637, -1.653), edge(0.619), edge(1.728), at(1.735, -1.653)],
]
export const green = [
  [at(-7.746, -4.601), at(-7.634, -0.918), at(-7.321, -0.737)],
  [at(-5.391, -0.84), at(-2.258, -0.964)],
  [at(2.079, -1.014), at(5.643, -1.13)],
]

// Leave the three paths open. The large robinia beside the
// middle path is already in grantchesterBays.
// https://www.geograph.org.uk/photo/5054749
export default {
  homes: ['w174752184', 'w174752214', 'w174752231'],
  bounds: [-494, 922, -483, 939],
  walls: [
    ['return', low[0], 0.214, 0.633],
    ['north', low[1], 0.214, 0.633],
    ['pier', low[2], 0.214, 0.633],
    ['south', low[3], 0.214, 0.633],
  ],
} satisfies PlacePlan

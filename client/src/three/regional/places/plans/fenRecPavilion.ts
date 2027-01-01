import { terrainHeight } from '@camwalk/shared'
import type { Vec2 } from '../../../../geo'
import { planted } from '../../bramptonPlanting'
import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'
import { plot, post, type Yard } from '../../yardPlan'

// w94342171 in w94342170. Its mapped ring includes the sheltered walk.
// Private hire and changing rooms remain shut. Keep w1210612451,
// w367700625, Fen Ditton FP 3 and the entrance off w24160784 clear.
// https://fenditton-pc.gov.uk/the-parish/the-pavilion/
export const east: Vec2 = [3563.64, -2178.3]
export const yaw = Math.atan2(1.3, -12.8)
const a = frameAt(east, yaw)
export const floor = 7.35
export const posts = [1.584, 3.746, 6.108, 8.414, 10.708, 12.889]
export const line = -0.286
export const front = -1.457
export const rail = [1.136, 5.558]
const ring = (l: number, r: number, b: number, t: number) => [...a(l, t), ...a(r, t), ...a(r, b), ...a(l, b)]
const walk = ring(-0.113, 13.129, front, 0.242)
const dy = floor - terrainHeight(walk[0], walk[1])
const roof: [number, number, number[]] = [2.176 + dy, 3.049 + dy, walk]
export const fenRecWalk = {
  corners: 4,
  parts: [
    ring(0, 12.954, -9.146, front),
    ...posts.map((x) => ring(x - 0.064, x + 0.064, line - 0.064, line + 0.064)),
  ],
  above: [roof],
}

export const fence = [
  {
    line: [a(13.036, -1.65), a(14.128, -1.661), a(17.761, -1.659), a(17.761, -8.828), a(14.234, -8.828)],
    tint: '#86694e',
  },
]
export const yard: Yard = {
  paving: [
    {
      ring: [
        a(-1.181, 0.414),
        a(-1.323, -1.79),
        a(0.076, -1.789),
        a(0.059, front),
        a(13.021, front),
        a(14.103, front),
        a(14.128, -0.121),
        a(12.995, 0.419),
        a(4.055, 0.419),
      ],
      finish: 'aggregate:#ab9e86',
      y: 0.004,
    },
    {
      ring: [
        a(12.932, -5.916),
        a(13.665, -5.971),
        a(14.517, -5.513),
        a(14.454, -3.572),
        a(13.99, -3.175),
        a(12.944, -3.175),
      ],
      finish: 'flags:#aa9d87',
      y: 0.009,
    },
  ],
}
// The blue goal on the near edge of w305516903 is visible in two
// directions. Basketball England identifies a full court in 2025.
// A high first return also falls near the centre of the far baseline.
export const goal = a(22.492, -1.079)
export const farGoal = a(38.189, -0.101)
export const seat = a(19.926, 0.986)
export const gate = [a(-1.739, -18.928), a(-2.494, -14.644)]
export const latch = a(-6.178, -19.071)
export default {
  bounds: [3524, -2184, 3571, -2157],
  homes: ['w94342171'],
  walls: [
    ...planted([], fence).walls,
    ['rail', [a(rail[0], line), a(rail[1], line), a(rail[1], front)], 0.099, 1.032],
    ['gate', gate, 0.151, 1.278],
  ],
  solids: [
    ['latch', post(latch, 0.166), 1.326],
    ['goal', post(goal, 0.159), 3.654],
    ['far-goal', post(farGoal, 0.159), 3.654],
    ['seat', plot(seat, yaw, 1.8, 0.545), 0.903],
  ],
} satisfies PlacePlan

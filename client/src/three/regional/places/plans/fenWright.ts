import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'
import { bushes, guards, type Yard } from '../../yardPlan'

// Opposite Harvest House. The 2026 photograph from Wright's Close looks
// along the clipped hedge and short wall. Leave the bus stop and path clear.
export const first: Vec2 = [3570.65, -2452.37]
export const yaw = Math.atan2(-11.01, -5.72)
const front = frameAt(first, yaw)
const lane = frameAt([3543.69, -2430.33], Math.atan2(29.39, 17.72))
export const yard: Yard = {
  paving: [
    {
      ring: [front(10.443, 0.027), front(11.493, 0.028), lane(21.35, 4.63), lane(22.561, 4.634)],
      finish: 'flags:#aca590',
      y: -0.011,
    },
    {
      ring: [front(-4.189, -1.087), front(-0.937, -1.084), lane(33.247, 4.731), lane(36.732, 4.72)],
      finish: 'aggregate:#a5988c',
      y: -0.014,
    },
    {
      ring: [front(-0.173, 0.01), front(1.847, 0.016), front(1.842, 0.958), front(-0.166, 0.981)],
      finish: 'flags:#a59d88',
      y: -0.013,
    },
    {
      ring: [front(-1.381, 0.037), front(-0.141, 0.044), front(-0.142, 0.917), front(-1.395, 0.912)],
      finish: 'flags:#a59d88',
      y: -0.013,
    },
  ],
  edges: [
    {
      kind: 'wall',
      line: [lane(23.151, 5.247), lane(32.734, 5.36)],
      depth: 0.233,
      height: 0.543,
      tint: 'stock:#a86d58',
      coping: 'stone:#79675c',
    },
    {
      kind: 'privet',
      line: [lane(23.284, 5.998), lane(28.214, 6.031), lane(32.652, 6.083)],
      height: 2.482,
      depth: 1.104,
      tint: '#35502c',
    },
    {
      kind: 'leaves',
      line: [lane(17.888, 5.78), lane(20.764, 5.874)],
      height: 1.739,
      depth: 1.163,
      tint: '#4a6338',
      sprays: 3.92,
    },
    {
      kind: 'leaves',
      line: [lane(26.873, 6.851), lane(26.964, 10.882)],
      height: 1.109,
      depth: 0.629,
      tint: '#4b6932',
      sprays: 3.45,
    },
  ],
  shrubs: [
    [...lane(18.543, 7.631), 1.741, '#48632e'],
    [...lane(20.138, 8.387), 1.387, '#557239'],
    [...lane(25.554, 10.346), 0.752, '#496134'],
    [...lane(31.722, 10.556), 0.798, '#486427'],
    [...lane(29.481, 10.679), 0.891, '#577533'],
  ],
}
const guardsAt = guards(yard)
export default {
  bounds: [3555, -2461, 3575, -2440],
  homes: ['w607106576', 'w211724203'],
  walls: guardsAt.walls,
  solids: [...guardsAt.solids, ...bushes(yard)],
  trees: [
    [...lane(23.861, 8.364), 8.902, 5.691, 'Cupressus'],
    [...lane(19.434, 10.116), 5.264, 4.278],
  ],
} satisfies PlacePlan

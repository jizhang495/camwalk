import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { bushes, guards, offset, type Yard } from '../../yardPlan'

// Marfield Court. The short front runs nearly parallel to w1544324058.
// The pedestrian line passes in front of the hedge, across the mouth
// of w4047742, then in front of the surgery next door.
const front: Vec2[] = [
  [1033.3, -2046.4],
  [1041.9, -2036.7],
]
export const at = (u: number, d: number) => offset(front, u, -d)
const privet = [
  at(-0.518, -4.591),
  at(6.717, -5.238),
  at(10.475, -5.555),
  at(12.187, -4.018),
  at(12.986, -1.456),
  at(13.032, -0.107),
]
export const plaque = offset(privet, 5.644, 0.368)
export const angle = Math.atan2(privet[0][1] - privet[1][1], privet[1][0] - privet[0][0])
const yaw = Math.atan2(-9.7, 8.6)
export const yard = {
  paving: [
    {
      ring: [
        at(10.388, -5.552),
        at(11.663, -7.239),
        at(18.977, -7.924),
        at(19.174, 3.388),
        at(18.901, 11.325),
        at(18.91, 21.273),
        at(14.875, 21.267),
        at(13.915, 18.734),
        at(13.843, 1.811),
        at(13.063, -1.492),
        at(12.154, -4.041),
      ],
      finish: 'aggregate:#90796c',
      y: -0.026,
    },
    {
      ring: [
        at(12.913, -0.425),
        at(13.917, -0.423),
        at(13.96, 18.897),
        at(12.894, 18.892),
        at(12.875, 11.832),
        at(12.711, 11.748),
        at(12.704, 7.241),
        at(12.935, 7.204),
      ],
      finish: 'flags:#d2b888',
      y: -0.018,
    },
  ],
  edges: [
    { kind: 'hedge', line: privet, height: 1.336, depth: 0.636, tint: '#85a73b' },
    { kind: 'board', line: [at(-0.583, -4.473), at(-0.527, 7.657)], height: 1.689, tint: '#97785e' },
    {
      kind: 'board',
      line: [at(18.959, -6.868), at(19.174, 3.388), at(18.901, 11.325), at(18.91, 21.273)],
      height: 1.229,
      tint: '#7c4837',
    },
  ],
  shrubs: [
    [...at(0.149, -2.813), 1.19, '#557331'],
    [...at(0.887, -2.881), 1.031, '#48652b'],
    [...at(17.946, 21.687), 1.062, '#517338'],
    [...at(18.627, 22.321), 1.377, '#597c41'],
    [...at(19.361, 22.051), 0.946, '#6a8241'],
  ],
  bins: [
    [...at(18.014, 19.327), yaw - 0.881, '#303d37'],
    [...at(18.117, 20.405), yaw - 0.437, '#33684d'],
  ],
} satisfies Yard
const boundary = guards(yard)

export default {
  bounds: [1027, -2053, 1064, -2026],
  trees: [
    [...at(2.244, -1.763), 6.513, 7.239],
    [...at(19.292, 22.664), 8.167, 9.017],
  ],
  walls: boundary.walls,
  solids: [
    ...boundary.solids,
    ...bushes(yard),
    ['entrance', [at(8.673, 7.247), at(12.804, 7.265), at(12.804, 11.844), at(8.673, 11.801)], 3.45],
  ],
} satisfies PlacePlan

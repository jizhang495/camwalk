import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { bushes, guards, offset, plot, type Yard } from '../../yardPlan'

// 32 Arbury Road, parallel to the main gable. The west red door serves
// the practice. Both it and the private entrance face an open court.
export const front: Vec2[] = [
  [1051, -2027.5],
  [1057.3, -2018.9],
]
export const at = (u: number, d: number) => offset(front, u, -d)
const yaw = Math.atan2(-8.6, 6.3)
export const stands = [-5.386, -4.941]
export const board = [at(2.047, -8.051), at(15.022, -8.246)]
export const yard = {
  paving: [
    {
      ring: [
        at(-5.762, 1.873),
        at(-5.543, -3.136),
        at(-5.367, -8.587),
        at(14.763, -8.66),
        at(14.337, 1.447),
        at(10.563, 1.451),
        at(10.556, 0.075),
        at(-0.055, 0.063),
        at(-0.052, 1.881),
      ],
      finish: 'flags:#918777',
      y: -0.015,
    },
  ],
  edges: [
    {
      kind: 'leaves',
      line: [at(-5.627, -7.951), at(-5.533, -5.228), at(-5.527, -0.221)],
      height: 1.77,
      depth: 0.461,
      tint: '#4d702f',
    },
    {
      kind: 'hedge',
      line: [at(14.642, -7.298), at(14.442, 1.413)],
      height: 1.326,
      depth: 0.919,
      tint: '#52702e',
    },
  ],
  shrubs: [
    [...at(-5.167, -6.369), 1.513, '#536933'],
    [...at(-5.183, -4.532), 1.687, '#799850'],
    [...at(-5.241, -3.416), 1.013, '#698549'],
    [...at(-5.361, -2.374), 0.867, '#819d53'],
    [...at(1.014, -1.026), 0.38, '#597636'],
    [...at(2.176, -0.972), 0.295, '#8a9237'],
    [...at(3.536, -0.988), 0.421, '#627446'],
    [...at(9.942, -1.167), 1.484, '#796244'],
    [...at(11.517, -5.797), 1.925, '#587132'],
    [...at(13.213, -4.954), 1.741, '#496031'],
  ],
} satisfies Yard
const boundary = guards(yard)
type Solid = NonNullable<PlacePlan['solids']>[number]

export default {
  bounds: [1040, -2034, 1062, -2010],
  // Two distinct crowns on EA TL4560 over the entrance and east fence.
  trees: [
    [...at(-5.662, -6.002), 7.935, 7.982],
    [...at(13.342, -6.83), 11.627, 8.079],
  ],
  walls: [
    ...boundary.walls,
    ['low-boards', [board[0], at(4.383, -8.086)], 0.131, 0.762],
    ['high-boards', [at(4.383, -8.086), board[1]], 0.131, 1.484],
  ],
  solids: [
    ...boundary.solids,
    ...bushes(yard),
    ['board', plot(at(-5.59, -8.051), yaw, 0.801, 0.178), 2.54],
    // The low side wing is visible between Marfield Court and the
    // surgery. Keep the public walk and private side gate clear.
    ['west-return', [at(-5.972, 1.607), at(-5.043, 1.607), at(-5.552, 9.103), at(-6.929, 9.103)], 2.712],
    ['bay', plot(at(2.214, -0.367), yaw, 3.035, 0.74), 3.27],
    ['porch', plot(at(5.382, -0.215), yaw, 2.016, 0.439), 2.965],
    ...stands.map((x, i): Solid => ['rack-' + i, plot(at(x, 0.838), yaw, 0.065, 0.765), 0.846]),
  ],
} satisfies PlacePlan

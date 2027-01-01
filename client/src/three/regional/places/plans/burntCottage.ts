import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'
import { bushes, guards, post, type Yard } from '../../yardPlan'

// Gable towards the road. The older map uses the garden boundary for
// the western edge and places the side of the house across the drive.
export const origin: Vec2 = [-1724.116, 2662.396]
export const yaw = Math.atan2(-9.904075, -1.39135),
  base = 13.158
export const at = frameAt(origin, yaw)
export const wide = 6.632,
  depth = 11.462,
  rear = 14.091,
  end = 9.137
export const burntCottageWalls = {
  w179424770: {
    corners: 6,
    ring: [
      at(0, 0),
      at(wide, 0),
      at(wide, -8.237),
      at(end, -8.237),
      at(end, -rear),
      at(0.23, -rear),
      at(0.23, -depth),
      at(0, -depth),
    ].flat(),
  },
}
export const leaves = [
  [at(-4.789, 1.816), at(-4.551, -0.124)],
  [at(-0.716, 1.816), at(-1.113, -0.101)],
]
export const fence = [at(-0.716, 1.816), at(3.202, 1.772)]
export const stem = at(1.086, 1.114),
  plum = at(-6.662, 0.215)
export const drive = [
  at(-5.404, 3.359),
  at(-0.279, 3.164),
  at(-0.279, 1.818),
  at(0.031, 1.103),
  at(0.031, -10.18),
  at(-2.445, -10.18),
  at(-2.445, -9.967),
  at(-7.971, -9.967),
  at(-7.842, -5.178),
  at(-4.936, -3.012),
]
export const yard: Yard = {
  edges: [
    {
      kind: 'hedge',
      line: [at(3.104, 1.664), at(6.897, 1.476), at(7.821, 0.782)],
      height: 1.339,
      depth: 1.147,
      tint: '#385124',
    },
    {
      kind: 'hedge',
      line: [at(-8.217, -8.364), at(-8.04, -3.237), at(-6.309, 1.011), at(-5.048, 1.124)],
      height: 1.761,
      depth: 1.011,
      tint: '#4e4526',
    },
  ],
  // The outbuilding appears on the 2019 boundary map and has a separate
  // pitched roof in the height survey. Its finishes are estimates.
  sheds: [
    {
      at: at(-5.304, -12.852),
      yaw: yaw + 0.025,
      size: [5.243, 6.044, 2.548, 4.797],
      walls: 'matte:#624f40',
      roof: 'slate:#6c5648',
      door: '#625848',
    },
  ],
  // The silver car is illustrative, based on the period letting photograph.
  cars: [{ at: at(-2.754, -7.359), yaw: yaw + Math.PI - 0.091, paint: 4, scale: 0.889 }],
  shrubs: [
    [...at(-5.625, -1.864), 1.774, '#3c4d24'],
    [...at(-5.994, 0.418), 1.793, '#433624'],
    [...at(-0.417, -0.052), 0.763, '#4b6029'],
    [...at(-0.56, -4.411), 0.719, '#4a5522'],
    [...at(0.372, 0.838), 1.469, '#36401e'],
    [...at(1.232, 0.916), 1.131, '#314d29'],
    [...at(2.645, 1.128), 0.913, '#446328'],
    [...at(3.631, 0.906), 1.945, '#354626'],
    [...at(4.602, 1.068), 2.536, '#425328'],
    [...at(6.735, 0.572), 2.987, '#4d5c2d'],
    [...at(7.337, -3.921), 1.106, '#486321'],
  ],
}
const garden = guards(yard)
export default {
  homes: ['w179424770'],
  bounds: [-1728, 2653, -1706, 2672],
  walls: [
    ...garden.walls,
    ['left', leaves[0], 0.099, 1.118],
    ['right', leaves[1], 0.099, 1.118],
    ['fence', fence, 0.114, 1.173],
  ],
  solids: [
    ...garden.solids,
    ...bushes(yard),
    ['trained', post(stem, 0.163), 4.111],
    ['plum', post(plum, 0.273), 5.623],
  ],
} satisfies PlacePlan

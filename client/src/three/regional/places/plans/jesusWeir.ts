import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { offset, plot, type Quad } from '../../yardPlan'

// w30335817 from Jesus Green to Chesterton Road. Measure s along the
// footbridge and u upstream. The island carries the four central columns.
const bridge: Vec2[] = [
  [228.3, -965.1],
  [205.8, -1011.4],
]
export const yaw = Math.atan2(46.3, -22.5)
export const at = (s: number, u: number) => offset(bridge, s, -u)
export const plinth = { centre: at(24.955, -0.185), length: 3.33, depth: 3.07, top: 1.25 }

// From the southern end of the plinth around the apron to the concrete
// return on the narrow strip between w144555410 and w304067419.
export const apron: Vec2[] = [
  at(23.29, 1.35),
  at(23.85, 3.39),
  at(24.77, 4.46),
  at(29.88, 5.68),
  at(34.06, 8.13),
  [207.98, -996.85],
]
// The float line protects the weir mouth. The lock cut is on the other
// side of the southern island, outside both lines.
export const boom: [Vec2, Vec2] = [
  [213.236, -973.799],
  [185.943, -986.399],
]
export const crest: [Vec2, Vec2] = [
  [195.19, -993.37],
  [207.12, -992.06],
]

// Under the bridge the solid tops stay below the deck. Keep the lowest
// slab separate from the columns to leave room between the shafts.
const feet = [23.8, 26.15].flatMap((s) => [-0.6, 0.6].map((u) => at(s, u)))
export default {
  bounds: [185, -998, 222, -973],
  walls: [['island-rail', apron, 0.085, 1.23]],
  solids: [
    ['cap', plot(plinth.centre, yaw, plinth.length, plinth.depth), 0.34, 'ground'],
    ...feet.map((p, i): [string, Quad, number, 'ground'] => [
      'column-' + i,
      plot(p, yaw, 0.425, 0.425),
      3.44,
      'ground',
    ]),
  ],
} satisfies PlacePlan

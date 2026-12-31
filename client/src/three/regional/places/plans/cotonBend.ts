import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'
import { plot } from '../../yardPlan'

// The lower roof at the first gable projects towards the private drive.
// Its two small timber posts are behind the roadside hedge.
export const posts = [0.19, 3.67]
const yaw = Math.atan2(8.6, -7.7)
const at = frameAt([-2027.4, 2447.9], yaw)

// The black path along the houses is behind a grass verge. The
// mapped pavement rejoins it beyond the corner and the picket gate.
export const path: Vec2[][] = [
  [
    [-1997.42, 2465.106],
    [-1994.827, 2470.208],
    [-1971.374, 2484.489],
    [-1957.251, 2490.012],
  ],
  [
    [-1998.473, 2466.072],
    [-1995.743, 2471.323],
    [-1972.01, 2485.774],
    [-1958.427, 2491.086],
  ],
]

export default {
  bounds: [-1999, 2464, -1956, 2501],
  // EA TL4055 first returns. The trees frame the street photograph.
  // Birch by the roof is also recorded in 26/0619/TTCA. Positions
  // of the trunks and any recent crown reductions are uncertain.
  trees: [
    [-1982.96, 2481.66, 10.2, 7.1, 'Betula'],
    [-1966.91, 2491.95, 5.653, 4.724, 'Betula'],
  ],
  homes: ['w179425620', 'w201593315', 'w179425611', 'w201593332'],
  solids: posts.map((x, i): NonNullable<PlacePlan['solids']>[number] => [
    'post-' + i,
    plot(at(x, 1.2), yaw, 0.128, 0.128),
    2.32,
  ]),
} satisfies PlacePlan

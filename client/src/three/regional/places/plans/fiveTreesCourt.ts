import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'
import { post } from '../../yardPlan'

// D10 B257. The two straight sections of w1265325988 run from the
// footpath at Five Trees to the entrance on Fen Road. Positive V is
// on the side of the paired houses and the retained tree n12417467941.
export const bend = Math.atan2(-29.2, 20.9)
export const yaw = Math.atan2(-18.9, 21.6)
export const inner = frameAt([2519.4, -1866.2], bend)
export const entrance = frameAt([2540.3, -1837], yaw)
export const lamps = [entrance(11.6, -4.91), inner(19.73, 3.6)]
export const bollards = [6.08, 9.32, 14.4, 17.12].map((u) => entrance(u, -4.72))
type Solid = NonNullable<PlacePlan['solids']>[number]

// Locations and growth of the new trees are estimates. The tree on
// the western lawn is already present in the map.
export const saplings: NonNullable<PlacePlan['trees']> = [
  [...entrance(12.95, 7.25), 5.15, 2.4],
  [...entrance(20.11, -4.55), 3.6, 1.82],
  [...inner(13.53, 4.8), 4.1, 2.22],
]

export default {
  bounds: [2518, -1862, 2565, -1818],
  trees: [
    ...saplings,
    // Five Trees park beyond the footpath. EA last returns locate the
    // crown and the January 2024 view gives its approximate full height.
    [2512.3, -1871, 12.6, 9.2],
  ],
  solids: [
    ['lamp', post(lamps[0], 0.18), 7.95],
    ['lamp', post(lamps[1], 0.18), 5.72],
    ...bollards.map((p): Solid => ['timber', post(p, 0.14), 0.96]),
  ],
} satisfies PlacePlan

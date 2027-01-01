import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'
import { plot } from '../../yardPlan'

// D01 B604. Metres down Regent Street from 37–39, then towards the
// Piece. The 25 October 2026 view from Parker’s Tavern shows blue boards
// round the works, two stacked cabins and a staggered row of planters.
// https://www.cambridge-news.co.uk/news/cambridge-news/former-cambridge-restaurant-put-good-34808482
// Keep the permanent routes through this temporary scene. The cabin sits
// back on the paved island between w43044155 and w1324682275. Both ends
// of the boards stop before the cycle links and the hotel drive.
const yaw = (-60.86 * Math.PI) / 180
const line = frameAt([547.4, 284.2], yaw)
export const at = (u: number, v: number) => line(u, -v)
export const face = yaw - Math.PI / 2
export const hoarding = [
  at(-0.08, 8.94),
  at(-43.68, 5.46),
  at(-46.52, 5.36),
  at(-46.58, 3.11),
  at(-44.4, 1.64),
  at(-22, 0.72),
  at(-0.09, 0.04),
]
export const cabin = at(-35.54, 15.39)
// Along the pavement join in front of the railings, in groups of 2, 3, 3.
export const planterYaw = face - Math.atan(0.39)
export const boxes = [11.27, 10.57, 9.74, 9.03, 8.32, 7.44, 6.73, 6.02].map((v) =>
  at(-52.95 + 0.39 * (v - 6.02), v)
)

export default {
  bounds: [526, 231, 556, 285],
  walls: [['boards', hoarding, 0.11, 2.43]],
  solids: [
    ['canteen', plot(cabin, face, 4.9, 3.2), 5.58],
    ...boxes.map((p, i): NonNullable<PlacePlan['solids']>[number] => [
      'planter-' + i,
      plot(p, planterYaw, 0.73, 0.44),
      0.63,
    ]),
  ],
} satisfies PlacePlan

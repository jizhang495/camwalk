import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'
import { plot } from '../../yardPlan'

// D06 B784-07. The two villas face Hills Road across the
// cycleway w566807935. Keep the entrance of each drive open.
export const tudorAngle = Math.atan2(11.2, -4.3)
export const tudor = frameAt([1555.5, 2453], tudorAngle)
export const step = frameAt([1557.3, 2472], Math.atan2(5.2, -2))
export const frontHedges = [
  [tudor(-2.805, 1.046), tudor(-2.517, 9.146), tudor(0.075, 9.63)],
  [tudor(6.737, 8.848), tudor(12.217, 8.348), tudor(12.276, 1.513)],
]
export const bush = [step(0.195, 1.63), step(2.989, 1.708)]
export const lowScreen = [step(6.691, 5.046), step(9.94, 5.046)]
export const posts = [0.573, 2.894]
export const projection = 0.813
export default {
  homes: ['w172139007', 'w172138954'],
  bounds: [1549, 2437, 1574, 2476],
  solids: [
    [
      'front-bow',
      [tudor(3.037, -0.06), tudor(3.037, projection), tudor(7.731, projection), tudor(7.731, -0.06)],
      5.55,
    ],
    ['left-post', plot(tudor(posts[0], 1.23), tudorAngle, 0.168, 0.168), 2.752],
    ['right-post', plot(tudor(posts[1], 1.23), tudorAngle, 0.168, 0.168), 2.752],
  ],
  walls: [
    ['low-boundary', frontHedges[0], 1.023, 2.479],
    ['high-boundary', frontHedges[1], 1.167, 2.924],
    ['porch-privet', bush, 1.26, 1.827],
    ['bay-privet', lowScreen, 0.883, 0.79],
  ],
} satisfies PlacePlan

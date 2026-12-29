import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { frameAt, solidLine } from '../../solidSpans'
import { plot, type Quad } from '../../yardPlan'

// Lower crossing of Hills Road. N Chadwick, 16 February 2019, CC BY-SA 2.0.
// https://www.geograph.org.uk/photo/6538019
// Metres on w89356182 from its joint with w89356175, positive towards
// the station and to the right towards the railway. EA ground rises
// between 4 and 6 m out. The barrier meets the foot of the brick wing.
export const south = 'w89356182'
export const north = 'w89356175'
export const path = 'w507356339'
export const approach = frameAt([1184.5, 1481.1], Math.atan2(72.9, 29.5))
export const barrier = [approach(-27, 3.9), approach(-12, 3.9)]
export const fence = [approach(-25, 5.65), approach(-12, 5.65)]

// Estimate the posts from the view beyond the beam. Outside the west
// edge of w507356339, including both lines of riders on that path.
export const limit: Vec2 = [1198.52, 1440.3]
export const bends: Vec2 = [1204.1, 1432.39]

// EA returns along the north-west shoulder are mostly 0.5–1 m above
// ground behind the signs. Model the concrete foot here. The tall
// sheets in the February view may only have been there during works.
export const plinth: Vec2[] = [
  [1194.54, 1447.2],
  [1197.1, 1441.79],
  [1206.32, 1428.85],
]
const solids: NonNullable<PlacePlan['solids']> = solidLine('plinth', plinth, 0.22, 0.87).map(
  ({ id, points, height }) => [id, points as Quad, height, 'ground']
)
for (const [i, p] of [limit, bends].entries())
  solids.push(['post-' + i, plot(p, 0, 0.086, 0.086), 2.55, 'ground'])

export default {
  bounds: [1175, 1428, 1213, 1509],
  ways: [south, north, path],
  walls: [
    ['guard', barrier, 0.23, 0.72],
    ['wire', fence, 0.1, 2.16],
  ],
  solids,
} satisfies PlacePlan

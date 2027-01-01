import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'
import { bushes, guards, plot, type Yard } from '../../yardPlan'

// D10 B262. The pale car stands beside the hedge and the timber
// partition in the Bidwells photograph. The fence and the practice
// forecourt are already part of the adjoining Novo plan.
// https://www.onthemarket.com/details/17580813/
const pairYaw = Math.atan2(-4.3, 4.5)
const pair = frameAt([1987, -1810.3], pairYaw)

// The front of 208 is set at an angle to the door of 210. The paving
// continues between the end wings, leaving the entrance open from the bend.
// https://www.rightmove.co.uk/house-prices/details/80c51d01-a446-4a51-80cc-c9d5e48c17b1
const frontYaw = Math.atan2(-3.9, 3.7)
const front = frameAt([2017.9, -1783.5], frontYaw)
const right = frameAt([2023.8, -1770], Math.atan2(-5.1, 0.9))
const turn = frameAt([2028.9, -1779.2], Math.atan2(-8.4, 0.4))

// Parked between the two entrances, angled back into the court.
export const bike = { at: turn(3.185, 2.107), yaw: 2.178 }
export const courtyard: Yard = {
  paving: [
    {
      ring: [pair(-4.197, -0.076), pair(6.106, -0.076), pair(6.278, 9.668), pair(-4.167, 8.211)],
      finish: 'looseGravel:#bfa887',
    },
    {
      ring: [pair(0.694, 0.228), pair(1.958, 0.223), pair(1.952, 8.973), pair(0.716, 8.846)],
      finish: 'flags:#b49f86',
      y: -0.008,
    },
    {
      ring: [pair(6.076, -0.067), pair(13.048, -0.067), pair(13.042, 10.746), pair(6.227, 9.656)],
      finish: 'aggregate:#aa977a',
      y: -0.016,
    },
    {
      ring: [
        front(0.031, -0.046),
        front(5.521, -0.048),
        [2024.937, -1783.449],
        [2029.05, -1779.244],
        [2029.456, -1770.755],
        right(-0.131, -0.062),
        right(5.081, -0.063),
        right(5.037, 11.834),
        [2010.133, -1768.491],
        front(0.104, 15.653),
      ],
      finish: 'herringbone:#aca296',
    },
    {
      ring: [turn(1.053, 0.055), turn(8.301, 0.046), turn(8.297, 1.004), turn(1.063, 1.056)],
      finish: 'flags:#ac9582',
      y: -0.008,
    },
  ],
  edges: [
    {
      kind: 'privet',
      line: [pair(7.533, 1.155), pair(7.582, 3.395)],
      depth: 0.844,
      height: 1.598,
      tint: '#597435',
    },
  ],
  shrubs: [
    [...pair(6.684, 0.85), 1.214, '#6c803e'],
    [...pair(7.132, 1.316), 1.378, '#57703b'],
    [...pair(6.971, 3.189), 0.986, '#788439'],
    [...turn(6.235, 0.863), 0.366, '#a35539'],
    [...turn(6.725, 0.765), 0.651, '#68843d'],
  ],
  cars: [
    { at: pair(9.551, 3.674), yaw: pairYaw + Math.PI, paint: 2, scale: 0.846 },
    { at: front(3.482, 3.577), yaw: frontYaw + Math.PI, paint: 6, scale: 0.931 },
  ],
}
const guard = guards(courtyard)
export default {
  bounds: [1978, -1814, 2030, -1762],
  homes: ['w135932562'],
  walls: guard.walls,
  solids: [...guard.solids, ...bushes(courtyard), ['motorcycle', plot(bike.at, bike.yaw, 0.702, 2.025), 1.161]],
} satisfies PlacePlan

import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'
import { bushes, guards, thicketEnds, type Yard } from '../../yardPlan'

// The screen sits behind the footway with the pedestrian gate folded
// in. The broad side drive alongside No. 85 continues to a closed garage.
// https://www.rightmove.co.uk/house-prices/details/9ee70e43-9dd7-4137-9ae0-aaae99ca9cce
export const yaw = Math.atan2(6.9, -5.6)
export const at = frameAt([579, -1973.4], yaw)
export const yard: Yard = {
  paving: [
    {
      ring: [at(-2.431, -10.323), at(-0.042, -10.323), at(0.034, 1.348), at(0.612, 7.812), at(-2.391, 7.838)],
      finish: 'aggregate:#b18c69',
    },
    {
      ring: [at(0.03, 0.591), at(1.114, 0.591), at(1.127, 1.496), at(0.076, 1.496)],
      finish: 'pavement:#ae9782',
    },
    {
      ring: [at(15.335, 0.126), at(18.047, 0.121), at(18.033, 7.664), at(15.258, 7.692)],
      finish: 'aggregate:#b6997d',
    },
  ],
  edges: [
    {
      kind: 'board',
      line: [at(0.673, 7.472), at(0.964, 7.468), at(0.991, 6.356)],
      height: 1.338,
      tint: '#94826d',
    },
    {
      kind: 'board',
      line: [at(2.687, 7.43), at(6.158, 7.369), at(9.363, 7.271)],
      height: 1.347,
      tint: '#8b7e69',
    },
    {
      kind: 'leaves',
      line: [at(9.749, 6.942), at(11.569, 6.887), at(13.269, 6.901)],
      height: 0.611,
      tint: '#536734',
      depth: 0.823,
    },
    {
      kind: 'privet',
      line: [at(8.894, 1.281), at(8.937, 4.175), at(9.305, 6.919)],
      height: 1.32,
      tint: '#64753b',
      depth: 0.456,
    },
    { kind: 'board', line: [at(-2.493, -8.327), at(-2.467, 0.265)], height: 1.672, tint: '#75624b' },
  ],
  shrubs: [
    [...at(9.983, 5.538), 1.911, '#597238'],
    [...at(10.869, 4.606), 2.733, '#7e904f'],
    [...at(12.176, 4.32), 2.345, '#667238'],
    [...at(10.439, 3.843), 1.841, '#47612e'],
    [...at(12.939, 5.561), 1.212, '#57722d'],
    [...at(9.711, 2.754), 1.581, '#718943'],
    [...at(8.317, 6.465), 1.063, '#60753b'],
  ],
}
const { walls, solids } = guards(yard)
export default {
  bounds: [566, -1994, 588, -1964],
  walls,
  solids: [...solids, ...bushes(yard), ...thicketEnds(yard)],
  // Chinese red barked birch 425500 outside 87/89, city schedule 2571.
  trees: [[581.2806, -1986.5758, 6.354, 6.537, 'Betula']],
} satisfies PlacePlan

import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'
import { bushes, guards, plot, type Quad, type Yard } from '../../yardPlan'

// Long wall of the pair on the positive side of w4075970, opposite Dalegarth.
// The two separate paths in the street study pass between these hedge ends.
export const yaw = Math.atan2(-13.6, 11.1)
export const at = frameAt([835.2, -1685.5], yaw)
export const doors = [4.107, 13.292]
export const posts = [doors[0] - 0.859, doors[1] + 0.859]
export const cypress = at(16.81, 3.31)
export const yard: Yard = {
  edges: [
    {
      kind: 'privet',
      line: [at(0.34, 7.09), at(2.52, 7.12)],
      height: 1.07,
      depth: 0.49,
      tint: '#607238',
    },
    {
      kind: 'privet',
      line: [at(5.71, 7.1), at(8.66, 7.08), at(11.91, 7.15)],
      height: 1.07,
      depth: 0.52,
      tint: '#79833b',
    },
    {
      kind: 'privet',
      line: [at(14.95, 7.12), at(17.44, 7.08)],
      height: 1.1,
      depth: 0.51,
      tint: '#687832',
    },
  ],
  shrubs: [
    [...at(8.28, 2.39), 1.39, '#685e39'],
    [...at(8.44, 3.23), 1.65, '#776d38'],
    [...at(8.682, 4.42), 1.052, '#617236'],
    [...at(7.81, 5.99), 0.978, '#748544'],
    [...at(6.41, 3.27), 1.665, '#6d7946'],
    [...at(6.22, 2.73), 1.173, '#606935'],
  ],
}
const { walls } = guards(yard)
export default {
  bounds: [828, -1686, 855, -1666],
  walls,
  solids: [
    ...bushes(yard),
    ...posts.map((x, i): [string, Quad, number] => ['porch-' + i, plot(at(x, 0.461), yaw, 0.245, 0.734), 2.46]),
    ['cypress', plot(cypress, yaw, 1.97, 2), 6.98],
  ],
} satisfies PlacePlan

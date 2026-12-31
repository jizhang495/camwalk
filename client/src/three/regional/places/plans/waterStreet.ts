import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'
import { bushes, guards, post, thicketEnds, type Yard } from '../../yardPlan'

// Looking west towards the Green Dragon. Two hipped pairs, then the
// listed house behind its railings. Measure from its west corner.
// https://www.geograph.org.uk/photo/7658882
const yaw = Math.atan2(19.2, 30.4)
const at = frameAt([1939.1, -1560.5], yaw)
const verge = (u: number) => 3.02 + 0.052 * u
const front = (u: number) => at(u, verge(u))
export const lamp = { at: at(35.82, verge(35.82) + 0.129), yaw }

// Leave the full raised pavement beside w43666131. Each gate closes
// the width of its path, with no new entrance through a private house.
const paths = [5.52, 13.52, 22.58, 26.04, 34.86]
export const gates = paths.map((u) => [front(u - 0.59), front(u + 0.59)])
const stock = 'gault:#ab9475:#918270:.72'
export const gardens: Yard = {
  paving: [
    {
      ring: [front(0), front(36), at(36, verge(36) + 0.51), at(0, verge(0) + 0.51)],
      finish: 'asphalt:#8e877d',
      y: 0.012,
    },
    ...paths.map((u) => ({
      ring: [at(u - 0.58, -0.5), at(u + 0.58, -0.5), front(u + 0.58), front(u - 0.58)],
      finish: 'flags:#b7a68d',
      y: 0.014,
    })),
  ],
  edges: [
    { kind: 'rails', line: [front(0), gates[0][0]], height: 1.1, tint: stock },
    { kind: 'rails', line: [gates[0][1], front(11.76)], height: 1.1, tint: stock },
    { kind: 'leaves', line: [at(0.54, 1.02), at(2.49, 1.17)], height: 3.24, depth: 1.37, tint: '#384a26' },
    { kind: 'board', line: [at(11.14, 0.49), at(12.5, 0.49)], height: 1.93, tint: '#6f4436' },
    { kind: 'wall', line: [at(11.76, 0.49), front(11.76), gates[1][0]], height: 0.92, tint: stock },
    { kind: 'palings', line: [gates[1][1], gates[2][0]], height: 0.92, tint: '#574f47' },
    { kind: 'palings', line: [gates[2][1], gates[3][0]], height: 0.98, tint: '#514941' },
    { kind: 'palings', line: [gates[3][1], gates[4][0]], height: 0.98, tint: '#5a524a' },
    { kind: 'wall', line: [gates[4][1], front(36)], height: 1.1, tint: stock },
  ],
  shrubs: [
    [...at(1.06, 2.41), 1.14, '#465330'],
    [...at(2.41, 2.13), 1.28, '#3f582b'],
    [...at(4, 2.31), 0.69, '#74763d'],
    [...at(7.12, 1.83), 1.12, '#566633'],
    [...at(9.12, 2.81), 0.78, '#65743d'],
    [...at(10.45, 1.77), 2.91, '#405627'],
    [...at(12.05, 2.01), 2.32, '#687136'],
    [...at(15.42, 1.86), 2.86, '#354622'],
    [...at(17, 2.57), 2.34, '#364d28'],
    [...at(19.11, 2.66), 1.74, '#436034'],
    [...at(20.85, 2.61), 1.81, '#5a613a'],
    [...at(24.1, 2.61), 2.29, '#4b6030'],
    [...at(27.94, 2.43), 1.79, '#506039'],
    [...at(29.51, 2.19), 2.03, '#3c502a'],
    [...at(31.16, 2.54), 1.55, '#536339'],
    [...at(33.24, 1.95), 0.87, '#677447'],
  ],
  bins: [
    [...at(32.08, 3.95), yaw, '#294266'],
    [...at(32.78, 3.98), yaw, '#254038'],
  ],
}
const { walls, solids } = guards(gardens)
export default {
  bounds: [1938, -1581, 1974, -1556],
  homes: ['w135978064', 'w135978713', 'w430102212', 'w135978717', 'w430102241'],
  walls: [
    ...walls,
    ...gates.map((line, i): NonNullable<PlacePlan['walls']>[number] => [
      'gate-' + i,
      line,
      0.061,
      i ? 0.98 : 1.1,
    ]),
  ],
  solids: [...solids, ...bushes(gardens), ...thicketEnds(gardens), ['lamp', post(lamp.at, 0.15), 6.05]],
} satisfies PlacePlan

import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'
import { bushes, guards, plot, post, type Yard } from '../../yardPlan'

// East end of w14473066. The two lawns w164365707 and w164365708
// flank the permissive approach w164348408. Leave this and both parts
// of The Green (w23401841 and w624053065) on their mapped alignments.
export const yaw = Math.atan2(8.2, -63.7)
const at = frameAt([-1609.5, -657.5], yaw)
export const nameboard = at(-21.342, 1.168),
  angle = yaw - 0.079
export const marker = at(-20.469, 4.965),
  lamp = at(-19.857, 5.924),
  bollard = at(-15.62, -9.54)
export const rail = [at(-8.29, -12.095), at(-3.155, 2.773), at(-1.69, 4.44)]
export const yard: Yard = {
  paving: [
    {
      ring: [at(-1.518, -0.18), at(40.21, -0.18), at(40.21, 3.482), at(-1.71, 3.481)],
      finish: 'asphalt:#827e74',
    },
  ],
  edges: [
    {
      kind: 'privet',
      line: [at(-8.193, -17.51), at(-4.183, -8.844)],
      height: 0.63,
      depth: 0.941,
      tint: '#4b593a',
    },
  ],
  shrubs: [
    [...at(-3.922, -7.44), 1.06, '#475b45'],
    [...at(-3.719, -6.014), 1.592, '#36513a'],
    [...at(-3.202, -4.582), 1.47, '#4c623e'],
    [...at(-2.675, -3.152), 1.731, '#384f3a'],
    [...at(-2.029, -1.717), 1.208, '#526549'],
  ],
}
const { walls } = guards(yard)
export default {
  bounds: [-1650, -667, -1586, -638],
  walls: [...walls, ['timber', rail, 0.108, 0.786]],
  solids: [
    ...bushes(yard),
    ['board', plot(nameboard, angle, 2.867, 0.677), 1.975],
    ['marker', post(marker, 0.181), 2.822],
    ['lamp', post(lamp, 0.221), 5.685],
    ['bollard', post(bollard, 0.158), 1.084],
  ],
  // Projected plan in Cambridge Architecture 52. Space the tree row
  // along the verge between service panels and the shared route.
  trees: [
    [...at(-10.283, -2.341), 7.82, 4.488, 'Betula'],
    [...at(-20.281, -5.433), 8.366, 4.16],
    ...[0.86, 6.19, 12.6, 19.08, 25.56, 32.04, 38.52].map((u, i): [number, number, number, number] => [
      ...at(u, 4.656),
      8.231 + (i % 3) * 0.62,
      4.396 + (i % 2) * 0.342,
    ]),
  ],
} satisfies PlacePlan

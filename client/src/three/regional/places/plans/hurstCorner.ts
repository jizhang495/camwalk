import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'
import { bushes, guards, thicketEnds, type Yard } from '../../yardPlan'

// No. 74 on the bend to Highfield Avenue. Keep the diagonal public
// pavement and the return to the private front door clear.
// https://www.rightmove.co.uk/house-prices/details/a1736b85-ac74-4d6b-9eb9-00e648f59386
export const yaw = Math.atan2(-4.3, 3.5)
export const at = frameAt([591.5, -1997.2], yaw)
export const yard: Yard = {
  // The 2025 aerial from No. 45 shows the arch facing Highfield Avenue.
  paving: [
    {
      ring: [at(-3.36, -5.228), at(-3.36, -4.154), at(-10.068, -4.156), at(-10.074, -5.219)],
      finish: 'pavement:#a1947e',
    },
  ],
  edges: [
    {
      kind: 'leaves',
      line: [at(-7.17, -8.937), at(-7.211, -6.286)],
      height: 1.157,
      depth: 1.131,
      tint: '#737834',
    },
    {
      kind: 'leaves',
      line: [at(-7.227, -3.058), at(-6.814, 1.857), at(-4.256, 5.537), at(-2.586, 6.091)],
      height: 0.882,
      depth: 1.131,
      tint: '#847f42',
    },
    {
      kind: 'leaves',
      line: [at(0.593, 6.238), at(4.69, 6.342), at(6.484, 6.212)],
      height: 0.953,
      depth: 1.147,
      tint: '#536537',
    },
  ],
  shrubs: [
    [...at(-5.776, -2.863), 1.621, '#625f32'],
    [...at(-6.188, -2.158), 2.668, '#756a38'],
    [...at(-6.064, -1.264), 1.747, '#6f7c3d'],
    [...at(-5.699, 0.391), 2.727, '#595e32'],
    [...at(-4.38, 1.789), 2.247, '#678424'],
    [...at(-3.464, 1.195), 1.917, '#658135'],
    [...at(-3.923, 3.597), 1.602, '#708039'],
    [...at(-2.853, 4.126), 1.836, '#795f39'],
    [...at(0.494, 2.924), 0.931, '#849337'],
    [...at(1.162, 4.463), 2.263, '#768133'],
    [...at(3.58, 3.825), 3.267, '#4d622d'],
    [...at(5.632, 2.161), 1.735, '#506938'],
  ],
}
const { walls } = guards(yard)
export default {
  bounds: [582, -2011, 599, -1987],
  walls,
  solids: [...bushes(yard), ...thicketEnds(yard)],
  trees: [
    // HURSTP/46 and /48 on the 2026 council schedule. Height estimated.
    [588.0846, -1987.2604, 4.532, 3.472, 'Crataegus'],
    [584.1573, -1992.036, 4.63, 3.316, 'Crataegus'],
    [...at(1.387, 3.935), 5.741, 4.891, 'Taxus'],
    [...at(5.298, 4.725), 4.205, 3.768],
  ],
} satisfies PlacePlan

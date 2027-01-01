import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'
import { bushes, guards, thicketEnds, type Yard } from '../../yardPlan'

// Wrapping round the two older pairs beside the scheduled birches.
// https://www.rightmove.co.uk/house-prices/details/183e86e6-8047-422b-9801-778b9c42651c
export const yaw = Math.atan2(9.2, 11)
export const at = frameAt([653.1, -2082.9], yaw)
export const west = frameAt([641.2, -2073.2], Math.atan2(8.5, 10.4))
export const yard: Yard = {
  paving: [
    {
      ring: [
        at(-0.225, 0.042),
        at(3.887, 0.047),
        at(4.318, 1.343),
        at(6.032, 1.916),
        at(5.442, 6.568),
        at(-0.218, 6.576),
      ],
      finish: 'castConcrete:#ad9c87',
    },
    {
      ring: [at(9.855, 1.751), at(10.863, 0.071), at(14.972, 0.052), at(15.033, 6.601), at(10.19, 6.592)],
      finish: 'aggregate:#b99e7c',
    },
    {
      ring: [west(-0.427, 0.069), west(3.135, 0.044), west(3.713, 6.753), west(-0.524, 6.801)],
      finish: 'aggregate:#b29670',
    },
    {
      ring: [west(10.319, 0.043), west(13.867, 0.057), west(13.902, 6.671), west(10.319, 6.71)],
      finish: 'herringbone:#9e7254',
    },
  ],
  edges: [
    {
      kind: 'privet',
      line: [at(-0.592, 0.301), at(-0.628, 5.994)],
      height: 1.471,
      depth: 0.671,
      tint: '#3e5428',
    },
    { kind: 'hedge', line: [at(7.343, 0.972), at(7.394, 5.888)], height: 1.113, depth: 0.807, tint: '#657237' },
    { kind: 'wall', line: [west(4.059, 6.429), west(9.523, 6.384)], height: 0.537, tint: 'brick:#a15c3c' },
    { kind: 'board', line: [west(6.719, 0.743), west(6.746, 6.275)], height: 0.83, tint: '#896444' },
  ],
  shrubs: [
    [...at(-0.45, 4.023), 1.295, '#416335'],
    [...at(-0.452, 5.608), 1.612, '#496432'],
    [...at(5.278, 1.015), 0.845, '#617733'],
    [...at(6.339, 4.01), 1.406, '#536c32'],
    [...at(6.466, 5.218), 1.711, '#647f3d'],
    [...at(8.118, 5.578), 1.635, '#445724'],
    [...at(9.017, 4.506), 1.413, '#536b35'],
    [...west(5.322, 1.363), 1.484, '#75853f'],
    [...west(5.927, 3.373), 2.015, '#486333'],
    [...west(8.794, 5.432), 1.438, '#546032'],
    [...west(7.437, 5.796), 1.034, '#789442'],
  ],
}
const { walls, solids } = guards(yard)
export default {
  bounds: [638, -2095, 671, -2065],
  walls,
  solids: [...solids, ...bushes(yard), ...thicketEnds(yard)],
  // Cambridge City Council tree work schedule 2571. Nos 424628 and 424624.
  trees: [
    [...at(6.96, 8.73), 4.25, 3.527, 'Betula'],
    [...west(8.16, 8.84), 6.601, 4.829, 'Betula'],
  ],
} satisfies PlacePlan

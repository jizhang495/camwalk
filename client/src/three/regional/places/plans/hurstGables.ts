import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'
import { bushes, guards, thicketEnds, type Yard } from '../../yardPlan'

// 38 and 40 Hurst Park Avenue. The narrow shared divider runs
// between the brick arches. Gravel fans out from the left wheel track,
// leaving the triangular planting bed and both entrance paths clear.
// https://alto2-live.s3.amazonaws.com/LIBBrc2QFTr1GA5MGOIsOxYcJeg/xfnrP-ePUKEGHkydjjNIuLF7Xu4/Brochure/%5B0%5D/BHO_2om3fUSsApWCRHfqZA.pdf#page=1
export const yaw = Math.atan2(-10.1, 8.5)
export const at = frameAt([735.13, -1828.83], yaw)
const gravel = 'aggregate:#cdb892'
export const yard: Yard = {
  edges: [
    {
      kind: 'leaves',
      line: [at(6.605, 3.256), at(6.608, 4.647)],
      depth: 0.582,
      height: 1.316,
      sprays: 8.226,
      tint: '#465b30',
    },
    { kind: 'board', line: [at(-2.902, -2.073), at(-0.018, -2.073)], height: 1.939, tint: '#e8ded5' },
    { kind: 'board', line: [at(-2.962, -5.672), at(-2.962, 7.438)], height: 0.812, tint: '#765240' },
    { kind: 'board', line: [at(6.606, 0.031), at(6.606, 3.027)], height: 1.129, tint: '#604335' },
  ],
  paving: [
    { ring: [at(-0.02, 0.022), at(4.949, 0.022), at(4.949, 3.327), at(-0.02, 3.327)], finish: gravel },
    { ring: [at(-0.02, 3.327), at(4.949, 3.327), at(2.069, 6.556), at(-0.02, 6.556)], finish: gravel },
    { ring: [at(-0.02, 6.556), at(2.069, 6.556), at(1.564, 11.331), at(-0.02, 11.322)], finish: gravel },
    { ring: [at(5.968, 0.018), at(6.557, 0.018), at(6.557, 3.025), at(5.968, 3.025)], finish: gravel },
  ],
  shrubs: [
    [...at(2.991, 6.467), 0.784, '#485f2f'],
    [...at(3.467, 6.117), 0.979, '#485c3a'],
    [...at(4.216, 6.064), 0.817, '#4d6839'],
    [...at(4.087, 5.622), 0.958, '#61793f'],
    [...at(3.586, 6.711), 0.796, '#546c2d'],
    [...at(6.604, 2.763), 0.778, '#516733'],
    [...at(6.561, 1.628), 0.686, '#60773b'],
    [...at(4.591, 0.509), 0.531, '#5e7438'],
    [...at(6.302, 0.532), 0.463, '#647c35'],
    [...at(9.293, 3.766), 1.194, '#505e32'],
    [...at(9.573, 4.195), 1.594, '#536031'],
    [...at(10.495, 4.682), 1.738, '#4a6636'],
    [...at(10.379, 5.62), 1.342, '#5f752a'],
    [...at(9.428, 5.934), 1.051, '#63703b'],
    [...at(9.146, 6.539), 0.968, '#5a6932'],
  ],
}
const { walls } = guards(yard)
export default {
  bounds: [726, -1836, 746, -1815],
  walls,
  solids: [...bushes(yard), ...thicketEnds(yard)],
} satisfies PlacePlan

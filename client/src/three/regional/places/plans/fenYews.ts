import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'
import { bushes, guards, type Yard } from '../../yardPlan'

export const pair: Vec2 = [3754.4, -1827.55]
export const pairYaw = Math.atan2(6.16, -16.26)
const a = frameAt(pair, pairYaw)

// The clipped hedge stops either side of a broad entrance. A second,
// much taller crown hides part of the western gable on the approach
// from the crossroads. https://www.geograph.org.uk/photo/7348572
const coping = 'stone:#b5a18b'
const tint = 'mixedStock:#c1ac89:#a48764:0.207'
export const yard: Yard = {
  paving: [
    {
      ring: [a(8.269, 5.101), a(7.937, 7.557), a(12.295, 7.482), a(11.921, 5.179)],
      finish: 'asphalt:#928a7a',
      y: -0.012,
    },
    {
      ring: [
        a(8.269, 5.101),
        a(11.921, 5.179),
        a(14.266, 1.716),
        a(14.289, -0.011),
        a(7.017, -0.012),
        a(7.027, 1.161),
      ],
      finish: 'aggregate:#afa18a',
      y: -0.012,
    },
  ],
  edges: [
    { kind: 'wall', line: [a(0.067, 5.691), a(8.113, 5.529)], height: 0.657, depth: 0.229, tint, coping },
    { kind: 'privet', line: [a(0.281, 5.184), a(7.907, 5.042)], height: 1.943, depth: 0.862, tint: '#516531' },
    { kind: 'wall', line: [a(12.124, 5.523), a(17.564, 5.464)], height: 0.772, depth: 0.241, tint, coping },
    {
      kind: 'privet',
      line: [a(12.435, 5.078), a(17.096, 5.057)],
      height: 1.967,
      depth: 0.897,
      tint: '#546933',
    },
    { kind: 'privet', line: [a(0.098, 0.751), a(0.137, 4.736)], height: 2.376, depth: 0.826, tint: '#41542a' },
  ],
  shrubs: [
    [...a(2.019, 2.582), 1.993, '#476138'],
    [...a(3.063, 2.675), 1.685, '#657134'],
    [...a(5.954, 1.198), 1.297, '#697343'],
    [...a(15.684, 3.452), 1.871, '#536438'],
  ],
}
const screen = guards(yard)
export default {
  bounds: [3737, -1840, 3758, -1827],
  homes: ['w677150655', 'w677150654'],
  solids: [...screen.solids, ...bushes(yard)],
  walls: screen.walls,
  trees: [
    [...a(17.984, 3.317), 6.661, 5.869, 'Taxus'],
    [...a(-0.431, 3.311), 5.798, 3.955, 'Taxus'],
  ],
} satisfies PlacePlan

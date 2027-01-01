import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'
import { guards, type Yard } from '../../yardPlan'

export const first: Vec2 = [3835.97, -1857.36]
export const yaw = Math.atan2(7.35, 2.94)
const a = frameAt(first, yaw)
const coping = 'stone:#a5987c',
  tint = 'mixedStock:#b79674:#d0b28a:0.296'

// The front garden narrows beside the shared footway. The first
// cottage has a way through at the rendered neighbour's end, while a
// low gate closes the entrance in the clipped hedge by the second.
// https://www.onthemarket.com/details/15520241/
export const yard: Yard = {
  paving: [
    {
      ring: [
        a(-1.667, 0.74),
        a(0.921, 0.887),
        a(0.831, 0.052),
        a(-0.056, 0.049),
        a(-0.077, -9.615),
        a(-1.655, -9.688),
      ],
      finish: 'aggregate:#b49976',
      y: -0.013,
    },
    {
      ring: [a(4.517, 0.015), a(4.576, 0.527), a(5.947, 0.733), a(5.966, 0.381), a(5.348, 0.014)],
      finish: 'flags:#bca985',
      y: -0.012,
    },
  ],
  edges: [
    {
      kind: 'wall',
      line: [a(-1.947, -0.198), a(-1.961, 0.524), a(-1.776, 0.531)],
      depth: 0.215,
      height: 0.77,
      tint,
      coping,
    },
    { kind: 'wall', line: [a(-1.937, -0.198), a(-1.864, -8.416)], depth: 0.209, height: 0.765, tint, coping },
    { kind: 'wall', line: [a(0.998, 0.772), a(3.361, 0.859)], depth: 0.221, height: 0.837, tint, coping },
    { kind: 'privet', line: [a(3.499, 0.727), a(5.204, 0.581)], depth: 0.412, height: 0.927, tint: '#4a6530' },
    { kind: 'palings', line: [a(5.329, 0.634), a(5.979, 0.592)], depth: 0.087, height: 0.817, tint: '#857462' },
    { kind: 'privet', line: [a(6.14, 0.539), a(8.334, 0.311)], depth: 0.399, height: 0.973, tint: '#596b2f' },
    {
      kind: 'leaves',
      line: [a(8.896, -0.716), a(9.697, -0.839), a(10.111, -4.233)],
      depth: 1.452,
      height: 2.954,
      tint: '#48602d',
      sprays: 4.133,
    },
  ],
  shrubs: [
    [...a(0.394, 0.355), 0.761, '#789245'],
    [...a(0.837, 0.426), 0.564, '#596b35'],
    [...a(2.132, 0.38), 0.684, '#5b733b'],
  ],
}
const boundary = guards(yard)
export default {
  bounds: [3826, -1871, 3841, -1854],
  homes: ['w610892174', 'w610892175'],
  walls: boundary.walls,
} satisfies PlacePlan

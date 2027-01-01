import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'
import { guards, type Yard } from '../../yardPlan'

// Aster narrows at the east end. Keep both the fronts and the lane
// free of hedges from no. 11 on, and retain the turn at the green.
const five = frameAt([216.7, -3240.8], Math.atan2(4.2, 5.7))
const link = frameAt([222.4, -3245], Math.atan2(3.6, 4.5))
const seven = frameAt([228, -3247.2], Math.atan2(2.2, 2.7))
const nine = frameAt([237, -3225.1], Math.atan2(-4.6, 4.3))
const eleven = frameAt([257, -3205.7], Math.atan2(5.2, 6.3))
const last = frameAt([269.7, -3216], Math.atan2(8.1, 9.5))

export const garden: Yard = {
  paving: [
    {
      ring: [five(-0.276, 0.075), link(5.857, 0.014), link(5.809, 3.87), five(-0.269, 3.792)],
      finish: 'herringbone:#ac9777',
      y: -0.017,
    },
    {
      ring: [seven(0.024, 0.081), seven(7.737, -0.419), seven(7.63, 3.261), seven(-0.073, 2.437)],
      finish: 'herringbone:#b19c7b',
      y: -0.017,
    },
    {
      ring: [
        [216.7, -3240.8],
        [209.1, -3241.9],
        [208.1, -3235],
        [213, -3234],
      ],
      finish: 'herringbone:#b19d82',
      y: -0.017,
    },
    {
      ring: [
        [211.3, -3266],
        [219.491, -3257.061],
        [225.644, -3261.52],
        [218.102, -3271.052],
      ],
      finish: 'asphalt:#736e63',
      y: -0.018,
    },
    {
      ring: [
        [230.5, -3255.7],
        [235.9, -3260.2],
        [239.4, -3255.9],
        [234.1, -3251.5],
      ],
      finish: 'asphalt:#716960',
      y: -0.018,
    },
    {
      ring: [nine(-0.264, 0.075), nine(6.344, 0.026), nine(6.371, 2.006), nine(-0.169, 1.812)],
      finish: 'flags:#b9a183',
      y: -0.017,
    },
    {
      ring: [
        [241.2, -3220.4],
        [253.8, -3231.1],
        [257.361, -3226.5],
        [244.156, -3215.6],
      ],
      finish: 'herringbone:#b09477',
      y: -0.017,
    },
    {
      ring: [eleven(-0.264, 0.034), last(12.43, 0.007), last(12.638, 1.526), eleven(-0.081, 1.243)],
      finish: 'herringbone:#b29077',
      y: -0.016,
    },
    {
      ring: [last(12.373, 0.045), last(15.324, 0.044), last(15.211, -8.239), last(12.386, -7.348)],
      finish: 'herringbone:#ad8f75',
      y: -0.017,
    },
  ],
  edges: [
    {
      kind: 'leaves',
      line: [five(2.676, 1.114), five(6.333, 1.135)],
      height: 0.744,
      depth: 0.731,
      tint: '#617032',
    },
    {
      kind: 'leaves',
      line: [link(2.435, 1.041), link(5.284, 1.068)],
      height: 0.681,
      depth: 0.652,
      tint: '#678143',
    },
    {
      kind: 'leaves',
      line: [seven(0.263, 0.446), seven(1.917, 0.476)],
      height: 0.722,
      depth: 0.671,
      tint: '#824f3a',
    },
    {
      kind: 'leaves',
      line: [seven(4.776, 0.545), seven(7.135, 0.443)],
      height: 0.604,
      depth: 0.531,
      tint: '#667b38',
    },
  ],
  shrubs: [
    [...five(0.31, 0.889), 0.677, '#586e39'],
    [...five(5.763, 0.684), 0.686, '#9b5c3e'],
    [...seven(1.122, 0.411), 0.548, '#567635'],
  ],
}
const { walls, solids } = guards(garden)
export default {
  homes: [
    'w262596815',
    'w262596817',
    'w262596818',
    'w262596801',
    'w262596735',
    'w262596733',
    'w262596731',
    'w262596799',
    'w262596803',
    'w262596805',
    'w262596814',
    'w262596820',
  ],
  bounds: [207, -3272, 282, -3204],
  walls,
  solids,
} satisfies PlacePlan

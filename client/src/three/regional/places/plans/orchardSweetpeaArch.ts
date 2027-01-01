import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'
import { guards, parked, type Yard } from '../../yardPlan'

// The street turns under the outer rooms of no. 12. The floor above
// follows the skew of both the rear wall and w1240989696 below it.
export const clearance = 2.407
const outer: Vec2 = [135.3184, -3172.2523],
  inner: Vec2 = [130.6125, -3175.92]
const next: Vec2 = [138.0318, -3175.1858],
  pier: Vec2 = [133.2709, -3179.0053]
export const west: Vec2[] = [
  [123.1, -3166.9],
  [131.2, -3167.8],
  outer,
  inner,
  [127.5, -3172.6],
  [123.1, -3171.8],
]
export const east: Vec2[] = [next, [138.6, -3175.8], [133.9, -3179.8], pier]
export const soffit: Vec2[] = [outer, next, pier, [132, -3177.4], inner]
export const orchardSweetpeaArchPassages = {
  w262596857: {
    // The mapped ring has seven corners before the passage splits it.
    corners: 7,
    ring: west.flat(),
    parts: [east.flat()],
    above: [[clearance, 7.791, soffit.flat()]] as [number, number, number[]][],
  },
}
const arch = frameAt([131.2, -3167.8], Math.atan2(8, 7.4))
const ten = frameAt([138.6, -3175.8], Math.atan2(5.8, 5))
const eight = frameAt([143.6, -3181.6], Math.atan2(5.8, 4.9))
const six = frameAt([148.5, -3187.4], Math.atan2(7.7, 6))

export const garden: Yard = {
  paving: [
    { ring: soffit, finish: 'asphalt:#574f4a', y: -0.016 },
    {
      ring: [
        [106.9, -3165.3],
        [131.5, -3167.9],
        [131.8, -3163.2],
        [107.4, -3164],
      ],
      finish: 'asphalt:#756b64',
      y: -0.018,
    },
    { ring: [outer, next, arch(10.133, 6.162), arch(5.848, 6.194)], finish: 'asphalt:#675c53', y: -0.016 },
    { ring: [inner, pier, [126.7, -3185.8], [123.3, -3182.8]], finish: 'asphalt:#6b625c', y: -0.016 },
    {
      ring: [
        [115, -3182.2],
        [120.2, -3177.4],
        [131.8, -3194.2],
        [126.2, -3195.8],
      ],
      finish: 'asphalt:#73675e',
      y: -0.017,
    },
    {
      ring: [arch(-0.049, 0.045), arch(5.935, 0.012), arch(6, 5.314), arch(0.127, 4.693)],
      finish: 'flags:#b9a78b',
      y: -0.017,
    },
    {
      ring: [ten(0.008, 0.046), six(9.657, 0.027), six(10.004, 5.342), ten(0.014, 5.164)],
      finish: 'asphalt:#807572',
      y: -0.018,
    },
    {
      ring: [ten(0.001, 0.037), six(9.658, 0.016), six(9.973, 2.055), ten(0.014, 2.081)],
      finish: 'flags:#bca584',
      y: -0.014,
    },
  ],
  edges: [
    {
      kind: 'leaves',
      line: [arch(2.152, 1.516), arch(5.227, 1.631)],
      height: 0.701,
      depth: 0.684,
      tint: '#75813f',
    },
    {
      kind: 'leaves',
      line: [ten(0.375, 1.289), ten(2.747, 1.311)],
      height: 0.734,
      depth: 0.581,
      tint: '#627641',
    },
    {
      kind: 'leaves',
      line: [ten(4.329, 1.408), ten(6.835, 1.402)],
      height: 0.691,
      depth: 0.625,
      tint: '#764432',
    },
    {
      kind: 'leaves',
      line: [eight(1.661, 1.361), eight(5.345, 1.387)],
      height: 0.725,
      depth: 0.665,
      tint: '#63843c',
    },
    {
      kind: 'leaves',
      line: [six(2.594, 1.298), six(8.411, 1.372)],
      height: 0.796,
      depth: 0.618,
      tint: '#626f3d',
    },
  ],
  shrubs: [
    [...ten(2.761, 0.625), 0.668, '#788e36'],
    [...ten(5.382, 0.682), 0.501, '#954f3c'],
    [...six(3.623, 0.718), 0.531, '#788e36'],
  ],
  cars: [
    parked(ten(2.087, 3.747), ten(5.508, 3.787), 3, 0.946),
    parked(six(4.713, 4.035), six(8.058, 4.013), 5, 0.984),
  ],
}
const { walls, solids } = guards(garden)
export default {
  homes: ['w262596857', 'w262596854', 'w262596855', 'w262596856', 'w262596858', 'w262427080', 'w262427081'],
  bounds: [106, -3197, 160, -3162],
  walls,
  solids,
} satisfies PlacePlan

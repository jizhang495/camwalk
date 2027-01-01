import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'
import { bushes, guards, plot, type Yard } from '../../yardPlan'

export const sign: Vec2 = [3817.65, -1830.28]
export const signYaw = (-76 * Math.PI) / 180
export const first: Vec2 = [3826.97, -1836.67]
export const firstYaw = Math.atan2(5.05, 2.07)
export const three: Vec2 = [3821.52, -1848.32]
export const threeYaw = Math.atan2(9.95, 4.04)
const a = frameAt(first, firstYaw)
export const cabinet = a(-1.576, -1.635)
const coping = 'stone:#a39a80'
const tint = 'mixedStock:#c9ac83:#a38f6b:0.284'

// The footway through the grass turns north just beyond the white
// gable. Keep the low walls and the cabinet behind the edge of the walk.
// https://www.geograph.org.uk/photo/7348570
export const yard: Yard = {
  paving: [
    {
      ring: [
        a(7.766, 0.569),
        a(11.334, 0.746),
        a(11.474, -1.337),
        a(15.624, -5.876),
        a(19.159, -6.317),
        a(19.139, -9.449),
        a(15.333, -9.493),
        a(13.117, -7.449),
        a(7.86, -4.257),
      ],
      finish: 'aggregate:#b19f82',
      y: -0.013,
    },
    {
      ring: [a(11.481, -9.418), a(12.708, -9.442), a(12.531, -7.079), a(11.268, -6.318)],
      finish: 'flags:#afa087',
      y: -0.012,
    },
    {
      ring: [a(5.432, -3.509), a(5.441, -2.389), a(7.84, -2.383), a(7.828, -3.48)],
      finish: 'flags:#b2a184',
      y: -0.012,
    },
  ],
  edges: [
    {
      kind: 'wall',
      line: [a(-1.146, -6.951), a(-1.135, -0.275), a(-0.111, -0.249)],
      height: 0.738,
      depth: 0.225,
      tint,
      coping,
    },
    { kind: 'wall', line: [a(5.655, 0.127), a(7.521, 0.149)], height: 0.896, depth: 0.246, tint, coping },
    {
      kind: 'wall',
      line: [a(11.605, 0.188), a(16.877, 0.257), a(20.555, 0.296)],
      height: 0.962,
      depth: 0.248,
      tint,
      coping,
    },
    {
      kind: 'leaves',
      line: [a(-1.353, -3.218), a(-1.334, -6.798)],
      height: 2.018,
      depth: 1.02,
      tint: '#455c32',
      sprays: 4.123,
    },
    {
      kind: 'privet',
      line: [a(16.697, -0.455), a(20.186, -0.446)],
      height: 1.191,
      depth: 0.825,
      tint: '#4f643e',
    },
  ],
  shrubs: [
    [...a(6.714, -1.124), 1.352, '#637a38'],
    [...a(14.443, -1.76), 1.526, '#788648'],
    [...a(19.296, -2.552), 1.284, '#556b38'],
  ],
}
const boundary = guards(yard)
export default {
  bounds: [3817, -1859, 3836, -1829],
  homes: ['w211733114', 'w211733125'],
  walls: boundary.walls,
  solids: [
    ...boundary.solids,
    ...bushes(yard),
    ['marker', plot(sign, signYaw, 0.967, 0.579), 3.165],
    ['cabinet', plot(cabinet, firstYaw, 0.444, 1.12), 0.982],
  ],
  trees: [[...a(12.978, -1.667), 4.317, 4.837, 'Magnolia']],
} satisfies PlacePlan

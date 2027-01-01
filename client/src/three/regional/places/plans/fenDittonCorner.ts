import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'
import { bushes, guards, type Yard } from '../../yardPlan'

export const one: Vec2 = [3799.85, -1812.27]
export const three: Vec2 = [3790.2, -1813.26]
export const oneYaw = Math.atan2(2.44, -5.5)
export const threeYaw = Math.atan2(4.23, -11.04)
const a = frameAt(one, oneYaw)
const b = frameAt(three, threeYaw)
const stock = 'stock:#b79672'
const coping = 'stone:#978975'

// Follow the curved hedge up to the corner of the plot. On the other
// side the brick boundary flanks the drive to Ancient Shepherds.
export const yard: Yard = {
  paving: [
    {
      ring: [a(2.759, 0.017), a(6.652, 0.013), a(6.881, 4.156), a(2.957, 4.278)],
      finish: 'aggregate:#9d9180',
      y: -0.013,
    },
    {
      ring: [b(2.067, 0.029), b(5.677, 0.028), b(5.58, 7.719), b(1.997, 7.6)],
      finish: 'aggregate:#a09483',
      y: -0.013,
    },
    {
      ring: [b(8.364, 0.027), b(11.781, 0.027), b(11.926, 7.924), b(8.507, 7.819)],
      finish: 'aggregate:#999083',
      y: -0.013,
    },
  ],
  edges: [
    {
      kind: 'leaves',
      line: [a(-11.246, -8.491), a(-11.414, -1.763), a(-9.163, 1.846), a(-5.342, 3.182), a(2.102, 3.261)],
      height: 1.765,
      depth: 1.122,
      tint: '#455b31',
      sprays: 4.18,
    },
    { kind: 'hedge', line: [a(7.454, 2.875), a(10.517, 2.739)], height: 1.583, depth: 1.12, tint: '#4a5e2b' },
    { kind: 'privet', line: [b(6.279, 6.172), b(7.657, 6.203)], height: 1.322, depth: 1.047, tint: '#425525' },
    {
      kind: 'wall',
      line: [b(12.947, -6.924), b(12.979, -0.581)],
      height: 1.835,
      depth: 0.266,
      tint: stock,
      coping,
    },
    {
      kind: 'wall',
      line: [b(12.979, -0.581), b(12.977, 0.753)],
      height: 1.483,
      depth: 0.266,
      tint: stock,
      coping,
    },
    {
      kind: 'wall',
      line: [b(12.977, 0.753), b(13.015, 5.35)],
      height: 0.993,
      depth: 0.266,
      tint: stock,
      coping,
    },
  ],
  shrubs: [
    [...a(-8.291, -1.835), 1.236, '#556431'],
    [...a(-6.671, 0.069), 1.076, '#596c32'],
    [...b(0.287, 2.776), 1.667, '#506136'],
    [...b(12.122, 3.154), 0.766, '#657437'],
  ],
}
const boundary = guards(yard)
export default {
  bounds: [3775, -1828, 3813, -1794],
  homes: ['w211713421', 'w211713402'],
  walls: boundary.walls,
  solids: [...boundary.solids, ...bushes(yard)],
  trees: [[...a(-3.142, 0.611), 4.999, 4.611]],
} satisfies PlacePlan

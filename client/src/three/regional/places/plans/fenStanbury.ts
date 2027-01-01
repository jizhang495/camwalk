import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'
import { bushes, guards, type Yard } from '../../yardPlan'

export const angle = Math.atan2(-2.57, 9.94)
export const end: Vec2 = [3616.26, -2074.45]
const t = frameAt(end, angle)
export const terrace: Vec2 = [3634.07, -2060.55]
export const rowYaw = Math.atan2(2.61, -11.76)
export const corner: Vec2 = [3629.12, -2075.91]
export const cornerYaw = Math.atan2(-1.55, 6.42)
export const pair: Vec2 = [3629.14, -2100.95]
export const pairYaw = Math.atan2(-10.29, -2.78)

// w211724214 stops before the wider turning head. The view down the
// side road shows one drive on the left and bins tucked against the hedge.
// https://fenditton-pc.gov.uk/wp-content/uploads/simple-file-list/Other-Documents/Exception-Site/Exception_Site_visit_Finding-140321_RevA.pdf#page=4
export const kerb: Vec2[] = [t(10.154, 3.061), t(15.233, 3.058), t(19.634, 2.757), t(21.383, 2.623)]
const black = '#373c3b',
  blue = '#364a6b',
  green = '#365238'
const binYaw = angle - Math.PI / 2
export const yard: Yard = {
  paving: [
    {
      ring: [
        t(10.218, -2.688),
        t(10.218, 3.085),
        t(15.234, 3.093),
        t(19.863, 2.829),
        t(22.612, 2.686),
        t(22.556, -3.456),
        t(16.922, -2.704),
      ],
      finish: 'asphalt:#968d79',
      y: -0.013,
    },
    {
      ring: [
        t(10.218, -2.688),
        t(16.922, -2.704),
        t(18.619, -4.692),
        t(12.046, -4.623),
        t(11.869, -7.402),
        t(8.361, -7.392),
        t(8.357, -4.218),
        t(10.218, -4.218),
      ],
      finish: 'aggregate:#a88b6f',
      y: -0.013,
    },
    {
      ring: [
        t(10.218, 3.085),
        t(15.234, 3.093),
        t(15.357, 4.066),
        t(10.419, 4.257),
        t(8.631, 4.29),
        t(8.612, 3.772),
        t(10.218, 3.768),
      ],
      finish: 'asphalt:#958874',
      y: -0.013,
    },
    {
      ring: [t(9.819, 4.226), t(10.799, 4.221), t(12.049, 9.218), t(11.101, 9.246)],
      finish: 'flags:#bdac97',
      y: -0.012,
    },
    {
      ring: [t(14.926, 4.133), t(15.927, 4.108), t(16.011, 9.052), t(15.029, 9.044)],
      finish: 'flags:#b1a188',
      y: -0.012,
    },
    {
      ring: [
        t(15.353, 3.087),
        t(19.593, 2.824),
        t(20.114, 8.906),
        t(19.108, 8.944),
        t(18.669, 4.124),
        t(15.373, 4.088),
      ],
      finish: 'flags:#b7ac91',
      y: -0.012,
    },
    {
      ring: [t(5.857, -28.477), t(5.817, -27.313), t(3.326, -27.338), t(3.314, -28.487)],
      finish: 'flags:#b4a38b',
      y: -0.014,
    },
    {
      ring: [t(5.814, -22.259), t(5.788, -20.936), t(3.589, -20.916), t(3.607, -22.301)],
      finish: 'aggregate:#9e8d71',
      y: -0.013,
    },
    {
      ring: [t(9.247, -18.121), t(9.163, -14.975), t(3.517, -15.001), t(3.361, -18.222)],
      finish: 'asphalt:#938772',
      y: -0.013,
    },
    {
      ring: [t(8.274, -10.497), t(8.292, -9.127), t(3.741, -9.145), t(3.736, -10.508)],
      finish: 'aggregate:#b79e7c',
      y: -0.013,
    },
  ],
  edges: [
    {
      kind: 'privet',
      line: [t(14.173, -3.382), t(17.327, -3.391)],
      height: 1.923,
      depth: 1.159,
      tint: '#5a702d',
    },
    {
      kind: 'leaves',
      line: [t(22.644, -6.324), t(22.872, 2.235), t(23.038, 7.366)],
      height: 1.532,
      depth: 1.411,
      tint: '#40582a',
      sprays: 3.812,
    },
    { kind: 'privet', line: [t(9.035, 4.834), t(8.106, 4.845)], height: 1.305, depth: 0.696, tint: '#415f38' },
    {
      kind: 'privet',
      line: [t(12.226, 4.668), t(14.278, 4.789), t(14.309, 6.029)],
      height: 1.437,
      depth: 0.777,
      tint: '#4f6738',
    },
    {
      kind: 'privet',
      line: [t(16.628, 4.451), t(17.152, 4.442), t(17.517, 4.327)],
      height: 0.536,
      depth: 0.522,
      tint: '#445c26',
    },
  ],
  bins: [
    [...t(21.454, -2.891), binYaw + 0.018, black],
    [...t(21.557, -2.204), binYaw - 0.093, green],
    [...t(21.521, -1.537), binYaw + 0.039, blue],
    [...t(21.443, -0.852), binYaw - 0.042, green],
    [...t(21.622, 0.316), binYaw + 0.062, green],
    [...t(21.417, 1.05), binYaw + 0.049, blue],
    [...t(21.359, 1.726), binYaw - 0.086, black],
  ],
  shrubs: [
    [...t(6.437, -12.032), 1.582, '#5d6932'],
    [...t(5.174, -7.411), 1.339, '#696f39'],
    [...t(18.671, 8.197), 0.484, '#8c994e'],
    [...t(18.273, 8.214), 0.421, '#9aab69'],
    [...t(19.976, -5.17), 1.611, '#54713d'],
    [...t(14.125, 7.807), 0.981, '#557142'],
  ],
}
const boundary = guards(yard)
export default {
  bounds: [3621, -2102, 3642, -2060],
  homes: ['w607106561', 'w607106560', 'w211724300', 'w211724212', 'w211724255', 'w211724273'],
  walls: boundary.walls,
  solids: [...boundary.solids, ...bushes(yard)],
  trees: [
    [...t(20.791, 4.317), 6.214, 5.091, 'Prunus'],
    [...t(20.09, -3.871), 6.278, 4.231, 'Acer'],
    [...t(24.197, -1.937), 8.236, 5.193],
  ],
} satisfies PlacePlan

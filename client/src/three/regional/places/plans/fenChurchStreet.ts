import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'
import { guards, plot, type Yard } from '../../yardPlan'

// The old rectory and formal garden, facing southeast across Church Street.
// The north wall meets the Village Hall plan at its south end. The other
// wall turns back to the house before the edge of the churchyard.
export const rectory: Vec2 = [3502.44, -1990.45]
export const rectoryYaw = Math.atan2(20.67, 11.92)
const r = frameAt(rectory, rectoryYaw)
export const gate: Vec2 = [3533.24, -1987.485]
export const gateYaw = Math.atan2(2.92, 2)
const g = frameAt(gate, gateYaw)
export const corners = [g(-1.77, 0), g(1.77, 0)]
export const corner: Vec2 = [3502.12, -2077.32]
export const cornerYaw = Math.atan2(13.81, 6.77)
const c = frameAt(corner, cornerYaw)
export const pair: Vec2 = [3531.41, -2089.82]
export const pairYaw = Math.atan2(5.78, 5.21)
const p = frameAt(pair, pairYaw)
export const aquila: Vec2 = [3528.97, -2114.03]
export const aquilaYaw = Math.atan2(7.16, 8.83)
const a = frameAt(aquila, aquilaYaw)
const wall = 'stock:#c2b6a0'
const cap = 'stone:#a99f8b'

export const yard: Yard = {
  edges: [
    {
      kind: 'wall',
      line: [corners[0], [3529.903, -1984.975], [3516.264, -1983.543]],
      height: 1.878,
      depth: 0.349,
      tint: wall,
      coping: cap,
    },
    {
      kind: 'wall',
      line: [corners[1], [3536.877, -1994.382], [3524.464, -2022.624]],
      height: 2.091,
      depth: 0.334,
      tint: wall,
      coping: cap,
    },
    {
      kind: 'leaves',
      line: [
        [3534.861, -1988.713],
        [3537.627, -1994.844],
        [3534.525, -2001.766],
      ],
      height: 1.78,
      depth: 1.113,
      tint: '#6d7247',
      sprays: 2.5,
    },
    {
      kind: 'leaves',
      line: [
        [3532.156, -1984.867],
        [3528.862, -1984.47],
      ],
      height: 0.992,
      depth: 1.237,
      tint: '#6f8841',
    },
    {
      kind: 'hedge',
      line: [
        r(11.161, 5.694),
        r(11.123, 12.159),
        r(12.895, 13.59),
        r(14.63, 12.118),
        r(14.714, 5.656),
        r(12.931, 4.416),
        r(11.161, 5.694),
      ],
      height: 0.428,
      depth: 0.663,
      tint: '#777953',
    },
    {
      kind: 'leaves',
      line: [c(0.377, 1.079), c(5.992, 1.043)],
      height: 2.725,
      depth: 1.289,
      tint: '#5b7737',
      sprays: 3,
    },
    {
      kind: 'hedge',
      line: [c(18.534, 0.039), c(18.819, 3.019), c(20.189, 4.726)],
      height: 1.721,
      depth: 0.758,
      tint: '#4e6736',
    },
    // The parish appraisal records the hedge at the bend and a screened
    // wall farther north. Keep the service loop to No. 5 clear.
    {
      kind: 'leaves',
      line: [
        [3532.98, -2088.579],
        [3540.107, -2087.551],
        [3545.545, -2088.685],
      ],
      height: 1.83,
      depth: 1.213,
      tint: '#627344',
      sprays: 2.4,
    },
    {
      kind: 'leaves',
      line: [
        [3546.647, -2092.189],
        [3549.226, -2099.617],
        [3552.167, -2107.374],
      ],
      height: 1.962,
      depth: 1.387,
      tint: '#516a3c',
      sprays: 2.5,
    },
    {
      kind: 'wall',
      line: [
        [3552.278, -2107.237],
        [3558.014, -2123.532],
        [3554.173, -2143.157],
        [3544.075, -2149.466],
      ],
      height: 1.889,
      depth: 0.25,
      tint: wall,
      coping: cap,
    },
    {
      kind: 'leaves',
      line: [
        [3552.985, -2107.668],
        [3558.611, -2123.626],
        [3554.855, -2143.383],
        [3544.416, -2149.961],
      ],
      height: 2.314,
      depth: 1.173,
      tint: '#516633',
      sprays: 1.9,
    },
  ],
  paving: [
    {
      ring: [
        r(0.129, 0.063),
        r(23.565, 0.063),
        r(22.687, 4.744),
        r(18.069, 7.16),
        r(17.353, 12.892),
        g(1.603, -0.078),
        g(-1.597, -0.078),
        r(8.337, 13.622),
        r(7.847, 5.925),
        r(-0.464, 3.015),
      ],
      finish: 'looseGravel:#bea781',
      y: -0.012,
    },
    {
      ring: [
        g(-1.505, -0.109),
        g(1.512, -0.109),
        [3540.39, -1986.41],
        [3544.941, -1985.754],
        [3546.369, -1982.267],
        [3537.676, -1984.671],
      ],
      finish: 'looseGravel:#b49e80',
      y: -0.018,
    },
    {
      ring: [
        c(6.531, 0.039),
        c(15.45, 0.021),
        c(15.446, -2.861),
        c(19.429, -2.804),
        c(18.052, 4.022),
        c(13.041, 5.589),
        c(8.77, 4.961),
      ],
      finish: 'looseGravel:#cab596',
      y: -0.008,
    },
    {
      ring: [
        p(3.612, 0.034),
        p(4.767, 0.034),
        p(4.739, 2.927),
        [3546.932, -2090.922],
        [3546.549, -2089.707],
        p(3.546, 3.984),
      ],
      finish: 'flags:#b5b3a7',
      y: -0.009,
    },
    {
      ring: [
        p(12.521, -0.02),
        p(13.593, -0.02),
        p(13.603, 1.763),
        [3545.254, -2091.071],
        [3544.019, -2091.189],
        p(12.508, 2.124),
      ],
      finish: 'flags:#b5b3a7',
      y: -0.008,
    },
    {
      ring: [a(-0.054, 0.046), a(11.423, 0.046), a(12.317, 4.931), a(-0.012, 5.179)],
      finish: 'flags:#c5bcad',
      y: -0.008,
    },
  ],
  shrubs: [
    [...r(12.895, 5.946), 0.931, '#777a46'],
    [...r(12.831, 9.011), 1.173, '#888d54'],
    [...r(12.719, 11.571), 0.711, '#5c7346'],
    [...c(4.688, 7.428), 1.561, '#5a7538'],
    [...c(5.127, 6.842), 1.493, '#405b31'],
    [...p(0.616, 0.964), 0.955, '#657945'],
    [...p(8.31, 1.272), 1.261, '#768947'],
    [...p(14.612, 1.587), 1.091, '#525e38'],
  ],
}

const boundary = guards(yard)
export default {
  bounds: [3491, -2156, 3560, -1974],
  homes: ['w211713404', 'w211724305', 'w211724326', 'w800526294', 'w800526295'],
  trees: [
    [3504.8, -1982.76, 18.704, 13.339],
    [3524.86, -1984.16, 17.977, 12.02],
    [3528.91, -1985.4, 18.469, 11.235],
    [3533.61, -1990.227, 14.829, 9.614],
    [3527.52, -2006.1, 19.926, 11.93],
    [3529.79, -2015.03, 14.523, 8.17],
    [3497.52, -2074.03, 5.704, 4.264],
    [3497.3, -2100.05, 9.706, 7.537],
    [3516.12, -2093.49, 8.709, 6.608],
    [3512.4, -2069.58, 7.069, 5.131],
    [...c(4.869, 7.186), 5.323, 4.873],
    [3542.03, -2089.71, 11.331, 7.873],
    [3543.27, -2097.68, 9.734, 6.777],
    [3545.45, -2103.61, 15.234, 9.871],
    [3548.63, -2109.52, 18.836, 11.031],
    [3538.78, -2114.82, 7.556, 5.188],
    [3552.96, -2120.4, 5.26, 4.831],
    [3543.77, -2147.69, 6.054, 4.535],
  ],
  solids: [
    ['gate-left', plot(corners[0], gateYaw, 0.641, 0.645), 3.198],
    ['gate-right', plot(corners[1], gateYaw, 0.641, 0.645), 3.198],
    ['gate', plot(gate, gateYaw, 2.916, 0.071), 2.312],
    ['porch', plot(c(9.789, 0.472), cornerYaw, 2.274, 0.945), 6.183],
  ],
  walls: boundary.walls,
} satisfies PlacePlan

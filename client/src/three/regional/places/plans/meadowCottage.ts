import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'
import { bushes, guards, plot, post, thicketEnds, type Yard } from '../../yardPlan'

// The whole row, including the pub, lies a few metres south and east
// in the EA grid. Use the measured roof spans with the existing street
// and Blue Ball party wall as the horizontal reference.
export const origin: Vec2 = [-1602.652, 2317.673]
export const yaw = 1.397551,
  base = 8.628
export const at = frameAt(origin, yaw)
export const width = 3.76,
  left = 3.563,
  depth = 11.415
export const front = 2.883,
  upper = 5.772,
  nose = 3.77
export const garden = { l: 0.647, r: 6.793, d: 2.642, low: 2.385, high: 3.172 }
// Keep the first-floor setback independent of the lower boot room.
// The rear glass enclosure and the projecting room share the house's
// existing private status. The side lane stays outside all the walls.
export const meadowWalls = {
  w201115609: {
    corners: 6,
    ring: [
      at(-left, -front),
      at(-1.51, -front),
      at(-1.51, -3.156),
      at(0, -3.156),
      at(0, 0),
      at(width, 0),
      at(width, -depth),
      at(width - garden.l, -depth),
      at(width - garden.l, -depth - garden.d),
      at(width - garden.r, -depth - garden.d),
      at(width - garden.r, -depth),
      at(-left, -depth),
    ].flat(),
  },
}
export const drive = [
  at(-3.647, -front - 0.057),
  at(-1.481, -front - 0.032),
  at(-1.473, -3.219),
  at(0.038, -3.219),
  at(0.043, -0.063),
  at(4.372, -0.07),
  at(4.377, 3.217),
  at(-4.161, 3.356),
  at(-4.079, 1.441),
]
export const postAt = at(-4.026, 2.795)
export const patio = at(-0.254, -15.337)
export const pairOrigin: Vec2 = [-1601.8, 2313.4]
export const pairYaw = Math.atan2(7.7, 1.4),
  pairAt = frameAt(pairOrigin, pairYaw)
export const terrace = [
  at(3.437, -depth + 0.091),
  at(-3.42, -depth + 0.091),
  at(-3.424, -15.923),
  at(3.467, -15.977),
]
export const yard: Yard = {
  paving: [
    // Six separate garden slabs leave grass between the edges.
    ...Array.from({ length: 6 }, (_, i) => {
      const x = 1.823 + i * 0.006,
        z = -15.963 - i * 0.714
      return {
        ring: [at(x, z), at(x + 0.757, z - 0.01), at(x + 0.757, z - 0.67), at(x, z - 0.662)],
        finish: 'stone:#ab997d',
        y: 0.023,
      }
    }),
    {
      ring: [pairAt(-0.07, -0.054), pairAt(3.937, -0.056), pairAt(3.936, 2.963), pairAt(-0.068, 3.121)],
      finish: 'stone:#aa9277',
      y: 0.018,
    },
    {
      ring: [pairAt(3.936, -0.058), pairAt(7.876, -0.053), pairAt(7.824, 2.923), pairAt(3.928, 2.966)],
      finish: 'stone:#8e8273',
      y: 0.019,
    },
  ],
  edges: [
    {
      kind: 'privet',
      line: [pairAt(2.053, 2.117), pairAt(3.495, 2.093)],
      height: 1.15,
      tint: '#60893e',
      depth: 0.601,
    },
    {
      kind: 'palings',
      line: [pairAt(3.94, -0.035), pairAt(3.921, 2.244), pairAt(6.317, 2.25)],
      height: 0.848,
      tint: '#74583b',
    },
    { kind: 'privet', line: [at(0.123, 0.938), at(1.121, 0.99)], height: 1.38, tint: '#73823e', depth: 1.191 },
    { kind: 'hedge', line: [at(0.852, 2.43), at(3.62, 2.386)], height: 1.068, tint: '#728c45', depth: 0.793 },
    { kind: 'palings', line: [at(3.672, -0.287), at(4.546, -0.312)], height: 1.409, tint: '#716947' },
    { kind: 'palings', line: [at(-4.058, 2.751), at(-3.961, -3.128)], height: 1.13, tint: '#796346' },
    {
      kind: 'privet',
      line: [at(-3.812, -2.468), at(-3.923, 0.824)],
      height: 1.839,
      tint: '#637c32',
      depth: 0.561,
    },
    {
      kind: 'board',
      line: [at(-3.868, -3.594), at(-3.736, -11.529), at(-3.473, -17.458)],
      height: 1.778,
      tint: '#7a654a',
    },
    {
      kind: 'leaves',
      line: [at(-3.261, -12.786), at(-3.089, -16.461), at(-2.514, -20.034), at(-2.19, -21.86)],
      height: 2.615,
      sprays: 6.2,
      tint: '#597138',
      depth: 0.783,
    },
    { kind: 'palings', line: [at(3.922, -11.464), at(4.071, -20.087)], height: 1.414, tint: '#6f614b' },
  ],
  shrubs: [
    [...pairAt(2.215, 0.534), 1.038, '#53702e'],
    [...pairAt(3.417, 0.668), 0.784, '#476126'],
    [...pairAt(4.664, 1.412), 0.882, '#5d6831'],
    [...pairAt(5.606, 1.268), 0.852, '#6a7331'],
    [...at(-3.582, 2.519), 0.849, '#566b2d'],
    [...at(-3.521, 1.916), 0.869, '#667a32'],
    [...at(-2.854, -2.281), 0.921, '#56663e'],
    [...at(-2.064, -2.408), 0.974, '#445326'],
    [...at(2.974, 0.539), 0.74, '#53632b'],
    [...at(3.506, 1.273), 1.018, '#4f6931'],
    [...at(-2.672, -14.968), 1.46, '#506833'],
    [...at(-2.346, -16.439), 1.354, '#708438'],
    [...at(-2.016, -18.825), 1.318, '#809455'],
    [...at(-1.91, -19.908), 0.886, '#516c2f'],
    [...at(-1.688, -17.726), 0.696, '#748744'],
    [...at(-0.611, -16.139), 0.506, '#869246'],
    [...at(0.161, -16.101), 0.592, '#59711b'],
    [...at(1.256, -16.207), 0.706, '#637d35'],
    [...at(2.897, -15.857), 0.627, '#596422'],
    [...at(3.594, -14.729), 1.076, '#698355'],
    [...at(3.303, -17.834), 1.124, '#52712e'],
    [...at(3.455, -18.717), 1.593, '#44612e'],
    [...at(3.392, -19.876), 1.33, '#425824'],
    [...at(-2.476, -17.172), 1.112, '#9b9c4f'],
    [...at(-1.369, -15.92), 0.888, '#7e883f'],
    [...at(0.774, -15.971), 0.661, '#638331'],
    [...at(3.213, -15.484), 0.741, '#778331'],
    [...at(3.627, -16.849), 0.93, '#5e7034'],
  ],
}
const boundary = guards(yard)
export default {
  homes: ['w201115609', 'w201115592', 'w201115620'],
  bounds: [-1626, 2304, -1596, 2326],
  walls: boundary.walls,
  trees: [[...at(-2.238, -20.611), 5.038, 4.192]],
  solids: [
    ...bushes(yard),
    ...thicketEnds(yard),
    ['post', post(postAt, 0.147), 1.324],
    ['porch', post(at(-1.441, -2.56), 0.108), 2.493],
    ['patio', plot(patio, yaw, 1.86, 0.85), 0.949],
  ],
} satisfies PlacePlan

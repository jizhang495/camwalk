import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'
import { bushes, guards, plot, thicketEnds, type Yard } from '../../yardPlan'

// No. 30's sale includes both sides of the gate, an overhead view and
// the new work at No. 28. The doors of No. 22 face the passage at 20.
// https://www.rightmove.co.uk/house-prices/details/355cb377-3d2a-4a1c-b4d3-f71e6afb42cf
export const yaw = Math.atan2(-11, -13.6)
export const at = frameAt([654.3, -2052.9], yaw)
export const sideYaw = Math.atan2(-5.1, -6.3)
export const near = frameAt([663.7, -2060.4], sideYaw)
export const both = frameAt([670, -2065.5], sideYaw)
export const small = frameAt([683.1, -2076.6], Math.atan2(-9.1, -10.9))
export const yard: Yard = {
  paving: [
    {
      ring: [small(-2.123, -1.342), small(2.793, -1.335), small(3.002, 7.527), small(-2.069, 7.536)],
      finish: 'aggregate:#bba988',
    },
    {
      ring: [small(10.996, -1.329), small(14.854, -1.331), small(15.036, 7.492), small(11.029, 7.513)],
      finish: 'herringbone:#a48467',
    },
    {
      ring: [both(-0.64, -1.323), both(2.842, -1.339), both(3.335, 7.555), both(-0.623, 7.606)],
      finish: 'aggregate:#afa086',
    },
    // The narrow gate and the car entrance are separate at No. 28.
    {
      ring: [near(2.892, 7.453), near(4.211, 7.439), near(5.463, -1.417), near(4.071, -1.422)],
      finish: 'flags:#918979',
    },
    {
      ring: [near(5.693, -1.431), near(9.619, -1.413), near(9.624, 7.337), near(5.771, 7.391)],
      finish: 'castConcrete:#ad9d83',
    },
    {
      ring: [
        at(-2.299, -1.393),
        at(4.719, -1.514),
        at(4.984, 0.931),
        at(7.671, 2.037),
        at(6.868, 7.116),
        at(-2.319, 7.239),
      ],
      finish: 'looseGravel:#bf9c72',
    },
    {
      ring: [at(11.411, 0.488), at(12.367, -1.479), at(16.914, -1.479), at(16.916, 6.972), at(11.374, 7.051)],
      finish: 'aggregate:#ae8e6b',
    },
    {
      ring: [
        at(-2.017, -14.236),
        at(7.786, -14.254),
        at(7.754, -17.598),
        at(1.223, -17.61),
        at(0.907, -19.877),
        at(-2.043, -19.889),
      ],
      finish: 'flags:#b49e83',
    },
  ],
  edges: [
    { kind: 'wall', line: [small(3.342, 7.21), small(10.597, 7.169)], height: 0.481, tint: 'brick:#9b6444' },
    { kind: 'board', line: [small(6.97, -0.301), small(6.991, 7.077)], height: 0.805, tint: '#89674b' },
    { kind: 'palings', line: [both(3.544, 7.277), both(7.157, 7.219)], height: 0.853, tint: '#826442' },
    { kind: 'board', line: [near(-0.951, 7.223), near(2.65, 7.162)], height: 1.265, tint: '#755330' },
    { kind: 'board', line: [near(4.451, 7.131), near(5.552, 7.119)], height: 1.243, tint: '#724f2e' },
    {
      kind: 'hedge',
      line: [near(5.104, 6.768), near(5.789, 1.583)],
      height: 1.153,
      depth: 0.601,
      tint: '#708039',
    },
    { kind: 'board', line: [at(-2.404, -1.371), at(-2.402, 7.166)], height: 0.878, tint: '#9a7c58' },
    {
      kind: 'privet',
      line: [at(8.595, 0.317), at(8.612, 6.302)],
      height: 1.447,
      depth: 0.812,
      tint: '#465e28',
    },
    { kind: 'board', line: [at(-2.341, -7.696), at(-2.197, -22.891)], height: 1.711, tint: '#8c714f' },
    { kind: 'board', line: [at(8.588, -14.001), at(8.638, -23.086)], height: 1.739, tint: '#8a724f' },
  ],
  shrubs: [
    [...small(4.344, 0.867), 1.476, '#457236'],
    [...small(5.433, 6.278), 1.522, '#758731'],
    [...small(8.345, 5.872), 2.098, '#486132'],
    [...both(4.773, 0.958), 1.657, '#678039'],
    [...both(5.982, 4.21), 2.149, '#516c31'],
    [...both(7.531, 6.268), 1.674, '#709634'],
    [...near(0.743, 5.681), 1.799, '#798638'],
    [...near(2.107, 5.692), 1.483, '#697637'],
    [...near(2.288, 3.227), 1.818, '#536426'],
    [...at(-2.127, 6.282), 1.183, '#4b6935'],
    [...at(5.384, -0.105), 1.537, '#536928'],
    [...at(6.671, -0.151), 1.706, '#4a592b'],
    [...at(7.918, -0.17), 1.923, '#52752a'],
    [...at(7.858, 4.258), 1.638, '#5b7834'],
    [...at(9.312, 5.398), 2.141, '#395629'],
    [...at(10.252, 1.449), 1.546, '#4c6730'],
    [...at(-1.572, -20.745), 1.883, '#5b7034'],
    [...at(-1.342, -22.017), 1.363, '#6b7634'],
    [...at(7.69, -16.512), 1.129, '#6b7838'],
    [...at(7.527, -18.911), 1.931, '#5f7e2d'],
    [...at(7.884, -21.116), 1.639, '#546a29'],
  ],
}
const { walls, solids } = guards(yard)
export const posts = [-1.768, 0.663].flatMap((u) => [-15.072, -19.144].map((v) => ({ u, v })))
export default {
  bounds: [634, -2086, 688, -2027],
  walls,
  solids: [
    ...solids,
    ...bushes(yard),
    ...thicketEnds(yard),
    ['seat', plot(at(-1.283, -17.123), yaw, 0.817, 3.064), 0.903],
    ['side-gate', plot(at(-1.189, -1.461), yaw, 2.347, 0.117), 3.153],
    ...posts.map(({ u, v }, i): NonNullable<PlacePlan['solids']>[number] => [
      'pergola-' + i,
      plot(at(u, v), yaw, 0.117, 0.117),
      2.381,
    ]),
  ],
  // Verge trees 424696, 424700 and 424704, then the yellow-green
  // garden crown at the west end of the terrace in the overhead view.
  trees: [
    [...small(4.79, 9.66), 4.682, 3.56, 'Betula'],
    [...near(-0.12, 9.65), 4.783, 4.615, 'Crataegus'],
    [...at(6.15, 9.26), 4.307, 3.258, 'Crataegus'],
    [...at(6.62, -18.437), 5.136, 4.625, 'Acer'],
  ],
} satisfies PlacePlan

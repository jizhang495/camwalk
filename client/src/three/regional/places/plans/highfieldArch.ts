import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'
import { bushes, guards, thicketEnds, type Yard } from '../../yardPlan'

// Nos. 13 and 15. The pale flags continue past the double doors to
// the side passage. The green fence follows the left flank of No. 11.
// https://www.rightmove.co.uk/house-prices/details/3fae2990-fd72-4471-bd3e-d49c6fb54546
export const yaw = Math.atan2(4.4, 5.4)
export const at = frameAt([694.3, -2117.1], yaw)
export const yard: Yard = {
  paving: [
    {
      ring: [at(4.502, 0.086), at(6.973, 0.086), at(9.427, 0.031), at(9.389, 6.344), at(4.455, 6.347)],
      finish: 'flags:#b39971',
    },
    {
      ring: [at(7.006, 0.055), at(9.427, 0.002), at(9.271, -8.675), at(6.983, -8.542)],
      finish: 'pavement:#918470',
    },
    {
      ring: [
        at(0.197, -8.393),
        at(9.266, -8.694),
        at(9.252, -15.194),
        at(6.308, -15.255),
        at(5.672, -11.734),
        at(0.211, -11.717),
      ],
      finish: 'flags:#bfab8a',
    },
    {
      ring: [at(-9.441, 0.254), at(-5.225, 0.221), at(-5.034, 6.456), at(-9.45, 6.518)],
      finish: 'aggregate:#a39379',
    },
  ],
  edges: [
    {
      kind: 'wall',
      line: [at(0.037, 6.374), at(4.392, 6.364)],
      depth: 0.234,
      height: 0.49,
      tint: 'brick:#995738',
      coping: 'brick:#684032',
    },
    {
      kind: 'board',
      line: [at(-0.045, 0.443), at(-0.042, 6.347)],
      depth: 0.078,
      height: 0.621,
      tint: '#745b3d',
    },
    { kind: 'board', line: [at(9.47, -8.636), at(9.51, -0.243)], height: 1.719, tint: '#3f5640' },
    { kind: 'board', line: [at(9.51, -0.243), at(9.453, 6.316)], height: 0.779, tint: '#566f43' },
    { kind: 'board', line: [at(-9.432, 0.307), at(-7.224, 0.306)], height: 1.783, tint: '#744639' },
    { kind: 'palings', line: [at(-4.509, 6.324), at(-0.093, 6.374)], height: 0.716, tint: '#927558' },
    {
      kind: 'leaves',
      line: [at(0.642, -12.399), at(0.631, -16.485), at(1.062, -19.062)],
      height: 1.234,
      depth: 1.032,
      tint: '#697636',
    },
  ],
  shrubs: [
    [...at(4.102, 1.547), 1.619, '#596532'],
    [...at(-0.798, 2.095), 1.659, '#6e7731'],
    [...at(-1.723, 1.756), 1.137, '#8e7234'],
    [...at(-3.673, 2.417), 1.447, '#8d9b39'],
    [...at(-2.692, 4.121), 1.361, '#6a863e'],
    [...at(-1.314, 3.491), 1.095, '#708d38'],
    [...at(-0.773, 4.562), 1.208, '#9b8241'],
    [...at(1.518, -13.548), 2.461, '#744e43'],
    [...at(2.119, -16.849), 2.672, '#686934'],
    [...at(5.887, -12.349), 1.531, '#b1a037'],
    [...at(7.481, -16.742), 2.836, '#673a36'],
    [...at(8.167, -18.581), 2.026, '#97a032'],
  ],
}
const { walls, solids } = guards(yard)
export default {
  bounds: [681, -2140, 708, -2104],
  walls,
  solids: [...solids, ...bushes(yard), ...thicketEnds(yard)],
  trees: [
    // Amur maple 424640 at Nos. 13/15, city schedule 2571.
    [...at(0.753, 8.504), 3.364, 2.793, 'Acer'],
  ],
} satisfies PlacePlan

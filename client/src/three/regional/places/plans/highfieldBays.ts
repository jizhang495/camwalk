import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'
import { bushes, guards, thicketEnds, type Yard } from '../../yardPlan'

// No. 9 has its own narrow timber gates under a timber frame. The low
// boundary to the right leads to the newer orange doors of No. 7.
// https://www.rightmove.co.uk/house-prices/details/e160f961-0444-4e75-b39e-b6669229589c
export const yaw = Math.atan2(4.6, 5.6)
export const at = frameAt([707.8, -2128.2], yaw)
export const yard: Yard = {
  paving: [
    {
      ring: [at(0.193, 0.068), at(7.234, 0.067), at(7.491, 3.018), at(6.324, 7.193), at(0.346, 7.223)],
      finish: 'aggregate:#b49c79',
    },
    {
      ring: [at(6.931, 0.087), at(9.271, 0.142), at(9.274, 7.213), at(5.854, 7.182)],
      finish: 'flags:#b19372',
      y: -0.024,
    },
    {
      ring: [at(-7.967, 0.227), at(-5.618, 0.041), at(-5.188, 7.285), at(-7.961, 7.234)],
      finish: 'aggregate:#b49f85',
    },
    {
      ring: [at(9.431, -0.581), at(19.021, -0.664), at(18.832, 7.093), at(9.374, 7.218)],
      finish: 'herringbone:#997755',
    },
    {
      ring: [at(22.59, 1.834), at(24.234, -0.597), at(28.748, -0.657), at(28.812, 6.979), at(24.559, 6.971)],
      finish: 'flags:#b3987a',
    },
    {
      ring: [at(0.164, -12.456), at(5.377, -12.491), at(5.429, -15.919), at(0.324, -15.842)],
      finish: 'flags:#af9983',
    },
    {
      ring: [
        at(4.226, -15.957),
        at(5.411, -15.929),
        at(5.462, -18.735),
        at(4.77, -21.998),
        at(3.778, -22.042),
        at(4.275, -18.797),
      ],
      finish: 'herringbone:#ac7755',
    },
    {
      ring: [
        at(3.769, -22.067),
        at(4.77, -22.026),
        at(5.087, -24.558),
        at(6.612, -26.584),
        at(5.873, -27.111),
        at(4.112, -24.781),
      ],
      finish: 'herringbone:#b37e5d',
    },
  ],
  edges: [
    {
      kind: 'palings',
      line: [at(-5.206, 6.698), at(-1.612, 6.647), at(3.574, 6.758)],
      height: 0.713,
      tint: '#886c52',
    },
    {
      kind: 'board',
      line: [at(0.089, 0.317), at(0.204, 4.012), at(0.157, 6.674)],
      height: 0.766,
      tint: '#6b5343',
    },
    { kind: 'board', line: [at(7.278, 0.867), at(9.263, 0.891)], height: 1.854, tint: '#795f45' },
    { kind: 'palings', line: [at(9.289, 0.812), at(9.327, 6.992)], height: 0.813, tint: '#8f7558' },
    {
      kind: 'leaves',
      line: [at(17.541, 6.202), at(19.191, 6.256), at(21.642, 6.117), at(23.647, 6.247)],
      height: 1.184,
      tint: '#708138',
      depth: 1.068,
    },
    {
      kind: 'board',
      line: [at(0.175, -12.667), at(0.203, -20.917), at(0.321, -25.467)],
      height: 1.542,
      tint: '#856d51',
    },
    { kind: 'board', line: [at(10.088, -18.412), at(10.173, -26.767)], height: 1.726, tint: '#7b5c44' },
  ],
  shrubs: [
    [...at(0.893, 4.373), 2.385, '#704734'],
    [...at(1.799, 5.33), 2.141, '#705a40'],
    [...at(-0.857, 5.746), 1.477, '#697435'],
    [...at(4.029, 1.253), 1.096, '#725a3b'],
    [...at(18.993, 1.142), 2.328, '#525f29'],
    [...at(20.786, 3.617), 1.966, '#768c35'],
    [...at(22.279, 4.428), 1.901, '#879543'],
    [...at(1.256, -16.376), 1.645, '#657634'],
    [...at(1.52, -18.343), 2.328, '#56602c'],
    [...at(0.988, -21.602), 1.894, '#9e6050'],
    [...at(1.031, -24.812), 2.717, '#49732e'],
    [...at(7.466, -24.306), 1.1, '#698847'],
  ],
}
const { walls, solids } = guards(yard)
export default {
  bounds: [690, -2158, 737, -2114],
  walls,
  solids: [...solids, ...bushes(yard), ...thicketEnds(yard)],
  trees: [
    [...at(-3.31, 3.872), 4.832, 4.715, 'Malus'],
    [...at(1.606, -17.872), 4.689, 3.615],
  ],
} satisfies PlacePlan

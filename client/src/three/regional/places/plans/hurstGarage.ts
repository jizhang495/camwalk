import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'
import { bushes, guards, plot, type Quad, type Yard } from '../../yardPlan'

// Looking across the gravel drive towards 29. Paired doors close the end
// of this drive. Keep the separate paths on both sides of the porch.
// https://isabelhastie.co.uk/properties/hurst-park-avenue-1552972
export const yaw = Math.atan2(11.7, -9)
export const at = frameAt([751.7, -1750.1], yaw)
export const beds = [
  { centre: at(12.262, 1.775), wide: 3.042, deep: 1.026 },
  { centre: at(11.899, 5.177), wide: 3.206, deep: 1.182 },
]
export const yard: Yard = {
  paving: [
    {
      ring: [at(14.676, -0.031), at(17.462, -0.031), at(17.455, 10.563), at(14.311, 10.123)],
      finish: 'aggregate:#bc9e7a',
    },
    {
      ring: [at(13.842, 0), at(14.676, 0), at(14.311, 10.123), at(13.602, 10.013)],
      finish: 'pavement:#aba197',
    },
    {
      ring: [at(9.105, 2.629), at(13.729, 2.629), at(13.698, 3.437), at(9.105, 3.437)],
      finish: 'pavement:#b7a789',
    },
  ],
  edges: [
    {
      kind: 'privet',
      line: [at(7.43, 1.011), at(7.482, 4.237), at(7.564, 7.185)],
      height: 1.288,
      depth: 0.652,
      tint: '#64732e',
    },
    {
      kind: 'privet',
      line: [at(0.554, 6.778), at(4.933, 7.296)],
      height: 1.162,
      depth: 0.644,
      tint: '#71793f',
    },
    { kind: 'board', line: [at(17.509, 0.089), at(17.558, 5.875)], height: 0.889, tint: '#9e8b73' },
  ],
  shrubs: [
    [...at(10.343, 6.651), 0.901, '#5c7837'],
    [...at(11.54, 7.28), 0.732, '#6e8043'],
    [...at(12.257, 6.792), 0.594, '#728344'],
    [...at(12.974, 8.417), 0.53, '#647732'],
    [...at(17.239, 4.113), 0.651, '#8c8b3a'],
    [...at(10.467, 1.089), 1.057, '#60743e'],
    [...at(13.994, 1.121), 0.819, '#6a7538'],
    [...at(12.123, 7.795), 0.923, '#587436'],
    [...at(11.153, 8.058), 0.693, '#71864a'],
    [...at(10.148, 7.736), 0.874, '#6a833f'],
    [...at(12.927, 7.61), 0.818, '#66813b'],
    [...at(13.118, 6.822), 0.723, '#799853'],
  ],
}
const { walls } = guards(yard)
export default {
  bounds: [740, -1771, 758, -1750],
  walls,
  solids: [
    ...bushes(yard),
    ['pillar', plot(at(7.591, 0.663), yaw, 0.318, 0.294), 2.356],
    ...beds.map(({ centre, wide, deep }, i): [string, Quad, number] => [
      'bed-' + i,
      plot(centre, yaw, wide, deep),
      0.409,
    ]),
  ],
  trees: [[...at(12.557, 7.951), 7.236, 5.046]],
} satisfies PlacePlan

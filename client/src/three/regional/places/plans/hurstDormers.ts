import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'
import { bushes, guards, parked, plot, thicketEnds, type Yard } from '../../yardPlan'

// The private drive turns slightly before the timber garage at No. 68.
// A short gate leads to the path behind the overgrown front.
// https://www.rightmove.co.uk/house-prices/details/bb8c3f13-f739-416c-b541-e1835a760d87
export const yaw = Math.atan2(-4.3, 3.5)
export const at = frameAt([609, -1976], yaw)
export const yard: Yard = {
  paving: [
    {
      ring: [
        at(-3.079, -5.965),
        at(-0.091, -5.965),
        at(-0.034, 0.058),
        at(1.109, 1.333),
        at(1.222, 6.731),
        at(-2.177, 6.707),
      ],
      finish: 'aggregate:#bca485',
    },
    {
      ring: [at(1.111, 1.343), at(6.119, 1.343), at(6.119, 2.267), at(1.132, 2.267)],
      finish: 'pavement:#ab9b82',
    },
    {
      ring: [at(9.958, 0.073), at(15.458, -0.108), at(15.251, 6.744), at(9.984, 6.71)],
      finish: 'aggregate:#bd9d77',
    },
  ],
  edges: [
    {
      kind: 'board',
      line: [at(-3.384, -5.385), at(-3.34, -1.311), at(-3.178, 1.247)],
      height: 1.578,
      tint: '#825543',
    },
    {
      kind: 'leaves',
      line: [at(-3.174, 1.352), at(-3.067, 4.908), at(-2.914, 6.278)],
      height: 1.345,
      depth: 0.698,
      tint: '#687f39',
    },
    {
      kind: 'leaves',
      line: [at(1.752, 6.281), at(3.471, 6.235), at(5.292, 6.179)],
      height: 1.039,
      depth: 1.048,
      tint: '#577239',
    },
    {
      kind: 'privet',
      line: [at(7.691, -0.338), at(7.685, 5.717)],
      depth: 0.608,
      height: 1.126,
      tint: '#55642d',
    },
  ],
  shrubs: [
    [...at(2.618, 5.113), 2.515, '#59722f'],
    [...at(3.839, 4.683), 3.247, '#6f8438'],
    [...at(4.649, 5.136), 1.929, '#5f7b3d'],
    [...at(1.993, 5.728), 1.102, '#6c7d33'],
    [...at(5.391, 3.639), 0.917, '#6a8a40'],
    [...at(4.624, 0.706), 0.886, '#7b8a2f'],
    [...at(2.371, 1.034), 0.876, '#596531'],
    [...at(9.709, 4.163), 0.916, '#677631'],
    [...at(2.235, 3.529), 1.404, '#6b7833'],
  ],
  cars: [parked(at(-0.164, 3.77), at(-0.671, 0.302), 0, 0.861)],
}
const { walls, solids } = guards(yard)
export default {
  bounds: [601, -1983, 621, -1959],
  walls,
  solids: [
    ...solids,
    ...bushes(yard),
    ...thicketEnds(yard),
    ['porch', plot(at(7.695, 0.062), yaw, 0.29, 0.305), 2.341],
    ['post', plot(at(1.286, 6.46), yaw, 0.129, 0.123), 1.088],
  ],
  trees: [
    // Hybrid cockspur thorn 425508, city schedule 2571 item 44.
    [606.8287, -1964.468, 5.487, 4.246, 'Crataegus'],
    [...at(7.62, 3.901), 8.096, 4.293, 'Taxus'],
  ],
} satisfies PlacePlan

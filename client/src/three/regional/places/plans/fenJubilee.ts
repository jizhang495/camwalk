import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'
import type { Yard } from '../../yardPlan'

export const jubilee: Vec2 = [3617.06, -1901.26]
export const jubileeYaw = Math.atan2(-5.62, 15.49)
export const pair: Vec2 = [3607.43, -1905.39]
export const pairYaw = Math.atan2(-4.13, 9.63)
const j = frameAt(jubilee, jubileeYaw)
const p = frameAt(pair, pairYaw)
export const yard: Yard = {
  paving: [
    // A narrow strip of asphalt reaches the thresholds from the flags.
    {
      ring: [p(0.016, 0.006), p(10.457, 0.006), p(10.421, 0.718), p(0.024, 0.813)],
      finish: 'aggregate:#8a8172',
      y: -0.013,
    },
    {
      ring: [j(0.015, 0.008), j(16.417, 0.007), j(16.42, 0.982), j(0.013, 0.727)],
      finish: 'aggregate:#847d73',
      y: -0.013,
    },
  ],
}
export default {
  bounds: [3606, -1906, 3633, -1894],
  homes: ['w211724230', 'w677150660', 'w677150659', 'w677150658', 'w677150661', 'w677150662'],
} satisfies PlacePlan

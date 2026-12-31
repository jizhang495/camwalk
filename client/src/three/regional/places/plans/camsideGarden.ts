import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'
import { bushes, guards, parked, plot, type Quad, type Yard } from '../../yardPlan'

// Positive Z runs from the end house towards the pedestrian path.
// Keep both porch paths open beside the shrub in the shared bed.
const yaw = Math.atan2(2.8, 4.5)
export const front = frameAt([1717.6, -1452.2], yaw)
const end = frameAt([1770.1, -1382.3], (-3 * Math.PI) / 4)
export const planting = [
  { centre: front(-0.16, 3.88), width: 2.26, high: 2.93, core: 0.88, tint: '#807b3d' },
  { centre: front(6.35, 1.71), width: 2.62, high: 3.41, core: 1.83, tint: '#405a2e' },
  { centre: front(6.62, 3.02), width: 1.66, high: 1.86, core: 1.04, tint: '#4d602e' },
  { centre: end(7.65, 1.06), width: 2.51, high: 3.63, core: 1.59, tint: '#6a7540' },
  { centre: end(7.05, 2.37), width: 2.05, high: 3.01, core: 1.2, tint: '#844036' },
  { centre: end(0.79, 3.04), width: 2.93, high: 3.46, core: 1.58, tint: '#597532' },
]

// The cover photograph in the letting particulars shows hard standing
// along the gable to the rear of the four houses on High Street.
const side = frameAt([1753, -1546.4], Math.atan2(-5.9, -13.1))
export const yard: Yard = {
  // A parked car and two beds flank the entrance in the listing
  // photograph. The separate pedestrian path stays open to its left.
  cars: [parked(end(5.34, 1.96), end(5.47, -0.22), 6, 0.86)],
  shrubs: [
    [...end(0.51, 1.29), 1.85, '#416134'],
    [...end(1.46, 4.31), 1.67, '#808739'],
    [...end(1.05, 5.54), 1.79, '#6e792d'],
    [...end(6.71, 4.27), 1.13, '#97913e'],
  ],
  paving: [
    {
      ring: [side(14.26, 2.1), side(17.53, 2.29), side(18.15, -7.95), side(14.26, -7.95)],
      finish: 'tarmac:#8e877c',
      y: 0.018,
    },
  ],
}

export default {
  bounds: [1717, -1544, 1772, -1375],
  // The high crown is across the path in the TL4555 first returns.
  // The young tree stands on the nearer lawn in the agency photograph.
  trees: [
    [...front(3.46, 10.41), 15.68, 10.14],
    [...front(5.32, 4.04), 2.97, 1.24],
  ],
  solids: [
    ...guards(yard).solids,
    ...bushes(yard),
    ...planting.map(({ centre, core, high }, i): [string, Quad, number] => [
      'border-' + i,
      plot(centre, yaw, core, core),
      high,
    ]),
  ],
} satisfies PlacePlan

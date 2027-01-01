import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'
import { guards, parked, post, type Yard } from '../../yardPlan'

// Edge 0 of w825874081. Positive z points across the car park.
// The SEH French photographs show one row between the clipped
// hedge and the first leg of the existing one-way drive w121179143.
export const yaw = Math.atan2(20.7, 20.4)
export const at = frameAt([478.4, -1861.3], yaw)
export const lamp = at(-7.42, 2.58)
export const bays = [
  [-14.7, 5, 4.97],
  [1.5, 3, 6.56],
  [11.7, 7, 6.56],
]
const ends = [at(-16.21, 2.05), at(30.32, 2.45)]
const rows = [
  [ends[0], at(-2.19, 2.11)],
  [at(1.14, 2.39), ends[1]],
]
export const court: Yard = {
  edges: rows.map((line) => ({ kind: 'hedge', line, depth: 0.63, height: 1.57, tint: '#657241' })),
  // Keep the walk through the break in the hedge and the aisle
  // outside every marked bay. Occupancy and colours are estimates.
  cars: [
    parked(at(-13.42, 4.91), at(-13.48, 2.4), 6, 0.9),
    parked(at(-10.89, 5.17), at(-10.92, 7.6), 4, 0.96),
    parked(at(-8.31, 5.05), at(-8.28, 2.6), 7, 0.91),
    parked(at(-5.79, 5.06), at(-5.82, 2.6), 3, 0.94),
    parked(at(-3.22, 5.1), at(-3.15, 7.6), 2, 0.88),
    parked(at(5.32, 6.39), at(5.27, 3.9), 0, 0.92),
  ],
}
const { walls, solids } = guards(court)
export default {
  bounds: [467, -1893, 524, -1823],
  homes: ['w825874081'],
  trees: [
    [...at(-15.74, 4.88), 5.69, 2.67],
    [...at(-12.49, 1.45), 5.32, 2.32],
    [...at(2.12, 1.11), 4.16, 1.47],
    [...at(4.18, 3.08), 4.12, 1.31],
    [...at(13.02, 3.06), 4.01, 1.62],
    [...at(22.11, 3.17), 5.17, 2.44],
  ],
  walls,
  solids: [...solids, ['lamp', post(lamp, 0.14), 4.16]],
} satisfies PlacePlan

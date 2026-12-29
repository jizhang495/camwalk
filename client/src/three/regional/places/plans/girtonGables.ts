import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'

// East side of Girton Road opposite the college. David Howard, 12 September 2021.
// https://www.geograph.org.uk/photo/6963262
// From the north-west corner of w925168462, u runs south along the front
// to w925168460. Positive out goes west towards the road. Distances and
// the return behind the hedge are estimates. Neither drive has a gate.
const span = Math.hypot(4.3, 22.4)
export const at = (u: number, out: number): Vec2 => [
  -2017 - (4.3 * u + 22.4 * out) / span,
  -2581.3 + (22.4 * u - 4.3 * out) / span,
]

// Segment 0 of w1328845507 projected into this frame. The public walk
// ends 2.95 + 1.88 m from the centre line, measured normal to the road.
export const verge = (u: number, offset = 4.83) => at(u, 18.5665 + 0.085408 * u - 1.003641 * offset)
// The hedge turns back into the front garden in a short curve at the
// south entrance. Use the same line for the planting and the guard.
export const clipped = [
  verge(12.9, 6.07),
  verge(22.68, 6.07),
  at(23.01, 14.28),
  at(23.18, 13.98),
  at(23.2, 12.24),
]
export const boards = [verge(12.8, 5.51), verge(22.96, 5.51)]
export const bed = [at(18.23, 0.43), at(22.74, 0.43)]
export const cypress = at(18.24, 11.31)

export default {
  bounds: [-2039, -2579, -2015, -2554],
  homes: ['w925168462', 'w925168460'],
  walls: [
    ['hedge', clipped, 0.97, 2.8],
    ['fence', boards, 0.1, 1.21],
    ['bed', bed, 0.76, 0.63],
  ],
  // The narrow hanging crown and sword leaves above the hedge use the
  // closest shared forms. Both species and dimensions are estimates.
  trees: [
    [...cypress, 9.6, 3.9, 'Cupressus nootkatensis'],
    [...at(15.24, 11.54), 4.64, 2.49, 'Cordyline'],
  ],
} satisfies PlacePlan

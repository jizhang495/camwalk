import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'
import { post } from '../../yardPlan'

// PDL Padel United Cambridge, w191274821. Three doubles cross the
// slope. The singles court runs lengthways beside the artificial pitch.
// Follow Ridgeway 2734-BP02 and the club's current court photographs.
export const yaw = Math.atan2(-10.2, 31)
export const park = frameAt([-205.3, -3395.4], yaw)
export const courts = [
  [11.57, 6.43],
  [11.57, 17.65],
  [11.57, 28.87],
  [27.24, 23.87],
].map(([u, v], i) => {
  const centre = park(u, v),
    angle = yaw + (i === 3 ? 0 : Math.PI / 2),
    half = i === 3 ? 3 : 5
  const at = frameAt(centre, angle)
  // Leave both side entrances beside the net posts. The net still
  // separates the two halves once inside the court.
  const ends = [-1, 1].map((s) => [
    at(-half, 1.37 * s),
    at(-half, 10 * s),
    at(half, 10 * s),
    at(half, 1.37 * s),
  ])
  const net = [at(-half, 0), at(half, 0)]
  return { centre, angle, half, net, ends }
})
// The booking gate adjoins the passage from Ring Fort Road. The
// columns stand beyond the four corners in the council's block plan.
export const boundary = [
  park(32.63, 3.82),
  park(32.63, 0),
  park(0, 0),
  park(0, 35.26),
  park(32.63, 35.26),
  park(32.63, 5.56),
]
export const gate = [park(32.63, 3.82), park(32.63, 5.56)]
export const lighting = [0.34, 34.91].flatMap((z) => [park(0.32, z), park(32.27, z)])
type Wall = NonNullable<PlacePlan['walls']>[number]
export default {
  bounds: [-218, -3397, -172, -3350],
  walls: [
    ['perimeter', boundary, 0.067, 2.76],
    ['booking-gate', gate, 0.079, 2.76],
    ...courts.flatMap(({ ends, net }, i): Wall[] => [
      ['west-' + i, ends[0], 0.07, 4],
      ['east-' + i, ends[1], 0.07, 4],
      ['net-' + i, net, 0.063, 0.92],
    ]),
  ],
  solids: lighting.map((p, i) => ['mast-' + i, post(p, 0.17), 9.7]),
} satisfies PlacePlan

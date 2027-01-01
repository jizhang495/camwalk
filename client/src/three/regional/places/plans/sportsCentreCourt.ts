import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'
import { plot, type Quad } from '../../yardPlan'

// w225277280, along the north face. The four central stands show as
// high strips in TL4055. Stop them short of the raised footway of
// w230238089. The drive and reserved bays keep their present widths.
export const yaw = Math.atan2(7.9, -65.8)
export const court = frameAt([-2166.7, -495.35], yaw)
export const racks = [-20.74, -13.67, 13.68, 20.74]
export const ends = [court(-3.481, 5.54), court(4.768, 5.567)]
export const seats: [Vec2, number, number][] = [
  [court(-6.877, 5.734), yaw, 5.795],
  [court(7.965, 5.718), yaw, 5.401],
  [court(10.371, 7.395), yaw + Math.PI / 2, 2.675],
]

export default {
  bounds: [-2189, -507, -2143, -495],
  solids: [
    ...seats.map(([p, a, w], i): [string, Quad, number] => ['seat-' + i, plot(p, a, w, 0.672), 0.478]),
    ...ends.map((p, i): [string, Quad, number] => ['lamp-' + i, plot(p, yaw, 0.163, 0.163), 0.997]),
    ...racks.map((x, i): [string, Quad, number] => [
      'cycles-' + i,
      plot(court(x, 5.995), yaw, 3.181, 5.367),
      0.808,
    ]),
  ],
} satisfies PlacePlan

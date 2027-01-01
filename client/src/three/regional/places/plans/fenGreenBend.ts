import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'
import { guards, plot, type Yard } from '../../yardPlan'

export const end: Vec2 = [3499.68, -2143.09]
export const yaw = Math.atan2(12.08, -15.4)
const a = frameAt(end, yaw)

// The open lawn forms much of the view from Green End. Keep the
// long drive beside it clear down to the garage. The two laser
// returns distinguish trees at the sides from the low foreground.
// https://www.greatercambridgeplanning.org/media/iuth4qze/fen-ditton-conservation-area-appraisal-2006.pdf#page=22
export const pole = a(15.391, 24.765)
export const yard: Yard = {
  paving: [
    {
      ring: [
        a(7.469, 2.239),
        a(13.28, 2.238),
        a(13.291, 0.051),
        a(19.469, 0.043),
        a(19.091, 5.883),
        a(17.483, 8.388),
        a(15.017, 10.328),
        a(14.227, 13.752),
        a(14.411, 24.745),
        a(14.834, 27.229),
        a(10.743, 28.017),
        a(11.345, 25.368),
        a(11.058, 14.426),
        a(10.321, 10.991),
        a(9.474, 8.087),
        a(7.398, 4.233),
      ],
      finish: 'aggregate:#aa9d86',
      y: -0.013,
    },
    {
      ring: [
        a(5.372, 2.231),
        a(7.458, 2.249),
        a(7.383, 4.22),
        a(8.018, 5.401),
        a(6.791, 5.384),
        a(6.575, 3.112),
        a(5.386, 3.038),
      ],
      finish: 'flags:#ad9c80',
      y: -0.014,
    },
  ],
  edges: [
    {
      kind: 'leaves',
      line: [a(-1.385, 0.891), a(-1.227, 4.323), a(-0.341, 8.19)],
      height: 1.842,
      depth: 1.366,
      tint: '#52643d',
    },
    {
      kind: 'leaves',
      line: [a(1.976, 1.722), a(3.371, 2.846), a(4.635, 3.41)],
      height: 1.015,
      depth: 1.119,
      tint: '#637637',
    },
  ],
  shrubs: [
    [...a(8.637, 5.812), 0.653, '#788745'],
    [...a(8.869, 6.615), 0.792, '#697d36'],
    [...a(19.961, 4.677), 0.741, '#778643'],
    [...a(19.726, 5.611), 0.879, '#637539'],
  ],
}
const boundary = guards(yard)
export default {
  bounds: [3484, -2174, 3509, -2141],
  homes: ['w211724307'],
  walls: boundary.walls,
  solids: [['pole', plot(pole, yaw, 0.179, 0.179), 6.53]],
  trees: [
    [...a(3.955, 14.439), 8.113, 6.277],
    [...a(-0.673, 23.257), 8.323, 7.524],
    [...a(20.211, 10.361), 11.604, 7.218],
  ],
} satisfies PlacePlan

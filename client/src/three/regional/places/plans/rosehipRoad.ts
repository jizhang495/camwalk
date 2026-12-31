import { coveredDrive } from '../../orchardCoveredDrives'
import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'
import { guards, parked, type Yard } from '../../yardPlan'

// 7 Rosehip Road and its low bridge to no. 9. The centreline of
// w206134445 continues under the dormer as w206134448, then opens
// into the residents’ court. The two flanking walls taper with the map.
export const yaw = Math.atan2(-3.1, 2.4)
export const court = frameAt([124.9, -3336.9], yaw)
export const clear = 2.302
export const eave = 3.54
export const ridge = 6.18
export const front = 0.793
export const back = 7.872
export const {
  left,
  right,
  upper,
  footprint: rosehipPassage,
} = coveredDrive(court, [front, -0.011, 0.172, 3.714, 3.897], [back, -0.113, 0.07, 3.508, 3.691], clear, ridge)

// The fence across the back of w206134451, two bins and the rear
// of a car show through the opening in the cover photograph. Keep
// the turn into w205980560 at the left end of the fence free.
const paving = 'asphalt:#878077'
export const yard: Yard = {
  paving: [
    {
      ring: [court(-0.062, -back), court(3.608, -back), court(3.59, -14.162), court(-0.397, -13.798)],
      y: -0.016,
      finish: paving,
    },
    {
      ring: [court(-0.397, -13.798), court(3.59, -14.162), court(5.019, -16.012), court(-3.216, -16.474)],
      y: -0.016,
      finish: paving,
    },
    {
      ring: [
        court(-3.216, -16.474),
        court(5.019, -16.012),
        court(6.587, -18.018),
        court(6.582, -21.752),
        court(-8.377, -21.623),
        court(-8.38, -16.471),
      ],
      y: -0.016,
      finish: paving,
    },
  ],
  edges: [
    { kind: 'board', line: [court(-7.02, -21.538), court(6.548, -21.692)], height: 1.784, tint: '#8f7d65' },
    { kind: 'board', line: [court(3.61, -9.53), court(3.656, -14.069)], height: 1.74, tint: '#755c48' },
    { kind: 'board', line: [court(-6.329, -0.387), court(-5.609, -0.197)], height: 1.836, tint: '#8e826f' },
  ],
  bins: [
    [...court(2.069, -21.094), yaw, '#385443'],
    [...court(2.804, -21.094), yaw, '#393c3e'],
  ],
  cars: [parked(court(-0.684, -18.912), court(-0.684, -20.193), 4, 0.933)],
}

export default {
  bounds: [113, -3357, 147, -3328],
  homes: ['w206134441'],
  ...guards(yard),
  trees: [[146.531, -3351.423, 4.192, 3.228]],
} satisfies PlacePlan

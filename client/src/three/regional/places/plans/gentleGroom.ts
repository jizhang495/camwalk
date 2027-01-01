import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'
import { plot } from '../../yardPlan'

// The former post office is south and east of the old rectangle. Fit the
// converted pitched roof and its lower return to the EA surface, and let
// the original forecourt run uninterrupted past the old map corner.
export const front = frameAt([-1846.706, 2570.271], Math.atan2(-9.3, -1.8))
export const width = 9.108
export const depth = 8.068
export const side = { left: -2.569, from: -2.385, to: -7.917, h: 2.762 }
export const letterbox = front(5.456, 0.41)
export const notice = [front(-0.137, 0.121), front(-1.135, 2.172)]
export const groomWalls = {
  w179424809: {
    corners: 4,
    ring: [...front(0, 0), ...front(width, 0), ...front(width, -depth), ...front(0, -depth)],
    parts: [
      [
        ...front(0, side.from),
        ...front(0, side.to),
        ...front(side.left, side.to),
        ...front(side.left, side.from),
      ],
    ],
  },
}
// The lane down the south wall continues towards the gardens. The
// short brick boundary and the letter box leave the door clear.
export const forecourt: Vec2[] = [
  front(-1.271, -0.128),
  front(8.995, -0.125),
  front(8.996, -10.064),
  front(12.295, -10.066),
  front(12.451, 4.978),
  front(10.661, 5.026),
  front(-1.271, 5.081),
]
export default {
  bounds: [-1856, 2562, -1819, 2591],
  // The low crown beyond the drive is visible past the gable in
  // the later photograph. Keep the lane along the wall unobstructed.
  trees: [[-1824.1, 2585.5, 4.221, 4.879]],
  walls: [['board', notice, 0.284, 2.235]],
  solids: [['box', plot(letterbox, 0, 0.546, 0.546), 1.48]],
} satisfies PlacePlan

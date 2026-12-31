import { coveredDrive } from '../../orchardCoveredDrives'
import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'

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

export default {
  bounds: [118, -3342, 134, -3328],
  homes: ['w206134441'],
} satisfies PlacePlan

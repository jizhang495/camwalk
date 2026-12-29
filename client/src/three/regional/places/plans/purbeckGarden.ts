import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'

// Purbeck House w650348233. Mr Ignavy, 17 April 2022, CC BY-SA 2.0.
// https://www.geograph.org.uk/photo/7171690
// Metres east from the west end of w4196849, north at negative offsets.
// The raised walk ends 4.43 m from the axis. EA 1 m first returns less
// terrain pick up the hedge near 5 m, falling from 1.8 to 1.3 m around
// station 40. Estimate the spring cut and leave the west door path clear.
export const yaw = Math.atan2(27.6, 78.3)
export const street = frameAt([1052.9, 1888.6], yaw)
export const hedge = { west: 21.8, step: 39.8, east: 42.9, offset: -5.08 }
const { west, step, east, offset } = hedge

// Along the east front. The pale plinth and dark rail sit in front of
// the open base. Their ends are estimates. Leave the entrance at 14 m
// and the approach from the private drive w346038962 unobstructed.
const hall = frameAt([1074.1, 1872.7], Math.atan2(46.7, 17.2))

export default {
  bounds: [1071, 1844, 1094, 1880],
  walls: [
    ['tall', [street(west, offset), street(step, offset)], 0.91, 2.08],
    ['low', [street(step, offset), street(east, offset)], 0.64, 1.46],
    ['rail', [hall(15.27, 0.2), hall(30, 0.2)], 0.27, 2.26],
  ],
  // No mapped stems. EA returns near [1078.3,1863.4] and [1081.6,1852.5]
  // locate the two trees. Use the eastern half of the second peak to clear
  // the rail. Estimate crown sizes from the photo, without seasonal blossom.
  trees: [
    [1078.32, 1863.41, 8.85, 6.75],
    [1082.2, 1852.7, 8.05, 4.85],
  ],
} satisfies PlacePlan

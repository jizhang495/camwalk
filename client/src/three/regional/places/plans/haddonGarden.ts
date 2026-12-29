import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'
import { plot } from '../../yardPlan'

// Downing Site Quadrangle. Colin Smith, 6 June 2021, CC BY-SA 2.0.
// https://www.geograph.org.uk/photo/6885212
// Along the north edge of w28343011 and then south across the lawn.
// The clipped hedge turns short of w28343044. Leave the bench
// n13019087763 and bin n13019089527 at offsets 2.74 and 2.68 m clear.
export const yaw = Math.atan2(8.49, 20.81)
export const lawn = frameAt([256.77, 141.86], yaw)
const hedge = [lawn(1.4, 1.05), lawn(21.35, 1.05), lawn(21.46, 4.43)]

// n1448453393 is mapped as a clock. Tree cover obscures the EA first
// returns, so estimate the size of the pedestal and dial from the photo.
export const dial: Vec2 = [280.76, 150.68]

export default {
  bounds: [256, 132, 288, 154],
  walls: [['hedge', hedge, 1.14, 1.31]],
  solids: [['dial', plot(dial, yaw, 0.74, 0.74), 1.86]],
} satisfies PlacePlan

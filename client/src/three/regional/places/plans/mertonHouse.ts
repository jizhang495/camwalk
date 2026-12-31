import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'

// The front boundary follows the west pavement on Broadway. The
// northern end turns beside the old farm access, short of the drive.
// https://www.geograph.org.uk/photo/5234104
// https://historicengland.org.uk/listing/the-list/list-entry/1331091
export const at = frameAt([-1646.9, 2473.8], Math.atan2(18.6, 4.7))
export const high = [at(-9.946, 7.82), at(-0.057, 8.466)]
export const left = [high[1], at(5.506, 8.81)]
export const right = [at(6.79, 8.891), at(17.708, 9.566), at(27.938, 10.013)]
export const turn = [right[2], at(36.405, 10.628), at(36.644, 5.286), at(34.229, 2.492)]
export const gate = [left[1], right[0]]
export default {
  bounds: [-1649, 2434, -1595, 2496],
  // The meadow remains open in front of the bend. These crowns follow
  // first returns near the far end of the wire fence and the public path.
  // The eastern field oak and canopy at the bend are placed separately.
  trees: [
    [-1619.3, 2459.1, 12, 8.27],
    [-1616, 2449.2, 10.3, 7.77],
    [-1602.9, 2446.6, 11.1, 7.06],
    [-1622.1, 2487.1, 13.1, 8.053],
    // Two lower crowns inside the wall screen the service court.
    [-1636.28, 2457.63, 7.69, 7.284],
    [-1632.6, 2445.62, 7.01, 6.314],
  ],
  walls: [
    ['south', high, 0.368, 1.648],
    ['garden', left, 0.383, 1.789],
    ['gate', gate, 0.178, 1.246],
    ['front', right, 0.387, 1.769],
    ['north', turn, 0.363, 1.52],
  ],
} satisfies PlacePlan

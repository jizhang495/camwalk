import type { Place } from '../placePainters'
import { pave } from '../placeParts'

// Randal Way spur, December 2026 OSM outlines. Short approaches to the
// recessed doors, estimated from the gable positions and the fitted kerb.
// Use the block finish of the nearby BDW1 houses. See w656658118.
const blocks = 'herringbone:#b9a493'

export default {
  *paint(k) {
    // w693642727 faces the end of the flags. Wrap around their corner
    // and tuck the diagonal edge under the end of cycle link w885580562.
    pave(
      k,
      [
        [-1354.58, -2349.03],
        [-1354.09, -2350.43],
        [-1352.9, -2348.86],
        [-1352.45, -2349.15],
        [-1352.17, -2348.79],
        [-1353.93, -2347.78],
      ],
      -0.025,
      blocks
    )
    yield
    // w693642726 stands just behind the first ramp. Skew the foot
    // of this path along the taper and stop at the corner of the house.
    pave(
      k,
      [
        [-1349.7, -2350.94],
        [-1348.19, -2351.92],
        [-1347.82, -2351.28],
        [-1349.39, -2350.38],
      ],
      -0.014,
      blocks
    )
  },
} satisfies Place

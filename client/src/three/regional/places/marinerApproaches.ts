import type { Place } from '../placePainters'
import { pave } from '../placeParts'

// OSM, 16 Dec 2026. The service way stops just before the two end
// doors, and the sharp bend of Capstan Close has no mapped eastern
// drive. Estimate the connections between the surveyed frontages
// and those ways, below the paving of w131584948 and w4008133.
const blocks = 'herringbone:#b9a493'

export default {
  *paint(k) {
    // Cover the end of the lane between the garage fronts of w131419447
    // and w131419451. Both short paths at w131419452 open onto this.
    pave(
      k,
      [
        [1352.96, -858.27],
        [1356.1, -858.94],
        [1357.06, -855.37],
        [1353.75, -854.68],
      ],
      -0.033,
      blocks
    )
    yield
    // The corner of the drive at w131419806 meets the turn obliquely.
    pave(
      k,
      [
        [1425.18, -899.19],
        [1425.58, -897.74],
        [1425.01, -897.58],
        [1423.86, -898.83],
      ],
      -0.033,
      blocks
    )
    yield
    // A shared single-width drive along the garden edge. The south edge
    // picks up the two three-metre entrances at w131419811 and w131419812.
    pave(
      k,
      [
        [1427.6, -886.65],
        [1435.27, -884.23],
        [1448.62, -887.76],
        [1449.55, -884.15],
        [1446.64, -883.38],
        [1442.3, -882.48],
        [1439.2, -881.66],
        [1436.28, -880.89],
        [1435.39, -880.66],
        [1426.06, -883.61],
      ],
      -0.033,
      blocks
    )
  },
} satisfies Place

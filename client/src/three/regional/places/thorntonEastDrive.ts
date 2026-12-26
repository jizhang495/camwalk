import type { Place } from '../placePainters'
import { pave } from '../placeParts'

// Eastern corner at the end of Thornton Close. Tie the end of the short
// gravel drive at w171772100 to the garage in edge 11 of w171772093 and
// its walk out to w4076060. Fit the apron below the flags and gravel.
// Local driveways are described in the particulars on w4076060. This
// turn and finish are estimates from the 16 December 2026 OSM footprints.
export default {
  paint(k) {
    pave(
      k,
      [
        [-1611.32, -2380.64],
        [-1608.78, -2379.35],
        [-1607.83, -2381.22],
        [-1605.42, -2380.7],
        [-1603.98, -2383.34],
        [-1607.16, -2385.04],
        [-1608.14, -2386.77],
        [-1610.58, -2385.72],
        [-1610.18, -2382.89],
      ],
      -0.026,
      'asphalt:#b5aa95'
    )
  },
} satisfies Place

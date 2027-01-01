import type { Place } from '../placePainters'
import { pave } from '../placeParts'

// Wrights Row w179316471. The tarmac reaches the black plinth around
// the corner from High Street (w48654407) to Coton Road (w4159701).
// John Sutton, November 2021 and June 2022, looking south and west.
// https://www.geograph.org.uk/photo/7029488 and /photo/7198899
export default {
  paint(k) {
    // Tuck the apron under both dropped pavements at the junction.
    pave(
      k,
      [
        [-1663.2, 2568.3],
        [-1658.5, 2574.6],
        [-1652.2, 2585.8],
        [-1650.91, 2585.27],
        [-1653.45, 2579.68],
        [-1657.15, 2568.81],
      ],
      -0.021,
      'asphalt:#b5ac9e'
    )
  },
} satisfies Place

import type { Place } from '../placePainters'
import { pave } from '../placeParts'

// Chesterton Sports Centre. The paired service spurs w4072383 and
// w4072465 stop 5 m before the long east face of w148825581 (OSM,
// 16 Dec 2026). Estimate a block-paved apron and flags by the lobby,
// clear of the playing field and pool.
export default {
  *paint(k) {
    pave(
      k,
      [
        [296.6, -1529],
        [301.45, -1533.9],
        [318.76, -1517.74],
        [313.58, -1512.82],
      ],
      -0.029,
      'herringbone:#afa093'
    )
    yield
    pave(
      k,
      [
        [296.6, -1529],
        [298.24, -1530.67],
        [314.43, -1515.66],
        [312.7, -1514.1],
      ],
      -0.024,
      'flags:#cec6b8'
    )
  },
} satisfies Place

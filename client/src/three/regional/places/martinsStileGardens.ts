import { terrain, type Kit } from '../../kit'
import type { Place } from '../placePainters'
import { shrub } from '../placeParts'
import { front, screen, yaw } from './plans/martinsStileGardens'

// Low weathered screens below the dark re-roofing, one of the few
// distinctive boundary details visible through both front gardens.
// RGL, 2023, Museum of Cambridge.
// https://capturingcambridge.org/chesterton-2/high-street-chesterton-2/109-75-77-high-street-chesterton/
const oak = 'weatheredOak:#877964'

function lattice(k: Kit) {
  for (const x of [-1.523, 0, 1.523]) k.box(x, 0.706, 0, 0.094, 1.798, 0.133, oak)
  for (const y of [0.115, 1.512]) k.box(0, y, -0.038, 3.054, 0.096, 0.067, oak)
  for (const side of [-1, 1]) {
    for (const slope of [-1, 1]) {
      // Clip the crossing diagonals to the four timber rails.
      for (let i = -5; i <= 5; i++) {
        const y = i * 0.241
        const left = Math.max(-0.685, -0.665 - y)
        const right = Math.min(0.685, 0.665 - y)
        const length = (right - left) * Math.SQRT2
        const middle = (right + left) / 2
        k.box(
          side * 0.762 + middle * slope,
          0.813 + y + middle,
          slope * 0.021,
          length,
          0.086,
          0.03,
          oak,
          0,
          0,
          (slope * Math.PI) / 4
        )
      }
    }
  }
}

export default {
  *paint(k) {
    terrain(k, () => k.at(screen[0], 0, screen[1], yaw, () => lattice(k)))
    yield
    // Keep the entrance path and the upper lights visible on either
    // side of the tall shrub in front of the second house.
    for (const [x, v, h] of [
      [6.598, 1.84, 1.914],
      [7.357, 2.07, 2.561],
      [8.126, 1.734, 2.227],
    ])
      shrub(k, ...front(x, v), h, '#425036')
  },
} satisfies Place

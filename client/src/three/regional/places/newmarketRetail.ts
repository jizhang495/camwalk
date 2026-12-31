import { bollard, column, stand } from '../parkerFurniture'
import { pave } from '../placeParts'
import type { Place } from '../placePainters'
import { blocks, court, lamp, low, posts, store, street } from './plans/newmarketRetail'

// Approach surfaces, wheel guards and concrete barriers after the
// Savills letting particulars and the two June 2024 street views.
// The ramp at 230 is part of the building so it meets the raised sill.
export default {
  *paint(k) {
    const front = court.at
    pave(
      k,
      [front(-0.06, -0.02), front(15.432, -0.02), front(15.542, 14.277), front(1.118, 12.461)],
      -0.037,
      'asphalt:#827c74'
    )
    const road = street.at
    pave(k, [road(-0.061, 0), road(20.27, 0), road(20.27, 1.7), road(-0.061, 1.66)], -0.042, 'asphalt:#77756c')
    for (const p of blocks) {
      stand(k, p, court.yaw, () => {
        k.box(0, 0.341, 0, 0.407, 0.864, 2.403, 'matte:#bbbbb1')
        for (const z of [-0.687, 0.687]) {
          k.box(0.167, 0.097, z, 0.097, 0.119, 0.162, '#68655b')
          for (const y of [0.366, 0.587]) k.box(0.204, y, z, 0.014, 0.041, 0.046, '#756c5a')
        }
      })
    }
    column(k, lamp, street.yaw, 9.47, 'metal:#605e58')
    for (const p of low)
      stand(k, p, street.yaw, () => {
        k.box(0, 0.193, 0, 0.114, 0.459, 0.111, '#585651')
        k.box(0, 0.344, 0, 0.118, 0.047, 0.116, '#bab9a8')
      })
    yield
    const wine = store.at
    pave(
      k,
      [wine(-0.04, -0.021), wine(13.683, -0.021), wine(13.894, 26.431), wine(3.28, 26.849)],
      -0.037,
      'asphalt:#85786a'
    )
    for (const p of posts) bollard(k, p, store.yaw)
  },
} satisfies Place

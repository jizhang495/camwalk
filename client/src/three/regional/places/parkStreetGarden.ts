import { rigid } from '../../kit'
import { clump } from '../../plants'
import { gardenFence } from '../lowerParkPlan'
import { bikes as drawBikes, stand } from '../parkerFurniture'
import type { Place } from '../placePainters'
import { boardFence, shrub } from '../placeParts'
import { barbecue, bikes, flowers, pots, shrubs, sign, table } from './plans/parkStreetGarden'

// The shared garden behind Lower Park Street and Park Street. plans/parkStreetGarden.ts has the sources.
const oak = 'matte:#7f6f58',
  black = 'enamel:#1d1f21'

export default {
  *paint(k) {
    boardFence(k, gardenFence, 1.75, '#6e6150')
    yield
    for (const [x, z, size, tint] of shrubs) {
      shrub(k, x, z, size, tint)
      yield
    }
    drawBikes(k, bikes)
    yield
    // Table with two benches on one frame.
    stand(k, table.at, table.yaw, () => {
      for (let i = 0; i < 5; i++) k.box(0, 0.72, (i - 2) * 0.145, 1.75, 0.04, 0.135, oak)
      for (const s of [-1, 1]) {
        for (const o of [0, 0.145]) k.box(0, 0.44, s * (0.58 + o), 1.75, 0.04, 0.135, oak)
        k.box(s * 0.62, 0.4, 0, 0.05, 0.1, 1.45, oak)
        for (const t of [-1, 1]) k.box(s * 0.62, 0.35, t * 0.42, 0.05, 0.86, 0.1, oak, t * 0.5)
      }
    })
    // Kettle barbecue on three legs.
    stand(k, barbecue, 0.4, () => {
      k.ball(0, 0.74, 0, 0.28, 0.24, 0.28, black)
      k.cyl(0, 0.75, 0, 0.287, 0.287, 0.03, 'metal:#7f8486', 14)
      k.cyl(0, 1, 0, 0.03, 0.03, 0.06, black, 8)
      for (let i = 0; i < 3; i++) {
        const a = (i * Math.PI * 2) / 3
        k.rod(
          0.14 * Math.cos(a),
          0.56,
          0.14 * Math.sin(a),
          0.3 * Math.cos(a),
          0.02,
          0.3 * Math.sin(a),
          0.014,
          '#8a8e90',
          6
        )
      }
    })
    for (const [i, p] of pots.entries())
      stand(k, p, 0.3, () => {
        k.cyl(0, 0.14, 0, 0.17, 0.12, 0.28, 'matte:#a5603f', 10)
        clump(k, [0, 0.26, 0], 0.34, 0.4, ['#6f8f4a', '#8a6f8f', '#7d9a50'][i % 3], { seed: i, cards: 8 })
      })
    yield
    for (const [i, [x, z]] of flowers.entries())
      rigid(k, k.ground(x, z), () => {
        for (let j = 0; j < 4; j++) {
          const a = i + j * 1.9,
            [u, v] = [x + 0.42 * Math.cos(a), z + 0.42 * Math.sin(a)]
          clump(k, [u, 0, v], 0.36, 0.42, '#6b8b46', { seed: i + j, cards: 9 })
          for (let n = 0; n < 3; n++)
            k.ball(
              u + 0.14 * Math.cos(a + n * 2.1),
              0.36 + 0.03 * n,
              v + 0.14 * Math.sin(a + n * 2.1),
              0.035,
              0.03,
              0.035,
              '#e3c23c'
            )
        }
      })
    // Two blue arms point along the cycle routes. Their words cannot be read in the photographs.
    stand(k, sign.at, sign.yaw, () => {
      k.cyl(0, 1.4, 0, 0.038, 0.038, 2.9, 'metal:#232628', 8)
      for (const [s, y] of [
        [-1, 2.66],
        [1, 2.44],
      ]) {
        k.box(s * 0.33, y, 0, 0.62, 0.17, 0.022, 'enamel:#1d4f9b')
        for (const t of [-1, 1]) k.box(s * 0.33, y + t * 0.078, 0, 0.6, 0.012, 0.026, '#e9ebe8')
      }
    })
  },
} satisfies Place

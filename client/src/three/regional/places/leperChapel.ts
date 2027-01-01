import { rigid } from '../../kit'
import { clump } from '../../plants'
import type { Place } from '../placePainters'
import { shrub } from '../placeParts'
import { thicket } from '../ruralParts'
import plan, { shrubs } from './plans/leperChapel'

// The public CPPF path photograph shows a mown lawn, shrubs just off
// the stonework and clumps of spring bulbs on either side of the walk.
export default {
  *paint(k) {
    for (const [, line, depth, height] of plan.walls) {
      thicket(k, line, depth, height, { size: 0.864, sprays: 7, rough: 0.12 })
      yield
    }
    for (const [x, z, w] of shrubs) shrub(k, x, z, w, w > 1.8 ? '#72863c' : '#715b43')
    for (const [i, [x, z]] of [
      [2392.84, -1094.87],
      [2393.02, -1094.44],
      [2395.52, -1093.42],
      [2395.29, -1093.64],
      [2393.28, -1090.85],
      [2395.91, -1089.07],
      [2396.22, -1088.77],
      [2395.98, -1088.61],
    ].entries()) {
      rigid(k, k.ground(x, z), () => {
        clump(k, [x, 0, z], 0.343, 0.287, '#739241', { seed: i, cards: 11, spikes: true })
        if (i % 3) clump(k, [x, 0.249, z], 0.151, 0.168, '#ffe44c', { seed: i + 3, cards: 4, spikes: true })
      })
    }
  },
} satisfies Place

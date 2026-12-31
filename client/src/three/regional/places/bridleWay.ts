import { nameplate } from '../castleEndGround'
import type { Place } from '../placePainters'
import { beside, thicket, tuft } from '../ruralParts'
import { far, hedgeHeights, near, turn, verges } from './plans/bridleWay'

export default {
  *paint(k) {
    nameplate(k, ...near, turn - Math.PI, 'BRIDLE WAY', 1.14)
    nameplate(k, ...far, turn + 0.18, 'BRIDLE WAY', 1.21, 'weatheredOak:#b0a084')
    yield
    for (const [i, line] of verges.entries()) {
      thicket(k, line, 1.26, hedgeHeights[i], { sprays: 2.4, size: 0.79, rough: i === 2 ? 0.12 : 0.063 })
      yield
      const len = line.slice(1).reduce((d, [x, z], j) => d + Math.hypot(x - line[j][0], z - line[j][1]), 0)
      for (let j = 0; j * 0.233 < len; j++) {
        const { x, z } = beside(line, j * 0.233, (i < 2 ? 1 : -1) * (0.94 + 0.38 * Math.sin(j * 8.735)))
        tuft(k, x, z, 0.192 + 0.062 * Math.cos(j * 5.7), j % 3 ? '#778945' : '#8b9954')
      }
      yield
    }
  },
} satisfies Place

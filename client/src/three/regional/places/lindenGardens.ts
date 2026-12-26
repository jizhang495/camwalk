import { rigid } from '../../kit'
import { foliage, leafyShrub } from '../../plants'
import type { Place } from '../placePainters'
import { shrubs } from './plans/lindenGardens'

export default {
  *paint(k) {
    for (const [i, [x, z, width, height, tint]] of shrubs.entries()) {
      rigid(k, k.ground(x, z), () =>
        leafyShrub(k, [x, -0.03, z], width, height, foliage(tint), {
          cards: Math.round(28 + 11 * width * height),
          seed: 2.4 * i,
        })
      )
      yield
    }
  },
} satisfies Place

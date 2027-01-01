import { rigid } from '../../kit'
import { clump, foliage, leafyShrub } from '../../plants'
import type { Place } from '../placePainters'
import { paintYard } from '../yardParts'
import { garden, gardens } from './plans/greenEndEven'

// At No. 146 the orange flowers edge the drive. A second, paler border
// follows the privet across the lawn.
const leaves = foliage('#72812f')
const flowers = ['#eeaa2f', '#d77d1d', '#818acc', '#f0dfc4']

export default {
  *paint(k) {
    yield* paintYard(k, gardens)
    for (const side of [0, 1]) {
      for (let i = 0; i < 12; i++) {
        const seed = 17 * side + i * 7
        const [x, z] = garden(side ? 5.05 : 2.515, side ? 3.128 + i * 0.527 : 2.657 + i * 0.547)
        const h = 0.348 + (seed % 4) * 0.058
        rigid(k, k.ground(x, z), () => {
          leafyShrub(k, [x, -0.025, z], 0.532, h, leaves, { seed, sides: 5, cards: 12 })
          clump(k, [x, h * 0.583, z], h * 0.67, 0.377, flowers[2 * side + (i % 2)], {
            seed,
            cards: 7,
            spikes: true,
          })
        })
        if (i % 4 === 3) yield
      }
    }
  },
} satisfies Place

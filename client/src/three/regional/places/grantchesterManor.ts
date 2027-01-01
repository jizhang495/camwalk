import { alongParts } from '../placeParts'
import type { Place } from '../placePainters'
import { gate, north, south } from './plans/grantchesterManor'

const rail = '#827056'
const post = '#726048'
export default {
  *paint(k) {
    for (const line of [south, north]) {
      yield* alongParts(k, line, 2.153, (width, _, last) => {
        k.box(-width / 2, 0.472, 0, 0.129, 1.331, 0.129, post)
        if (last) k.box(width / 2, 0.473, 0, 0.131, 1.334, 0.131, post)
        for (const y of [0.603, 1.031]) k.box(0, y, 0.064, width + 0.013, 0.077, 0.049, rail)
        for (const y of [0.229, 0.406, 0.819])
          k.rod(-width / 2, y, 0, width / 2, y, 0, 0.006, 'metal:#625d51', 4)
      })
    }
    yield* alongParts(k, gate, 3, (w) => {
      for (const s of [-1, 1]) {
        k.box((s * w) / 2, 0.548, 0, 0.187, 1.487, 0.193, post)
        k.box(s * (w / 2 - 0.169), 0.642, 0.06, 0.099, 1.165, 0.073, rail)
      }
      for (const y of [0.17, 0.383, 0.627, 0.872, 1.094]) k.box(0, y, 0, w - 0.218, 0.066, 0.07, rail)
      for (const s of [-1, 1])
        k.rod(s * (w / 2 - 0.177), 0.172, 0.083, -s * (w / 2 - 0.177), 1.097, 0.083, 0.041, post, 4)
    })
  },
} satisfies Place

import { rigid } from '../../kit'
import { clippedHedge } from '../clippedHedge'
import type { Place } from '../placePainters'
import { pave } from '../placeParts'
import { beds, posts, smart } from './plans/smartLifeCourt'

export default {
  *paint(k) {
    k.at(...smart, () => {
      pave(
        k,
        [
          [-5.216, -13.119],
          [0.042, -13.119],
          [0.042, -0.074],
          [33.771, -0.074],
          [33.787, 2.736],
          [-5.204, 2.697],
        ],
        0.043,
        'flags:#b7b2a8'
      )
      pave(
        k,
        [
          [-5.216, -13.119],
          [-5.097, -36.41],
          [-1.713, -36.414],
          [-1.899, -13.119],
        ],
        0.043,
        'asphalt:#666764'
      )
      for (const [x, z] of posts)
        rigid(k, k.ground(x, z), () => {
          k.cyl(x, 0.458, z, 0.078, 0.081, 1.022, 'metal:#435258', 8)
          k.cyl(x, 0.867, z, 0.081, 0.082, 0.073, 'light:#e5ded3', 8)
        })
      for (const line of beds) clippedHedge(k, line, 0.864, 1.059, '#63783f')
    })
    yield
  },
} satisfies Place

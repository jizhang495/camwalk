import { rigid, type Kit } from '../../kit'
import { clippedHedge } from '../clippedHedge'
import type { Place } from '../placePainters'
import { pave } from '../placeParts'
import { curvedStore } from '../scienceParkParts'
import { beds, entry315, lamps, shelters } from './plans/sciencePark315'

const flags = 'flags:#baa27b',
  slate = 'asphalt:#6a6662'

function court(k: Kit) {
  pave(
    k,
    [
      [-4.973, -0.145],
      [20.31, -0.145],
      [20.405, 5.775],
      [29.29, 5.676],
      [29.219, -0.041],
      [52.412, -0.041],
      [52.371, 9.062],
      [29.84, 9.152],
      [29.072, 7.131],
      [11.587, 7.14],
      [-4.967, 9.218],
    ],
    0.034,
    flags
  )
  for (const [x, z] of shelters) curvedStore(k, x - 1.923, x + 1.923, z)
  for (const [x, z] of lamps)
    rigid(k, k.ground(x, z), () => {
      k.cyl(x, 2.446, z, 0.043, 0.062, 5.172, 'metal:#50555f', 7)
      k.cyl(x, 4.966, z, 0.276, 0.114, 0.193, 'metal:#777c7f', 9)
      k.cyl(x, 4.913, z, 0.238, 0.112, 0.172, 'light:#f4f3e6', 9)
    })
  for (const [x, z, w] of [
    [8.751, 16.342, 27.478],
    [8.911, 24.11, 27.526],
    [31.247, 0.129, 19.122],
  ]) {
    pave(
      k,
      [
        [x, z],
        [x + w, z],
        [x + w, z + 5.266],
        [x, z + 5.266],
      ],
      0.041,
      slate
    )
    const bays = Math.round(w / 2.519)
    for (let j = 0; j <= bays; j++) {
      const a = x + (w * j) / bays
      pave(
        k,
        [
          [a, z],
          [a + 0.067, z],
          [a + 0.067, z + 5.266],
          [a, z + 5.266],
        ],
        0.047,
        'matte:#e6e2d2'
      )
    }
  }
  for (const line of beds) clippedHedge(k, line, 0.912, 1.067, '#728149')
}

export default {
  *paint(k) {
    k.at(...entry315, () => court(k))
    yield
  },
} satisfies Place

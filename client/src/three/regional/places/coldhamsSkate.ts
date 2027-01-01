import { alongParts, lampColumn, pave } from '../placeParts'
import type { Place } from '../placePainters'
import { paintYard } from '../yardParts'
import { angle, at, columns, court, fences, height } from './plans/coldhamsSkate'

export default {
  *paint(k) {
    pave(
      k,
      [
        at(-1.248, -0.037),
        at(15.52, -0.048),
        at(15.561, -6.594),
        at(18.132, -6.629),
        at(32.733, -12.335),
        at(16.662, -51.805),
        at(22.66, -52.81),
        at(38.571, -11.669),
        at(39.382, -5.017),
        at(37.219, 2.822),
        at(32.713, 3.971),
        at(27.631, 4.219),
        at(-1.248, 4.219),
      ],
      -0.033,
      'asphalt:#888580'
    )
    // Repeated galvanized uprights with a point above the top rail.
    const steel = 'metal:#818985'
    for (const fence of fences)
      yield* alongParts(k, fence, 2.713, (w, i, last) => {
        const n = Math.round(w / 0.176)
        for (const y of [0.322, height - 0.237]) k.box(0, y, 0, w, 0.052, 0.049, 'metal:#686b67')
        k.box(-w / 2, 0.879, 0, 0.096, 1.909, 0.097, steel)
        if (last) k.box(w / 2, 0.879, 0, 0.096, 1.909, 0.097, steel)
        for (let j = 1; j < n; j++) {
          const x = (j / n - 0.5) * w
          k.box(x, height / 2, 0, 0.071, height - 0.088, 0.044, steel)
          k.tri(
            [x - 0.035, height - 0.045, 0.023],
            [x + 0.035, height - 0.045, 0.023],
            [x, height + 0.033, 0.023],
            steel
          )
        }
        if (i === 5 && fence === fences[0]) k.box(0, 1.286, 0.039, 0.358, 0.245, 0.02, '#e4e0d4')
      })
    for (const [x, z] of columns) lampColumn(k, x, z, angle, 10.23)
    yield* paintYard(k, court)
  },
} satisfies Place

import type { Vec2 } from '../../../geo'
import { terrain, type Kit } from '../../kit'
import { length, yawOf } from '../../streetPlan'
import { pave } from '../placeParts'
import type { Place } from '../placePainters'
import { rails, strip } from './plans/philipCorner'

const iron = '#232426'

/** Two flat bars with spiked uprights between posts, as before the bay of No. 43. */
function railing(k: Kit, line: Vec2[]) {
  line.slice(1).forEach((b, i) => {
    const a = line[i],
      w = length(a, b),
      n = Math.max(2, Math.round(w / 0.12))
    terrain(k, () =>
      k.at(a[0], 0, a[1], yawOf(a, b), () => {
        for (const y of [0.16, 0.86]) k.box(w / 2, y, 0, w, 0.026, 0.034, iron)
        for (let j = 1; j < n; j++) k.box((j * w) / n, 0.56, 0, 0.016, 0.9, 0.016, iron)
        for (const x of [0, w]) k.box(x, 0.54, 0, 0.045, 1.08, 0.045, iron)
      })
    )
  })
}

export default {
  paint(k) {
    pave(k, strip, 0.012, 'asphalt:#a3998a')
    for (const [, line] of rails) railing(k, line)
  },
} satisfies Place

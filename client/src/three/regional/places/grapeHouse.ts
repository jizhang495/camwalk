import { clippedHedge } from '../clippedHedge'
import { along, alongParts, gravelUV, pave, shrub } from '../placeParts'
import type { Place } from '../placePainters'
import { barn, first, gate, house, last, low } from './plans/grapeHouse'

export default {
  *paint(k) {
    // The gravel slopes under the edge of the pavement. Leave the
    // apron passable for the adjoining drive.
    pave(
      k,
      [
        house(13.378, -3.923),
        house(18.891, -4.029),
        house(18.738, 4.217),
        house(20.292, 4.314),
        house(20.301, 9.217),
        house(13.186, 9.086),
      ],
      0.014,
      'gravel:#b9aa8a',
      gravelUV
    )
    pave(
      k,
      [house(6.114, 0.111), house(7.036, 0.113), house(7.958, 7.022), house(7.062, 7.006)],
      0.019,
      'stone:#bdb6a0'
    )
    pave(
      k,
      [barn(0.577, 0.132), barn(1.787, 0.134), barn(1.886, 5.677), barn(0.528, 5.639)],
      0.018,
      'stone:#aaa28e'
    )
    yield
    for (const line of [first, last]) {
      clippedHedge(k, line, 1.297, 0.532, '#70823b')
      along(k, line, 2.442, (w) => k.box(0, 0.037, 0, w + 0.011, 0.262, 0.592, 'stock:#9c8662'))
    }
    along(k, gate, 1, (w) => {
      for (const x of [-w / 2, w / 2]) k.box(x, 0.507, 0, 0.062, 1.201, 0.066, 'metal:#332e26')
      for (let i = 1; i < 9; i++) k.cyl((i / 9 - 0.5) * w, 0.581, 0, 0.009, 0.009, 0.987, 'metal:#33342d', 5)
      for (const y of [0.166, 0.974]) k.box(0, y, 0, w, 0.034, 0.037, 'metal:#35322c')
    })
    yield* alongParts(k, low, 2.241, (w) => {
      k.box(0, 0.134, 0, w + 0.009, 0.547, 0.247, 'stock:#a58d70')
      k.box(0, 0.444, 0, w + 0.047, 0.079, 0.281, 'stock:#b9a988')
    })
    shrub(k, ...barn(0.221, 0.548), 2.019, '#5f773f')
    shrub(k, ...barn(0.303, 1.284), 0.693, '#577939')
    shrub(k, ...house(1.281, 1.499), 2.484, '#5e753c')
    shrub(k, ...house(11.642, 0.929), 1.647, '#73883b')
  },
} satisfies Place

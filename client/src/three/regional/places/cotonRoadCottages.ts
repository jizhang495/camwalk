import type { Kit } from '../../kit'
import { clippedHedge } from '../clippedHedge'
import { alongParts, pave, shrub } from '../placeParts'
import type { Place } from '../placePainters'
import { at, hedge, cross, partition, gates } from './plans/cotonRoadCottages'

// Pale privet beside No. 5 and the lower divider beside No. 7.
// The paths reach the closed wickets, clear of the shrubs.
function wicket(k: Kit, w: number) {
  const wood = '#77634f'
  for (let i = 0; i <= 9; i++) {
    const end = i === 0 || i === 9
    k.box((i / 9 - 0.5) * w, 0.411, 0, end ? 0.082 : 0.063, end ? 1.032 : 0.741, 0.066, wood)
  }
  for (const y of [0.211, 0.626]) k.box(0, y, -0.041, w, 0.069, 0.053, wood)
}

export default {
  *paint(k) {
    for (const [i, line] of hedge.entries()) {
      clippedHedge(k, line, i === 3 ? 1.636 : i === 1 ? 1.149 : 1.372, 0.541, '#71833c')
    }
    clippedHedge(k, cross, 1.566, 0.409, '#798346')
    clippedHedge(k, partition, 1.139, 0.423, '#647147')
    for (const gate of gates) yield* alongParts(k, gate, 1.51, (w) => wicket(k, w))
    for (const x of [2.421, 5.91]) {
      pave(
        k,
        [at(x - 0.385, 0.111), at(x + 0.385, 0.111), at(x + 0.373, 10.716), at(x - 0.377, 10.716)],
        0.019,
        'stone:#b8afa2'
      )
    }
    // Stone slabs lead to the yellow door. The clipped growth ends
    // before the timber log shelter.
    for (let i = 0; i < 12; i++) {
      const z = 0.157 + i * 0.876
      pave(k, [at(7.039, z), at(8.022, z), at(8.022, z + 0.854), at(7.039, z + 0.854)], 0.021, 'stone:#b09d83')
    }
    clippedHedge(k, [at(9.719, 1.089), at(12.729, 1.066)], 1.043, 0.592, '#58682d')
    yield
    for (const [u, v, h] of [
      [0.889, 1.312, 1.292],
      [1.258, 6.621, 1.896],
      [3.958, 1.522, 1.081],
      [4.374, 4.641, 0.738],
      [6.562, 2.886, 1.302],
      [6.681, 9.037, 1.872],
      [14.261, 1.638, 1.711],
      [13.395, 5.258, 1.953],
    ])
      shrub(k, ...at(u, v), h, '#78934c')
  },
} satisfies Place

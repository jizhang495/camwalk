import { rigid, type Kit } from '../../kit'
import { foliage, leafyShrub } from '../../plants'
import type { Place } from '../placePainters'
import { boardFence, pave } from '../placeParts'
import plan, { north, shrubs, south } from './plans/riverLaneGardens'

// The paired yellow lines follow the east kerb. Estimate the ends on
// either side of The Mallards and leave the junction mouth unpainted.
function yellow(k: Kit, at: typeof north, from: number, to: number) {
  const mark = (a: number, b: number, l: number, r: number) =>
    pave(k, [at(a, l), at(a, r), at(b, r), at(b, l)], 0.001, 'marking:#d2b35e')
  for (const v of [-2.7, -2.55]) mark(from, to, v - 0.03, v + 0.03)
  mark(from - 0.06, from, -2.76, -2.49)
  mark(to, to + 0.06, -2.76, -2.49)
}

export default {
  *paint(k) {
    yellow(k, north, 6.95, 23.78)
    yellow(k, south, 4.72, 20.12)
    yield
    const [, line, , height] = plan.walls[0]
    boardFence(k, line, height, '#48453f')
    yield
    for (const [i, [[x, z], width, high, tint]] of shrubs.entries()) {
      rigid(k, k.ground(x, z), () =>
        leafyShrub(k, [x, -0.03, z], width, high, foliage(tint), {
          seed: i * 0.83,
          sides: 8,
          cards: Math.round(30 * width * high),
        })
      )
      yield
    }
  },
} satisfies Place

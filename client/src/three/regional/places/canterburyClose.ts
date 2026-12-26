import type { Kit } from '../../kit'
import type { Place } from '../placePainters'
import { gardenWall, pave } from '../placeParts'
import plan, { at } from './plans/canterburyClose'

// The 2012 view predates the height survey. Estimate the lengths and
// paint only this approach. The service turning and gate paths stay clear.
function lines(k: Kit) {
  const yellow = 'marking:#d7b653',
    white = 'marking:#e3e0d6'
  const mark = (a: number, b: number, l: number, r: number, tint: string) =>
    pave(k, [at(a, l), at(a, r), at(b, r), at(b, l)], 0.001, tint)

  for (const side of [-1, 1]) {
    const end = side < 0 ? 19.86 : 30.4
    for (const d of [1.955, 2.09]) {
      const r = side * d
      mark(5.35, end, r - 0.03, r + 0.03, yellow)
    }
    mark(end, end + 0.06, side * 1.88, side * 2.17, yellow)
  }

  // Leave the narrow bay empty. The lamp stands on the verge behind it.
  for (let i = 0; i < 6; i++) {
    const a = 20.55 + i * 1.2
    mark(a, a + 0.6, -0.61, -0.54, white)
  }
  for (const a of [20.25, 27.38]) {
    mark(a, a + 0.07, -2.34, -1.74, white)
    mark(a, a + 0.07, -1.14, -0.54, white)
  }
}

export default {
  *paint(k) {
    lines(k)
    yield
    for (const [, edge, depth, height] of plan.walls) {
      gardenWall(k, edge, height - 0.06, 'stock:#fff0d4', 'stone:#cfc3a8', depth - 0.06)
      yield
    }
  },
} satisfies Place

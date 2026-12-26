import { rigid, type Kit } from '../kit'
import { foliage, leafyShrub } from '../plants'
import { shrubWidth, type Fence } from './catharineFences'
import { boardFence } from './placeParts'

// Planting and fences in the back gardens of Sedgwick Street and Catharine Street.

const greens = ['#5d7f45', '#6b8748', '#4f6f3c', '#77904f', '#587a4c']
export function* paintGardens(k: Kit, shrubs: [x: number, z: number, high: number][], fences: Fence[] = []) {
  for (const [i, [x, z, high]] of shrubs.entries()) {
    rigid(k, k.ground(x, z), () =>
      leafyShrub(k, [x, -0.05, z], shrubWidth(high), high, foliage(greens[(i * 3) % greens.length]), {
        seed: (x * 7 + z * 3) % 6,
        size: 0.5,
        cards: Math.round(40 * high),
      })
    )
    if (i % 6 === 5) yield
  }
  yield
  for (const [, line] of fences) boardFence(k, line, 1.75, '#7d6d55')
}

import { rigid, type Kit } from '../kit'
import { foliage, leafyShrub } from '../plants'

const greens = ['#5d7f45', '#6f8a45', '#4f7038', '#7f9061', '#587a4c', '#8c9a55']

/**
 * Shrubs of back gardens which nobody enters, at the places and heights of the 2019 survey.
 * Their leaves are large, so that one costs a tenth of a shrub beside a path.
 */
export function* surveyShrubs(k: Kit, list: [x: number, z: number, high: number][]) {
  for (const [i, [x, z, high]] of list.entries()) {
    const wide = Math.min(high * 0.95, 3.2) * (0.9 + ((i * 7) % 5) * 0.06)
    rigid(k, k.ground(x, z), () =>
      leafyShrub(k, [x, -0.05, z], wide, high, foliage(greens[(i * 5 + (i >> 1)) % 6]), {
        seed: (x * 7 + z * 3) % 6,
        size: 0.55,
        cards: 70 + Math.round(high * 12),
      })
    )
    yield
  }
}

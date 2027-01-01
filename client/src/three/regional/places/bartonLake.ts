import type { Place } from '../placePainters'
import { along } from '../placeParts'
import { paintYard } from '../yardParts'
import { courts, leaves } from './plans/bartonLake'

export default {
  *paint(k) {
    yield* paintYard(k, courts)
    const iron = 'enamel:#30302d'
    for (const line of leaves) {
      along(k, line, 4, (length) => {
        k.box(-length / 2, 0.585, 0, 0.111, 1.272, 0.111, iron)
        k.ball(-length / 2, 1.28, 0, 0.062, 0.063, 0.062, iron)
        k.box(length / 2, 0.577, 0, 0.056, 1.032, 0.054, iron)
        for (const y of [0.146, 0.876, 1.036]) k.box(0, y, 0, length, 0.046, 0.041, iron)
        const n = Math.round(length / 0.157)
        for (let i = 1; i < n; i++) {
          const x = length * (i / n - 0.5)
          k.box(x, 0.586, 0, 0.023, 1.014, 0.023, iron)
          k.cyl(x, 1.122, 0, 0.004, 0.032, 0.096, iron, 4)
        }
      })
      yield
    }
  },
} satisfies Place

import type { Place } from '../placePainters'
import { hedge, shrub } from '../placeParts'
import { at, hedges, shrubs } from './plans/churchStreetGardens'

export default {
  *paint(k) {
    for (const [, line, depth, height] of hedges) {
      hedge(k, line, height, depth, height > 1.18 ? '#4f733f' : '#66864b')
      yield
    }
    for (const [u, v, size, tint] of shrubs) {
      shrub(k, ...at(u, v), size, tint)
      yield
    }
  },
} satisfies Place

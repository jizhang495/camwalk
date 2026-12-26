import type { Place } from '../placePainters'
import { hedge } from '../placeParts'
import plan from './plans/marinerBend'

export default {
  *paint(k) {
    for (const [name, line, depth, height] of plan.walls) {
      hedge(k, line, height, depth, name === 'drive' ? '#4f713e' : '#68844a')
      yield
    }
  },
} satisfies Place

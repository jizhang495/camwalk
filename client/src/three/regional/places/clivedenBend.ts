import type { Place } from '../placePainters'
import { hedge } from '../placeParts'
import plan from './plans/clivedenBend'

export default {
  *paint(k) {
    for (const [name, line, depth, height] of plan.walls) {
      const tint = name === 'court' ? '#536b38' : name === 'side' ? '#476637' : '#59783c'
      hedge(k, line, height, depth, tint)
      yield
    }
  },
} satisfies Place

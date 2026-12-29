import type { Place } from '../placePainters'
import { hedge } from '../placeParts'
import plan from './plans/frenchRoad'

export default {
  paint(k) {
    for (const [, line, depth, height] of plan.walls) hedge(k, line, height, depth, '#537235')
  },
} satisfies Place

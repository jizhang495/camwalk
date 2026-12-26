import type { Place } from '../placePainters'
import { hedge } from '../placeParts'
import { thicket } from '../ruralParts'
import { bank, hedges } from './plans/huntingdonGardens'

export default {
  *paint(k) {
    for (const [line, depth, height, tint] of hedges) {
      hedge(k, line, height, depth, tint)
      yield
    }
    thicket(k, bank.line, bank.depth, bank.height, {
      core: ['#53713e', '#516d3c'],
      tints: ['#91a96f', '#809d60', '#749557'],
      rough: 0.1,
      sprays: 3.5,
      size: 0.39,
    })
  },
} satisfies Place

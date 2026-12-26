import type { Kit } from '../../kit'
import { yaw } from '../napierPlan'
import { darwin } from '../newmarketNorthPlan'
import type { Place } from '../placePainters'
import { paintYard, stand } from '../yardParts'
import { planters, yard } from './plans/darwinHouse'

export default {
  *paint(k: Kit) {
    yield* paintYard(k, yard)
    // Long grey planters with clipped bushes, and the steel rail beside them.
    for (const p of planters)
      stand(k, p, yaw(darwin), () => {
        k.box(0, 0.33, 0, 1.25, 0.68, 0.6, '#85898a')
        k.box(0, 0.66, 0, 1.13, 0.03, 0.48, '#4a3f35')
        for (const x of [-0.3, 0.3]) k.ball(x, 0.98, 0, 0.36, 0.4, 0.33, 'foliage:#5d7f3f')
        k.box(0, 1.02, 0.5, 1.42, 0.045, 0.05, '#7d868b')
        k.box(0, 0.12, 0.5, 1.42, 0.03, 0.03, '#7d868b')
        for (let i = 0; i < 10; i++) k.box((i - 4.5) * 0.142, 0.56, 0.5, 0.016, 0.9, 0.016, '#7d868b')
        k.box(-0.7, 0.52, 0.5, 0.05, 1.05, 0.05, '#6d767b')
      })
  },
} satisfies Place

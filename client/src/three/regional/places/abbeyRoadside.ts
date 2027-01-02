import { rigid, terrain } from '../../kit'
import { foliage, leafyShrub } from '../../plants'
import { busStop } from '../madingleyFurniture'
import type { Place } from '../placePainters'
import { paintYard, stand, stripe, yellow } from '../yardParts'
import { offset } from '../yardPlan'
import { bay, bushes, marker, stop, yard } from './plans/abbeyRoadside'

export default {
  *paint(k) {
    yield* paintYard(k, yard)
    // Small concrete utility marker against the first timber fence.
    stand(k, marker, -0.25, () => {
      k.box(0, 0.27, 0, 0.1, 0.68, 0.11, 'stone:#aaa598')
      k.box(0, 0.5, 0.043, 0.19, 0.26, 0.088, 'stone:#b5ab95')
      k.box(0, 0.5, 0.09, 0.149, 0.2, 0.009, 'metal:#dad7ce')
    })
    for (const [
      i,
      {
        centre: [x, z],
        wide,
        high,
        tint,
      },
    ] of bushes.entries()) {
      rigid(k, k.ground(x, z), () =>
        leafyShrub(k, [x, 0, z], wide, high, foliage(tint), {
          seed: 115 + i,
          sides: 10,
          cards: Math.round(wide * high * 59),
          size: high > 3 ? 0.43 : 0.37,
        })
      )
      yield
    }

    // Ditton Walk eastbound. The simplified through road keeps its kerb.
    // Fit the photographed clearway to the nearside of the modelled lane.
    terrain(k, () => busStop(k, ...stop, -Math.PI / 2 - Math.atan2(17.1, 52.9)))
    stripe(k, bay, [13, 48], -3.83, { finish: yellow, wide: 0.22 })
    stripe(k, bay, [13, 48], -1.49, { finish: yellow, dash: 1, gap: 1 })
    for (const s of [13, 48]) {
      stripe(k, [offset(bay, s, -3.89), offset(bay, s, -1.45)], [0, 2.44], 0, {
        finish: yellow,
        dash: 0.47,
        gap: 0.49,
      })
    }
  },
} satisfies Place

import { absolute, rigid } from '../../kit'
import { leafCard } from '../../plants'
import { clippedHedge } from '../clippedHedge'
import { serviceWire, timberPole } from '../kerbPosts'
import type { Place } from '../placePainters'
import { paintYard, stand } from '../yardParts'
import { clipped, gable, gardens, kerbYaw, pole, stops } from './plans/cotonRoadSouth'

export default {
  *paint(k) {
    yield* paintYard(k, gardens)
    for (const { line, height, depth, tint } of clipped) {
      clippedHedge(k, line, height, depth, tint)
      yield
    }
    for (const { at, width, depth, height } of stops) {
      stand(k, at, kerbYaw, () => {
        k.box(0, 0.041 + height / 2, 0, width, height + 0.078, depth, 'wood:#655240')
        k.box(0, 0.08 + height, 0, width, 0.014, depth, 'wood:#928673')
      })
    }
    yield

    rigid(k, k.ground(...pole.at), () =>
      k.at(pole.at[0], 0, pole.at[1], kerbYaw, () => timberPole(k, 1, pole.height))
    )
    absolute(k, () => {
      for (const end of pole.ends) serviceWire(k, pole, end, k.ground(...end) + 5.269)
    })

    // A narrow fan of ivy follows the front of the projecting gable.
    // Stop at the left reveal of the first-floor casement.
    const [x, z] = gable(-1.325, -1.076)
    rigid(k, k.ground(x, z), () =>
      k.at(x, 0, z, Math.atan2(2.1, -8.5), () => {
        for (let i = 0; i < 3; i++) {
          const root = 0.285 + 0.283 * i
          k.rod(root, 0.189, 0.075, root - 0.074, 4.467, 0.092, 0.047, '#493c2b', 5)
          k.rod(root - 0.074, 4.467, 0.092, 1.419 + i * 0.206, 6.261, 0.094, 0.029, '#493c2b', 5)
          for (let j = 0; j < 19; j++) {
            const y = 1.893 + 0.258 * j
            const x = root + 0.097 * Math.cos(1.631 * j + i) + 0.636 * Math.max(y - 4.562, 0)
            leafCard(
              k,
              (u, v) => [x + u * 0.342, y + v * 0.496, 0.091 + u * 0.05 + 0.029 * i],
              i === 0 ? '#698634' : '#516a2c'
            )
          }
        }
      })
    )
  },
} satisfies Place

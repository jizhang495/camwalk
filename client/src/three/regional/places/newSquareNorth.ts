import { streetPlate } from '../emmanuelRoadParts'
import { rigid } from '../../kit'
import { dim } from '../homeFinish'
import { leaves, piers, plates, yard } from '../newSquareWalls'
import type { Place } from '../placePainters'
import { paintYard } from '../yardParts'

// The photographs stand in newSquareWalls.ts.
const place: Place = {
  *paint(k) {
    yield* paintYard(k, yard)
    for (const { at, yaw, w, high, ball, tint } of piers)
      rigid(k, k.ground(...at), () =>
        k.at(at[0], 0, at[1], yaw, () => {
          k.box(0, high / 2 - 0.1, 0, w, high + 0.1, w, tint)
          k.box(0, high - 0.02, 0, w + 0.08, 0.08, w + 0.08, 'stone:#c3bbab')
          if (!ball) return k.box(0, high + 0.04, 0, w - 0.04, 0.06, w - 0.04, 'stone:#c3bbab')
          k.cyl(0, high + 0.07, 0, 0.07, 0.13, 0.12, 'stone:#c3bbab', 12)
          k.ball(0, high + 0.27, 0, 0.17, 0.17, 0.17, 'stone:#c3bbab')
        })
      )
    yield
    for (const { at, yaw, w, high, kind, tint, bow = 0 } of leaves)
      rigid(k, k.ground(...at), () =>
        k.at(at[0], 0, at[1], yaw, () => {
          if (kind === 'iron') {
            for (const y of [0.14, high - 0.12]) k.box(0, y, 0, w, 0.03, 0.03, 'enamel:' + tint)
            const n = Math.round(w / 0.115)
            for (let i = 0; i <= n; i++)
              k.box((i / n - 0.5) * w, high / 2 + 0.03, 0, i % n ? 0.016 : 0.035, high - 0.04, 0.02, 'enamel:' + tint)
            return
          }
          const n = Math.round(w / 0.15)
          for (let i = 0; i < n; i++) {
            const x = ((i + 0.5) / n - 0.5) * w,
              top = high + bow * (1 - (2 * x / w) ** 2)
            // No two boards weather alike.
            k.box(x, top / 2 + 0.03, 0, w / n - 0.006, top - 0.06, 0.035, 'matte:' + dim(tint, [1, 0.91, 1.05, 0.96][i % 4]))
          }
          // The ledges are on the garden side of a gate that is shut, above a stone threshold.
          for (const y of [0.35, high - 0.3])
            k.box(0, y, bow ? 0 : -0.025, w - 0.04, 0.12, 0.06, 'matte:' + tint)
          if (!bow) k.box(0, -0.045, 0, w, 0.15, 0.5, 'stone:#a39c90')
        })
      )
    yield
    const { square, willow } = plates
    rigid(k, k.ground(...square.at), () =>
      k.at(square.at[0], 0, square.at[1], square.yaw, () => {
        for (const s of [-1, 1]) k.box(s * 0.5, 0.4, -0.02, 0.06, 0.9, 0.05, 'enamel:#1f2224')
        streetPlate(k, 0, 0.72, 1.24, 'New Square', 0.012)
      })
    )
    rigid(k, k.ground(...willow.at), () =>
      k.at(willow.at[0], 0, willow.at[1], willow.yaw, () => streetPlate(k, 0, 1.18, 1.05, 'Willow Walk', 0.012))
    )
  },
}
export default place

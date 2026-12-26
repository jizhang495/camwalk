import { rigid } from '../../kit'
import { laneGates, laneWalls } from '../dollsClosePlan'
import { beds, besideWalk, spiky, yard } from '../dollsCloseYard'
import { gardenWall } from '../placeParts'
import type { Place } from '../placePainters'
import { paintYard } from '../yardParts'

// Sources stand in dollsClosePlan.ts and dollsCloseYard.ts. The brick walls of the lane
// are in the photograph of the arch. Their gates are estimates.
const place: Place = {
  *paint(k) {
    yield* paintYard(k, yard)
    for (const { line, high, tone } of laneWalls) {
      gardenWall(k, line, high, tone ? 'stock:#a5aba2' : 'stock:#b6bcb0', 'stock:#939a90', 0.22)
      yield
    }
    // Stone edging of the beds, and a sword-leaved plant in the first.
    for (const [a, b] of beds) {
      const [x, z] = besideWalk((a + b) / 2, -2.46)
      rigid(k, k.ground(x, z), () =>
        k.at(x, 0, z, 0.0743, () => {
          for (const s of [-1, 1]) {
            k.box(0, 0.03, s * 0.43, b - a, 0.12, 0.08, 'stone:#b9b4a8')
            k.box((s * (b - a)) / 2, 0.03, 0, 0.08, 0.12, 0.94, 'stone:#b9b4a8')
          }
        })
      )
    }
    rigid(k, k.ground(...spiky), () =>
      k.at(spiky[0], 0, spiky[1], 0.0743, () => {
        for (let i = 0; i < 26; i++) {
          const t = i * 2.4,
            lean = 0.16 + (i % 5) * 0.11,
            high = 0.72 + (i % 4) * 0.1,
            u = Math.cos(t) * lean,
            v = Math.sin(t) * lean * 0.6
          k.rod(u * 0.2, 0.04, v * 0.2, u, high, v, 0.02, i % 3 ? '#5f7a52' : '#74895a', 3)
        }
      })
    )
    yield
    for (const { at, yaw, w, high, tint } of laneGates)
      rigid(k, k.ground(...at), () =>
        k.at(at[0], 0, at[1], yaw, () => {
          const n = Math.round(w / 0.15)
          for (let i = 0; i < n; i++)
            k.box(
              ((i + 0.5) / n - 0.5) * w,
              high / 2 + 0.03,
              0,
              w / n - 0.007,
              high - 0.06,
              0.035,
              'matte:' + tint
            )
          for (const y of [0.35, high - 0.3]) k.box(0, y, 0, w - 0.03, 0.12, 0.065, 'matte:' + tint)
          for (const s of [-1, 1]) k.box((s * (w + 0.1)) / 2, high / 2, 0, 0.1, high + 0.12, 0.12, '#4b463e')
        })
      )
  },
}
export default place

import { rigid } from '../../kit'
import { laneGates, laneWalls } from '../dollsClosePlan'
import { yard } from '../dollsCloseYard'
import { gardenWall } from '../placeParts'
import type { Place } from '../placePainters'
import { paintYard } from '../yardParts'

// Sources stand in dollsClosePlan.ts and dollsCloseYard.ts. The brick walls of the lane
// are in the photograph of the arch. Their gates are estimates.
const place: Place = {
  *paint(k) {
    yield* paintYard(k, yard)
    for (const { line, high, tone } of laneWalls) {
      gardenWall(k, line, high, tone ? 'stock:#a2977f' : 'stock:#b5aa90', 'stock:#8f8570', 0.22)
      yield
    }
    for (const { at, yaw, w, high, tint } of laneGates)
      rigid(k, k.ground(...at), () =>
        k.at(at[0], 0, at[1], yaw, () => {
          const n = Math.round(w / 0.15)
          for (let i = 0; i < n; i++) k.box(((i + 0.5) / n - 0.5) * w, high / 2 + 0.03, 0, w / n - 0.007, high - 0.06, 0.035, 'matte:' + tint)
          for (const y of [0.35, high - 0.3]) k.box(0, y, 0, w - 0.03, 0.12, 0.065, 'matte:' + tint)
          for (const s of [-1, 1]) k.box((s * (w + 0.1)) / 2, high / 2, 0, 0.1, high + 0.12, 0.12, '#4b463e')
        })
      )
  },
}
export default place

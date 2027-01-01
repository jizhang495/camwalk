import { rigid } from '../../kit'
import type { Place } from '../placePainters'
import { paintYard } from '../yardParts'
import { at, rails, yard, yaw } from './plans/barnwellScout'

export default {
  *paint(k) {
    const timber = 'plank:#b2875f'
    const steel = 'metal:#b9b9ae'
    for (const [a, b, n] of rails) {
      const [x, z] = at((a + b) / 2, 2.73)
      const w = b - a
      rigid(k, k.ground(x, z), () =>
        k.at(x, 0, z, yaw, () => {
          k.box(0, 0.548, 0, w + 0.23, 0.109, 0.105, timber, 0.67)
          for (let i = 0; i <= n; i++) {
            const u = w * (i / n - 0.5)
            k.box(u, 0.203, 0, 0.09, 0.673, 0.092, timber)
            k.box(u, 0.517, 0, 0.105, 0.105, 0.102, steel)
            k.box(u, 0.554, 0, 0.11, 0.119, 0.117, steel, 0.67)
            k.box(u, 0.431, 0.055, 0.095, 0.153, 0.017, steel)
          }
        })
      )
    }
    yield* paintYard(k, yard)
  },
} satisfies Place

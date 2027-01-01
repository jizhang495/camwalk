import { rigid } from '../../kit'
import type { Place } from '../placePainters'
import { paintYard, stand } from '../yardParts'
import { hoods, northYaw, plateWidth, plates, steps, terrace, westYaw } from './plans/nuttersClose'

export default {
  *paint(k) {
    yield* paintYard(k, terrace)
    // A shallow, pale folded cap stands over the small porch slabs.
    // The posts under them are part of the house and its walking boundary.
    for (const { at, half, out } of hoods) {
      const slope = Math.atan(0.223 / half)
      rigid(k, k.ground(...at), () =>
        k.at(at[0], 0, at[1], northYaw, () => {
          for (const s of [-1, 1]) {
            k.box(
              (s * half) / 2,
              2.591,
              out / 2,
              half + 0.056,
              0.08,
              out + 0.039,
              'metal:#b7c3b4',
              0,
              0,
              -s * slope
            )
            k.box((s * half) / 2, 2.548, out + 0.028, half + 0.049, 0.118, 0.043, '#eceadf', 0, 0, -s * slope)
          }
          k.tri([-half, 2.456, out], [half, 2.456, out], [0, 2.681, out], '#e8e4d8')
        })
      )
    }
    yield
    for (const { at, yaw } of plates)
      stand(k, at, yaw, () => {
        for (const s of [-1, 1])
          k.box(s * (plateWidth / 2 - 0.024), 0.438, 0, 0.058, 0.987, 0.057, 'metal:#2b3129')
        k.box(0, 0.823, 0.013, plateWidth, 0.199, 0.047, '#21261f')
        k.sign(0, 0.823, 0.045, plateWidth - 0.071, 0.169, 'NUTTERS CLOSE', '#edeadf', '#2b2d27', 0, {
          height: 0.753,
          border: false,
        })
      })
    stand(k, steps, westYaw, () => {
      for (let i = 0; i < 3; i++)
        k.box(0, -0.016, 0.762 - i * 0.431, 1.269, 0.071 + 0.055 * i, 0.448, 'stone:#b7aa92')
    })
  },
} satisfies Place

import { rigid } from '../../kit'
import type { Place } from '../placePainters'
import { high, railings } from './plans/fairfaxAllotments'

const iron = 'enamel:#262729'

/** Flat-topped bars between two rails, with a stouter standard every 2.7 m. */
const place: Place = {
  *paint(k) {
    for (const [, line] of railings)
      for (let i = 1; i < line.length; i++) {
        const [a, b] = [line[i - 1], line[i]]
        const long = Math.hypot(b[0] - a[0], b[1] - a[1])
        const bays = Math.max(1, Math.round(long / 2.7))
        for (let n = 0; n < bays; n++) {
          const t = (n + 0.5) / bays,
            wide = long / bays
          const [x, z] = [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]
          rigid(k, k.ground(x, z), () =>
            k.at(x, 0, z, Math.atan2(a[1] - b[1], b[0] - a[0]), () => {
              for (const y of [0.16, high - 0.2]) k.box(0, y, 0, wide + 0.01, 0.045, 0.014, iron)
              const bars = Math.round(wide / 0.14)
              for (let j = 1; j < bars; j++)
                k.box((j / bars - 0.5) * wide, high / 2 + 0.02, 0, 0.018, high - 0.1, 0.018, iron)
              for (const s of n === bays - 1 ? [-1, 1] : [-1]) {
                k.box((s * wide) / 2, high / 2, 0, 0.045, high + 0.12, 0.045, iron)
                k.cyl((s * wide) / 2, high + 0.09, 0, 0.004, 0.034, 0.07, iron, 4)
              }
            })
          )
        }
        yield
      }
  },
}
export default place

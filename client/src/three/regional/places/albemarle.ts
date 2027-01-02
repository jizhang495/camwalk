import { rigid, type Kit } from '../../kit'
import { coat, panel, sheet } from '../homeFinish'
import type { Place } from '../placePainters'
import { along, alongParts, pave, shrub } from '../placeParts'
import { thicket } from '../ruralParts'
import { at, hedge, screens } from './plans/albemarle'

// Perforated garden screens of Albemarle Way. The brick returns and
// timber garden gates show on the 2024 brochure, the black engineering
// brick copings and short privet hedge on the 2026 listing.
const brick = coat('brick:#9a795d:#ac9277:.72')
const coping = 'brick:#524749'
function screen(k: Kit, w: number) {
  k.box(0, 0.815, 0, w, 1.848, 0.221, brick.tint)
  k.box(0, 1.765, 0, w, 0.079, 0.245, coping)
  panel(k, -w / 2, w / 2, -0.091, 1.726, 0.112, brick)
  // Staggered shadows in the open courses below the coping.
  const n = Math.round(w / 0.311)
  for (let i = 0; i < 12; i++) {
    const y = 0.365 + i * 0.095
    for (let j = 1; j < n; j++) {
      const x = (j / n - 0.5) * w + (i % 2 === 0 ? 0.068 : -0.068)
      sheet(k, x - 0.049, x + 0.049, y, y + 0.081, 0.117, (i + j) % 4 ? '#544437' : '#67533f')
      sheet(k, x - 0.049, x + 0.049, y, y + 0.016, 0.118, '#a58769')
    }
  }
}

export default {
  *paint(k) {
    for (const [a, b, c, d] of screens) {
      yield* alongParts(k, [b, c], 2.7, (w) => rigid(k, k.ground(0, 0), () => screen(k, w)))
      for (const pair of [
        [a, b],
        [d, c],
      ])
        along(k, pair, 7, (w) => {
          k.box(0, 0.81, 0, w, 1.836, 0.225, brick.tint)
          k.box(0, 1.765, 0, w, 0.079, 0.245, coping)
          const x = w * 0.106
          for (const sign of [-1, 1]) {
            k.box(x, 0.871, sign * 0.117, 0.86, 1.718, 0.036, 'weatheredOak:#79543e')
            k.box(x - 0.3, 0.814, sign * 0.144, 0.056, 0.11, 0.031, '#343638')
          }
        })
      yield
    }
    for (const [x, z] of [
      [-5.53, 2.81],
      [23.9, 2.82],
    ]) {
      pave(
        k,
        [at(x - 1.78, z - 0.045), at(x + 1.78, z - 0.045), at(x + 1.61, z + 0.553), at(x - 1.61, z + 0.553)],
        -0.008,
        'pavement:#b9ab95'
      )
    }
    thicket(k, hedge, 0.835, 1.18, { sprays: 3, rough: 0.058 })
    for (const [x, z, size] of [
      [-12.41, 3.69, 2.71],
      [-8.21, 4.29, 1.55],
      [-7.14, 4.46, 1.42],
      [1.28, 5.15, 1.72],
      [3.54, 4.79, 1.24],
      [28.34, 5.17, 1.68],
      [29.19, 4.78, 1.95],
      [29.68, 5.72, 1.73],
      [30.06, 5.29, 1.51],
    ])
      shrub(k, ...at(x, z), size, '#577338')
  },
} satisfies Place

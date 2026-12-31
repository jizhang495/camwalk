import { rigid } from '../../kit'
import { alongParts, gravelUV, pave, shrub } from '../placeParts'
import type { Place } from '../placePainters'
import { at, left, right } from './plans/chapelHouse'

export default {
  *paint(k) {
    const brick = 'gault:#8b7959'
    const coping = 'stone:#827459'
    for (const line of [left, right]) {
      yield* alongParts(k, line, 1.563, (w) => {
        k.box(0, 0.106, 0, w + 0.016, 0.615, 0.282, brick)
        k.box(0, 0.401, 0, w + 0.013, 0.092, 0.326, coping)
      })
      for (const [x, z] of line.filter((_, i) => (line === left ? i > 0 : i < 2))) {
        rigid(k, k.ground(x, z), () =>
          k.at(x, 0, z, Math.atan2(100.2, 14.9), () => {
            k.box(0, 0.261, 0, 0.438, 0.853, 0.448, brick)
            k.box(0, 0.647, 0, 0.514, 0.083, 0.514, coping)
            k.box(0, 0.705, 0, 0.394, 0.064, 0.391, coping)
            k.box(0, 0.753, 0, 0.288, 0.057, 0.288, coping)
          })
        )
      }
    }
    pave(k, [at(2.718, 0.131), at(4.026, 0.142), at(4.059, 2.761), at(2.695, 2.679)], 0.019, 'stone:#ab9d88')
    // Retain the unpaved strip beside the track.
    pave(
      k,
      [
        at(6.839, 0.282),
        at(7.257, -4.568),
        at(8.471, -9.697),
        at(9.805, -16.493),
        at(13.816, -16.966),
        at(12.594, -9.242),
        at(11.486, -2.579),
        at(10.674, 2.874),
        at(6.483, 2.736),
      ],
      0.016,
      'gravel:#8a7350',
      gravelUV
    )
    for (const [u, v, h] of [
      [1.079, 0.857, 0.877],
      [2.148, 0.884, 0.624],
      [4.659, 0.841, 0.821],
      [5.495, 1.151, 1.053],
      [6.889, 1.788, 0.718],
      [7.118, -0.221, 1.106],
      [6.966, -2.151, 0.89],
      [7.278, -5.366, 0.928],
      [7.149, -8.497, 1.293],
      [7.673, -10.093, 1.482],
      [8.086, -11.443, 1.355],
    ])
      shrub(k, ...at(u, v), h, '#73823d')
  },
} satisfies Place

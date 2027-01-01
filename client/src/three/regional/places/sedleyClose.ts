import { shrubs } from '../bramptonGarden'
import type { Place } from '../placePainters'
import { gravelUV, hedge, pave } from '../placeParts'
import { frameAt } from '../solidSpans'
import { bed, close, frontage, garage } from './plans/sedleyClose'

// No. 43. Join the side garage, 2.7 m behind the main wall,
// to the gravel frontage. Stop at the back of the pavement.
const side = frameAt([1121.7, 2312.7], Math.atan2(-8.4, 0.9))

export default {
  *paint(k) {
    pave(
      k,
      [
        close(0.56, 0.04),
        close(13.87, 0.04),
        close(13.87, 3.17),
        close(11.93, 4.31),
        close(10.88, 6.77),
        close(4.37, 6.66),
        close(2.62, 6.12),
        close(1.54, 5.07),
      ],
      -0.025,
      'gravel:#c5aa80',
      gravelUV
    )
    pave(
      k,
      [
        close(7.31, 0.02),
        close(13.98, 0.02),
        close(13.98, 3.62),
        close(12.04, 3.02),
        close(10.73, 1.63),
        close(7.81, 1.38),
      ],
      -0.011,
      'aggregate:#765738'
    )
    pave(
      k,
      [side(8.51, -2.69), side(12.94, -2.69), side(12.87, 7.94), side(8.51, 7.86)],
      -0.024,
      'aggregate:#cdb892'
    )
    yield* shrubs(k, bed, 44)
    yield
    pave(
      k,
      [garage(11.76, 0.18), garage(16.74, 0.18), garage(16.74, 7.84), garage(11.76, 7.77)],
      -0.024,
      'gravel:#bea886',
      gravelUV
    )
    hedge(k, frontage, 0.97, 0.59, '#4c642e')
  },
} satisfies Place

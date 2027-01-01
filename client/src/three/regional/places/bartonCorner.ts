import { rigid } from '../../kit'
import { collegeHouse, gable } from '../bartonCornerParts'
import type { Place } from '../placePainters'
import { gravelUV, pave, shrub } from '../placeParts'
import { close, corner } from './plans/bartonCorner'

export default {
  homes: { w175664020: collegeHouse },
  *paint(k) {
    const at = close.at
    // Edge the drive and walk with low planting under the existing
    // tree at the south corner. The loop's footway stays clear.
    pave(
      k,
      [at(8.7, 0), at(13.63, 0), at(13.67, 4.44), at(9.07, 7.94), at(8.7, 6.01)],
      -0.028,
      'looseGravel:#c5b594',
      gravelUV
    )
    for (const [left, right] of [
      [-0.7, 3.76],
      [5.58, 8.96],
    ]) {
      pave(
        k,
        [at(left, 0), at(right, 0), at(right, 0.91), at((left + right) / 2, 1.11), at(left, 0.89)],
        -0.021,
        'soil:#65503f'
      )
    }
    for (const [u, h] of [
      [0.26, 0.43],
      [1.04, 0.34],
      [3.39, 0.48],
      [6.06, 0.29],
      [7.91, 0.36],
      [8.46, 0.49],
    ]) {
      const [x, z] = at(u, 0.57)
      shrub(k, x, z, h, u < 4 ? '#526039' : '#5c6535')
    }
    yield
    gable(k)
    // The street plate and number sit together on the black fence.
    const [x, z] = corner.at(-10.56, 6.19)
    rigid(k, k.ground(x, z), () =>
      k.at(x, 0, z, corner.yaw(0), () => {
        k.box(0, 1.053, 0, 1.61, 0.226, 0.055, '#d4d1c7')
        k.sign(0, 1.053, 0.035, 1.586, 0.218, 'BARTON CLOSE', '#edeae2', '#21252a', 0, { height: 0.76 })
        k.sign(1.031, 0.965, 0.015, 0.237, 0.15, '38', 'transparent', '#d6cbb9', 0, {
          height: 0.91,
          border: false,
        })
      })
    )
  },
} satisfies Place

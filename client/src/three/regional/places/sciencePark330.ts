import type { Place } from '../placePainters'
import { pave, shrub } from '../placeParts'
import { front330 } from './plans/sciencePark330'

export default {
  *paint(k) {
    k.at(...front330, () => {
      pave(
        k,
        [
          [-4.936, 7.376],
          [-2.608, 8.837],
          [2.584, 0.912],
          [2.481, -0.116],
          [18.559, -0.116],
          [17.612, 4.018],
          [12.673, 8.594],
          [11.503, 13.069],
          [9.967, 18.685],
          [4.227, 22.115],
          [2.833, 22.598],
        ],
        0.038,
        'flags:#b2afa9'
      )
      pave(
        k,
        [
          [4.258, 22.192],
          [9.837, 18.943],
          [8.103, 24.718],
          [4.985, 25.417],
        ],
        0.025,
        'aggregate:#6f5d4e'
      )
      pave(
        k,
        [
          [13.12, 8.453],
          [17.839, 4.216],
          [18.834, 7.871],
        ],
        0.025,
        'aggregate:#705642'
      )
      for (let j = 0; j < 9; j++) {
        shrub(k, 5.694 + j * 0.32, 23.97 - j * 0.334, 0.414 + 0.066 * Math.sin(j), '#899256')
        shrub(k, 15.887 + j * 0.258, 7.593 - j * 0.185, 0.351 + 0.083 * Math.cos(j), '#8f8d5d')
      }
    })
    yield
  },
} satisfies Place

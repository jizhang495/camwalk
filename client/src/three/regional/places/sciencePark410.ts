import { rigid } from '../../kit'
import { clippedHedge } from '../clippedHedge'
import type { Place } from '../placePainters'
import { pave } from '../placeParts'
import { edge, light, office410, stair } from './plans/sciencePark410'

export default {
  *paint(k) {
    k.at(...office410, () => {
      // Aprons only. Both existing paths continue all the way to the doors.
      pave(
        k,
        [
          [-0.197, -0.034],
          [6.823, -0.034],
          [6.803, 1.478],
          [3.632, 2.222],
          [0.018, 2.217],
        ],
        0.037,
        'flags:#b5b0a7'
      )
      pave(
        k,
        [
          [8.208, -0.035],
          [10.376, -0.035],
          [11.011, 1.539],
          [8.919, 2.216],
        ],
        0.034,
        'flags:#b5b0a7'
      )
      k.at(stair[0], 0, stair[1], stair[2], () => {
        pave(
          k,
          [
            [-2.024, -0.997],
            [1.67, -0.997],
            [1.661, 1.483],
            [-2.021, 1.48],
          ],
          0.022,
          'aggregate:#a29385'
        )
      })
      clippedHedge(k, edge, 1.729, 0.871, '#96a941')
      const [x, z] = light
      rigid(k, k.ground(x, z), () => {
        k.cyl(x, 3.094, z, 0.042, 0.084, 6.384, 'metal:#363b3e', 7)
        k.cyl(x, 6.239, z, 0.237, 0.124, 0.213, 'light:#f0e1c5', 8)
        k.cyl(x, 6.382, z, 0.064, 0.274, 0.123, 'metal:#515659', 8)
      })
    })
    yield
  },
} satisfies Place

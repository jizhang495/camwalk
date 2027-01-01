import type { Place } from '../placePainters'
import { pave, shrub } from '../placeParts'

// REACH Ely, Newnham p.5. The glazed vestibule sits on a flush apron off
// the drive. Keep the approach clear of the established memorial planting.
export default {
  *paint(k) {
    pave(
      k,
      [
        [-646.53, 834.44],
        [-644.69, 834.71],
        [-642.3, 834.79],
        [-641.35, 835.2],
        [-641.21, 837.03],
        [-643.77, 837.66],
        [-643.77, 845.92],
        [-646.51, 846.52],
      ],
      0.018,
      'aggregate:#b3a797'
    )
    yield
    pave(
      k,
      [
        [-625.71, 846.3],
        [-624.14, 846.19],
        [-623.28, 847.04],
        [-623.43, 854.88],
        [-622.59, 856.42],
        [-620.34, 857.72],
        [-632.27, 858.42],
        [-633.23, 857.54],
        [-631.72, 856.01],
        [-625.92, 856.01],
      ],
      0.019,
      'aggregate:#988f87'
    )
    for (const [x, z, size] of [
      [-622.4, 847.03, 0.79],
      [-622.13, 848.09, 0.87],
      [-622.66, 848.98, 0.73],
    ]) {
      shrub(k, x, z, size, '#65713d')
      yield
    }
  },
} satisfies Place

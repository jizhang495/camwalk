import { rigid } from '../../kit'
import { leafyShrub, foliage } from '../../plants'
import { pave } from '../placeParts'
import type { Place } from '../placePainters'
import { plot } from '../yardPlan'
import { clinic, pots, postZ } from './plans/cosmexClinic'

export default {
  paint(k) {
    const p = clinic.at
    pave(k, plot(p(12.964, -5.688), clinic.yaw, 6.379, 2.934), 0.012, 'flags:#b3ac98')
    // Follow the drive on w32861783 to the point where it turns
    // through the arch. Leave its own dark surface and junction intact.
    pave(
      k,
      [
        p(4.815, -4.168),
        p(9.771, -4.168),
        p(9.771, -4.221),
        p(16.157, -4.221),
        p(16.157, -4.243),
        p(22.191, -4.243),
        p(22.191, -1.337),
        p(7.182, 1.69),
        p(4.815, 1.664),
      ],
      0.011,
      'herringbone:#b3a47a'
    )
    for (const [i, x] of pots.entries()) {
      const [a, b] = p(x, postZ)
      rigid(k, k.ground(a, b), () =>
        k.at(a, 0, b, clinic.yaw, () => {
          const box = 'metal:#2f3032'
          k.box(0, 0.378, 0, 0.468, 0.83, 0.448, box)
          k.box(0, 0.786, 0, 0.497, 0.046, 0.476, box)
          k.box(0, 0.812, 0, 0.428, 0.021, 0.406, '#504633')
          for (const side of [-1, 1])
            k.rod(0.116 * side, 0.779, -0.078, 0.041 * side, 2.498, -0.078, 0.013, box, 5)
          k.box(0, 2.489, -0.078, 0.168, 0.026, 0.055, box)
          k.rod(0, 0.776, 0.027, 0.029, 1.283, 0.017, 0.019, '#715239', 5)
          leafyShrub(k, [0.024, 1.013, 0.018], 0.466, 0.531, foliage(i ? '#415332' : '#405935'), {
            seed: 4 + i,
          })
        })
      )
    }
  },
} satisfies Place

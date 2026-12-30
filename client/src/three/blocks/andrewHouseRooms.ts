import type { Kit } from '../kit'
import { adviceDesk, brochures } from './andrewDisplays'
import { counter, lining } from './displayJoinery'

const chalk = '#f3efe9'
const red = '#c82429'

export function santanderHall(k: Kit, w: number) {
  lining(k, w, 2.848, 5.376, '#e5e5e1', '#a39c94')
  // A pair of service positions under a deep red ribbon and downlights.
  k.box(0.812, 1.149, -5.279, 6.233, 2.298, 0.082, '#c1a68a')
  k.box(0.812, 2.37, -4.679, 6.245, 0.417, 1.289, red)
  for (const x of [-0.574, 2.252]) {
    k.cyl(x, 2.157, -4.434, 0.117, 0.117, 0.018, '!#fff6e2', 10)
    k.at(x, 0, -3.893, 0, () => counter(k, 2.267, chalk, '#a8a299'))
    k.box(x, 0.708, -3.565, 2.059, 0.048, 0.011, red)
  }
  k.at(-3.629, 0, -3.286, 0.474, () => adviceDesk(k, chalk, red))
  k.at(4.504, 0, -2.116, -0.53, () => brochures(k, red, '#be9277'))
  for (const [i, colour] of [red, '#635d59', red].entries()) {
    const x = -1.619 + i * 0.827
    k.cyl(x, 0.22, -1.42, 0.364, 0.354, 0.44, colour, 12)
    k.cyl(x, 0.45, -1.42, 0.373, 0.373, 0.049, colour, 12)
  }
}

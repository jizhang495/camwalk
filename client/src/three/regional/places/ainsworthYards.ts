import { rigid } from '../../kit'
import type { Place } from '../placePainters'
import { lampColumn, pave } from '../placeParts'
import { paintYard } from '../yardParts'
import { lamp, stack, wedge, yard } from './plans/ainsworthYards'

const black = 'enamel:#26292b'

// The yards of 72A and the garden of Chancellors Court. The plan names the sources.
export default {
  *paint(k) {
    yield* paintYard(k, yard)
    pave(k, wedge, -0.0115, 'herringbone:#cfc3b8')
    lampColumn(k, lamp[0], lamp[1], -Math.PI / 2, 5)
    // Pallets under a grey sheet
    const [x, z] = stack.at,
      [w, d, high] = stack.size
    rigid(k, k.ground(x, z), () =>
      k.at(x, 0, z, stack.yaw, () => {
        for (let i = 0; i < 5; i++) {
          const v = (i - 2) * (d / 5),
            top = high - ((i * 3) % 4) * 0.12
          k.box(0, 0.08, v, w - 0.1, 0.14, d / 5 - 0.12, 'matte:#8f7c62')
          k.box(
            0,
            0.15 + (top - 0.15) / 2,
            v,
            w,
            top - 0.15,
            d / 5 - 0.05,
            i % 2 ? 'matte:#6f7a80' : 'matte:#7b858a'
          )
        }
      })
    )
    yield
    // Black pipes on the end wall of 80, which faces the gate. X runs from its garden end to the street.
    rigid(k, k.ground(1685, 231.2), () =>
      k.at(1689.3, 0, 232.3, Math.PI - 0.1055, () => {
        k.rod(1.35, 0.1, 0.08, 1.35, 5.1, 0.08, 0.055, black)
        k.rod(1.35, 5.1, 0.08, 0.95, 5.25, 0.08, 0.045, black)
        k.rod(8.2, 3.85, 0.09, 1.35, 2.5, 0.09, 0.055, black)
        k.rod(5.2, 2.85, 0.08, 1.4, 2.1, 0.08, 0.035, black)
        for (const y of [1, 2.8, 4.6]) k.box(1.35, y, 0.05, 0.17, 0.05, 0.1, black)
        for (const t of [0.12, 0.4, 0.68, 0.93])
          k.box(8.2 - 6.85 * t, 3.85 - 1.35 * t, 0.05, 0.05, 0.16, 0.1, black)
      })
    )
  },
} satisfies Place

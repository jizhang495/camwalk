import { rigid } from '../../kit'
import type { Place } from '../placePainters'
import { cycleStand, gardenWall, pave } from '../placeParts'
import { paintYard, stripe } from '../yardParts'
import { at, enclosure, stands, yard } from './plans/arburySurgery'

export default {
  *paint(k) {
    const dark = 'asphalt:#a9a198'
    pave(
      k,
      [
        at(-3.785, -1.671),
        at(1.474, -4.851),
        at(25.323, -4.566),
        at(25.437, 3.225),
        at(33.831, 3.412),
        at(33.821, 9.627),
        at(23.163, 9.624),
        at(23.161, 0.957),
        at(20.07, 0.957),
        at(20.057, 3.681),
        at(18.568, 3.665),
        at(18.557, 0.051),
        at(0.075, 0.045),
        at(0.06, 0.927),
        at(-3.78, 0.932),
      ],
      -0.017,
      dark
    )
    pave(
      k,
      [at(6.955, -0.183), at(10.167, -0.186), at(10.177, -4.274), at(6.967, -4.274)],
      -0.012,
      'flags:#c6b9a9'
    )
    for (const [a, b] of [
      [-2.395, 6.968],
      [10.177, 18.15],
    ]) {
      pave(k, [at(a, -0.015), at(b, -0.015), at(b, -2.101), at(a, -2.069)], -0.009, 'aggregate:#d2bb94')
    }
    yield
    gardenWall(k, enclosure, 1.598, 'stock:#d9b58c:#bba383:0.852', 'honedStone:#c6b399')
    for (const {
      point: [x, z],
      yaw,
    } of stands)
      rigid(k, k.ground(x, z), () => k.at(x, 0, z, yaw, () => cycleStand(k, 0, 0, 'metal:#767d7d')))
    for (const x of [20.037, 22.551, 25.093])
      stripe(k, [at(x, -3.945), at(x, 0.704)], [0, 4.649], 0, { wide: 0.07 })
    yield* paintYard(k, yard)
  },
} satisfies Place

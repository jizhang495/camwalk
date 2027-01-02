import type { Vec2 } from '../../../geo'
import type { Place } from '../placePainters'
import { pavement, cycleTrack } from '../greenEndStreetParts'
import { gardenWall, pave } from '../placeParts'
import { paintYard } from '../yardParts'
import { at, wall, yards } from './plans/greenEndCorner'

export default {
  *paint(k) {
    yield* paintYard(k, yards)
    for (const u of [2.65, 10.29, 14.85]) {
      gardenWall(k, [wall(u - 0.16), wall(u + 0.16)], 1.058, 'brick:#8e4b38', 'brick:#944a37', 0.32)
    }
    // The 2017 view predates the present w701664956 alignment.
    // Keep a path between the two drives and the rebuilt cycle track.
    const west: Vec2[] = [
      [1979.1, -2513.5],
      [1932.9, -2571.6],
    ]
    cycleTrack(k, west, 5.62, 50.13, false)
    pave(k, [wall(-16.7), wall(22.43), at(22.43, 17.59), at(-16.7, 12.75)], 0.003, pavement)
    pave(k, [at(4.24, 14.62), at(5.36, 14.75), at(5.36, 15.39), at(4.24, 15.26)], 0.011, 'aggregate:#6e6650')
    yield
  },
} satisfies Place

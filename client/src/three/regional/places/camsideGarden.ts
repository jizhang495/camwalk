import { rigid } from '../../kit'
import { foliage, leafyShrub } from '../../plants'
import { planter } from '../millTenisonDisplays'
import type { Place } from '../placePainters'
import { paintYard } from '../yardParts'
import { front, planting, yard } from './plans/camsideGarden'

export default {
  *paint(k) {
    yield* paintYard(k, yard)
    for (const {
      centre: [x, z],
      width,
      high,
      tint,
    } of planting) {
      rigid(k, k.ground(x, z), () => leafyShrub(k, [x, -0.028, z], width, high, foliage(tint), { seed: x + z }))
      yield
    }
    // The small group of terracotta and pale pots below the kitchen.
    for (const [u, radius, colour] of [
      [3, 0.29, 0],
      [3.71, 0.244, 1],
      [4.46, 0.283, 0],
    ]) {
      const [x, z] = front(u, 0.46)
      rigid(k, k.ground(x, z), () => planter(k, x, 0, z, radius, colour, 0.25))
    }
  },
} satisfies Place

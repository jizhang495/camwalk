import { absolute } from '../../kit'
import { regionalDeckHeight } from '../bridgeDecks'
import { column } from '../madingleyFurniture'
import type { Place } from '../placePainters'
import { centre, half, lamps, supports, yaw } from './plans/madingleyBridge'

export default {
  paint(k) {
    absolute(k, () => {
      for (const [x, z] of lamps) {
        k.at(x, regionalDeckHeight(x, z)!, z, 0, () => column(k, 0, 0, -0.27))
      }
      k.at(centre[0], 0, centre[1], yaw, () => {
        for (const [u, v, width, base, top] of supports) {
          const height = top - base
          k.box(u, base + height / 2, v, width, height, 2 * half, 'castConcrete:#8f8779')
          k.box(u, base + 0.45, v, width + 0.09, 0.9, 2 * half + 0.09, 'castConcrete:#686357')
          k.box(u, top - 0.17, v, width + 0.24, 0.34, 2 * half + 0.24, 'castConcrete:#746d60')
        }
      })
    })
  },
} satisfies Place

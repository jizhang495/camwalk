import type { Place } from '../placePainters'
import { stand } from '../parkerFurniture'
import { bouquet } from '../bensonCourtShops'
import { tables } from './plans/bensonFlowers'

export default {
  paint(k) {
    for (const [i, { at, yaw, w }] of tables.entries())
      stand(k, at, yaw, () => {
        const wood = 'weatheredOak:#886848',
          top = i ? 0.364 : 0.297
        k.box(0, top - 0.023, 0, w, 0.046, 0.482, wood)
        for (const s of [-1, 1])
          for (const d of [-1, 1])
            k.box(s * (w / 2 - 0.156), top / 2, d * 0.155, 0.077, top, 0.072, wood, 0.179 * d)
        for (let j = 0; j < 4; j++) {
          const x = ((j - 1.5) * w) / 4
          if ((j + 2 * i) % 4 === 2) {
            k.box(x, top + 0.081, 0, 0.382, 0.161, 0.371, 'weatheredOak:#a07448')
            for (const dz of [-0.183, 0.183])
              for (const dy of [0.04, 0.109]) k.box(x, top + dy, dz, 0.41, 0.039, 0.038, '#c9a77d')
            bouquet(k, x, top + 0.153, 0, 1)
          } else bouquet(k, x, top, 0.023 * (j % 2), j + 2 * i)
        }
      })
  },
} satisfies Place

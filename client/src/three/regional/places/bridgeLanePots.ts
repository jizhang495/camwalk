import { foliage, leafyShrub } from '../../plants'
import { stand } from '../parkerFurniture'
import type { Place } from '../placePainters'
import { pots, yaw } from './plans/bridgeLanePots'

export default {
  paint(k) {
    for (const at of pots)
      stand(k, at, yaw, () => {
        k.cyl(0, 0.214, 0, 0.205, 0.168, 0.42, '#635654', 10)
        k.cyl(0, 0.416, 0, 0.222, 0.211, 0.103, '#846e64', 10)
        k.cyl(0, 0.472, 0, 0.2, 0.2, 0.023, '#41362c', 10)
        k.cyl(0, 0.916, 0, 0.021, 0.026, 0.925, '#695034', 6)
        leafyShrub(k, [0, 1.219, 0], 0.686, 0.531, foliage('#3c6638'), { seed: 11, size: 0.173, cards: 72 })
      })
  },
} satisfies Place

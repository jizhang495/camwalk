import { paradeBlade, paradeDrain, paradeJoinery, paradeStack } from '../ParadeShops'
import { length, yawOf } from '../streetPlan'
import { wilfredsFront, wilfredsUpper } from '../Wilfreds'
import { wilfredsAndIttou } from '../WilfredsRoom'
import type { BuildingDetail } from './types'

// The west elevation is the full 2023 shopfront, including the separate
// basement entrance at 9A. Both painting paths supply their own floor.
const [a, b] = wilfredsFront.wall
const model: BuildingDetail = {
  id: wilfredsFront.site,
  name: '9 King’s Parade',
  shopOpenings: [
    { from: a, to: b, span: [0.045, 0.806], head: 2.906 },
    { from: a, to: b, span: [0.857, 0.98], head: 2.209 },
  ],
  aliases: ['wilfreds', 'wilfreds of cambridge'],
  view: [6.6, -36, 16.3, -38.2, 3.738],
  facade(_, { x, yaw }) {
    return x < 20 && Math.sin(yaw) < -0.69
  },
  extra(k, _, top) {
    const w = length(a, b)
    k.at(a[0], 0, a[1], yawOf(a, b), () => {
      paradeJoinery(k, 9, w)
      wilfredsAndIttou(k)
      wilfredsUpper(k, w, 3.46, top)
      paradeStack(k, w * 0.22, top)
      paradeBlade(k, 0.933 * w, 3.89, 'ITTOU', '#7d1d2b', '#f4ede2')
      k.at(0, 0, 0.048, 0, () => paradeDrain(k, 0.076, top))
    })
  },
}
export default model

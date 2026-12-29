import { millSpring } from '../regional/millSpring'
import type { BuildingDetail } from './types'

export default {
  id: 'w135032823',
  name: 'Spring Restaurant',
  aliases: ['66 Mill Road', '春天酒楼'],
  view: [1269.1, 383.64, 1262.95, 391.1, 2.96],
  mass(k, site) {
    return millSpring(k, site, 66)
  },
} satisfies BuildingDetail

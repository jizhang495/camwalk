import { cornerShop } from '../regional/brookfieldsShop'
import type { BuildingDetail } from './types'

export default {
  id: 'w132851012',
  name: '1 Brookfields',
  view: [2514.6, 857.4, 2522.9, 861.4, 3.2],
  mass: (k) => {
    cornerShop(k)
    return true
  },
} satisfies BuildingDetail

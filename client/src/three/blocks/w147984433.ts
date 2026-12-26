import { albionOne } from '../regional/shellyRowHouses'
import type { BuildingDetail } from './types'

export default {
  id: 'w147984433',
  name: '1 Albion Row',
  partOf: 'w192260759',
  view: [-371.5, -881.7, -378.4, -886.5, 3],
  mass: (k, b) => {
    if (b.points.length !== 4) return false
    albionOne(k, b)
    return true
  },
} satisfies BuildingDetail

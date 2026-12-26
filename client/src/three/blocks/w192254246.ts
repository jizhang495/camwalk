import { albionHouse } from '../regional/albionRowHouses'
import type { BuildingDetail } from './types'

export default {
  id: 'w192254246',
  name: '13 Albion Row',
  partOf: 'w192254243',
  view: [-404.1, -856.0, -397.6, -851.9, 3],
  mass: (k, b) => {
    if (b.points.length !== 8) return false
    albionHouse(k, b)
    return true
  },
} satisfies BuildingDetail

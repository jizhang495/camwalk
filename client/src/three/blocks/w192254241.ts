import { albionHouse } from '../regional/albionRowHouses'
import type { BuildingDetail } from './types'

export default {
  id: 'w192254241',
  name: '15 Albion Row',
  partOf: 'w192254243',
  view: [-395.9, -862.9, -389.5, -858.7, 3],
  mass: (k, b) => {
    if (b.points.length !== 6) return false
    albionHouse(k, b)
    return true
  },
} satisfies BuildingDetail

import { albionHouse } from '../regional/albionRowHouses'
import type { BuildingDetail } from './types'

export default {
  id: 'w192254240',
  name: '16 Albion Row',
  partOf: 'w192254243',
  view: [-392.8, -865.8, -386.5, -861.5, 3],
  mass: (k, b) => {
    if (b.points.length !== 6) return false
    albionHouse(k, b)
    return true
  },
} satisfies BuildingDetail

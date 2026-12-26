import { albionHouse } from '../regional/albionRowHouses'
import type { BuildingDetail } from './types'

export default {
  id: 'w192254239',
  name: '12 Albion Row',
  partOf: 'w192254243',
  view: [-408.6, -849.4, -401.4, -846.6, 3],
  mass: (k, b) => {
    if (b.points.length !== 6) return false
    albionHouse(k, b)
    return true
  },
} satisfies BuildingDetail

import { rowHouse } from '../regional/shellyRowHouses'
import type { BuildingDetail } from './types'

export default {
  id: 'w192253138',
  name: '3 Shelly Row',
  partOf: 'w130065911',
  view: [-363.2, -894.4, -357.8, -900.8, 3],
  mass: (k, b) => {
    if (b.points.length !== 4) return false
    rowHouse(k, b)
    return true
  },
} satisfies BuildingDetail

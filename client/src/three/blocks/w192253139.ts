import { rowHouse } from '../regional/shellyRowHouses'
import type { BuildingDetail } from './types'

export default {
  id: 'w192253139',
  name: '1 Shelly Row',
  partOf: 'w130065911',
  view: [-352.4, -883.1, -348.0, -890.2, 3],
  mass: (k, b) => {
    if (b.points.length !== 4) return false
    rowHouse(k, b)
    return true
  },
} satisfies BuildingDetail

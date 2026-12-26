import { rowHouse } from '../regional/shellyRowHouses'
import type { BuildingDetail } from './types'

export default {
  id: 'w130065916',
  name: '2 Shelly Row',
  partOf: 'w130065911',
  view: [-357.2, -887.8, -352.7, -894.9, 3],
  mass: (k, b) => {
    if (b.points.length !== 4) return false
    rowHouse(k, b)
    return true
  },
} satisfies BuildingDetail

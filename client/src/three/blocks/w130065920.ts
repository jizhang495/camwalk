import { rowHouse } from '../regional/shellyRowHouses'
import type { BuildingDetail } from './types'

export default {
  id: 'w130065920',
  name: '7 Shelly Row',
  partOf: 'w130065911',
  view: [-379.2, -918.3, -373.4, -924.4, 3],
  mass: (k, b) => {
    if (b.points.length !== 4) return false
    rowHouse(k, b)
    return true
  },
} satisfies BuildingDetail

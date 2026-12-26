import { rowHouse } from '../regional/shellyRowHouses'
import type { BuildingDetail } from './types'

export default {
  id: 'w130065918',
  name: '5 Shelly Row',
  partOf: 'w130065911',
  view: [-370.3, -907.1, -365.1, -913.8, 3],
  mass: (k, b) => {
    if (b.points.length !== 7) return false
    rowHouse(k, b)
    return true
  },
} satisfies BuildingDetail

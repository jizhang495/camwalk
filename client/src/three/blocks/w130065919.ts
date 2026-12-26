import { rowHouse } from '../regional/shellyRowHouses'
import type { BuildingDetail } from './types'

export default {
  id: 'w130065919',
  name: '4 Shelly Row',
  partOf: 'w130065911',
  view: [-368.0, -900.7, -362.5, -907.1, 3],
  mass: (k, b) => {
    if (b.points.length !== 4) return false
    rowHouse(k, b)
    return true
  },
} satisfies BuildingDetail

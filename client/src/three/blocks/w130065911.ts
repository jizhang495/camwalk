import { rowHouse, shellyGround } from '../regional/shellyRowHouses'
import type { BuildingDetail } from './types'

// The middle of a terrace of the early 1990s. See shellyRowHouses.ts.
export default {
  id: 'w130065911',
  name: '6 Shelly Row',
  view: [-374.7, -912.4, -369.4, -919.0, 3],
  mass: (k, b) => {
    if (b.points.length !== 4) return false
    rowHouse(k, b)
    shellyGround(k)
    return true
  },
} satisfies BuildingDetail

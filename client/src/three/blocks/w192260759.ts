import { shellyLong, yardGround } from '../regional/shellyRowHouses'
import type { BuildingDetail } from './types'

// Houses to the street and flats to the yard. See shellyRowHouses.ts.
export default {
  id: 'w192260759',
  name: '26 to 29 Shelly Row',
  view: [-369.2, -902.3, -379.0, -904.2, 3],
  mass: (k, b) => {
    if (b.points.length !== 5) return false
    shellyLong(k, b)
    yardGround(k)
    return true
  },
} satisfies BuildingDetail

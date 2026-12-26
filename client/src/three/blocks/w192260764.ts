import { rowHouse } from '../regional/shellyRowHouses'
import type { BuildingDetail } from './types'

export default {
  id: 'w192260764',
  name: '2 Albion Row',
  partOf: 'w192260759',
  view: [-379.6, -874.1, -386.5, -878.8, 3],
  mass: (k, b) => {
    if (b.points.length !== 4) return false
    rowHouse(k, b)
    return true
  },
} satisfies BuildingDetail

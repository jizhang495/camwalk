import { albionHouse } from '../regional/albionRowHouses'
import type { BuildingDetail } from './types'

// The first of six small houses with half-hipped gables. See albionRowHouses.ts.
export default {
  id: 'w192254243',
  name: '17 Albion Row',
  view: [-389.2, -869.2, -382.6, -865.2, 3],
  mass: (k, b) => {
    if (b.points.length !== 6) return false
    albionHouse(k, b)
    return true
  },
} satisfies BuildingDetail

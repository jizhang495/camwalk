import { yardFour } from '../regional/shellyRowHouses'
import type { BuildingDetail } from './types'

export default {
  id: 'w147984438',
  name: '4 and 6 Albion Yard',
  partOf: 'w192260759',
  view: [-391.5, -904.1, -398.8, -909.4, 4],
  mass: (k, b) => {
    if (b.points.length !== 4) return false
    yardFour(k, b)
    return true
  },
} satisfies BuildingDetail

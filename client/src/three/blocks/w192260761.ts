import { yardFive } from '../regional/shellyRowHouses'
import type { BuildingDetail } from './types'

export default {
  id: 'w192260761',
  name: '5 Albion Yard',
  partOf: 'w192260759',
  view: [-393.1, -910.6, -397.9, -917.1, 3],
  mass: (k, b) => {
    if (b.points.length !== 5) return false
    yardFive(k, b)
    return true
  },
} satisfies BuildingDetail

import { albionHouse } from '../regional/albionRowHouses'
import type { BuildingDetail } from './types'

export default {
  id: 'w192254244',
  name: '14 Albion Row',
  partOf: 'w192254243',
  view: [-401.3, -858.7, -394.8, -854.6, 3],
  mass: (k, b) => {
    if (b.points.length !== 6) return false
    albionHouse(k, b)
    return true
  },
} satisfies BuildingDetail

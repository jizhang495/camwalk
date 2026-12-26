import { hairyHouse } from '../regional/aucklandRoad'
import type { BuildingDetail } from './types'

export default {
  id: 'w1226229355',
  name: 'Hairy House, 16 Auckland Road',
  view: [1102.7, -506.7, 1096.0, -506.3, 3],
  mass: (k) => {
    hairyHouse(k)
    return true
  },
} satisfies BuildingDetail

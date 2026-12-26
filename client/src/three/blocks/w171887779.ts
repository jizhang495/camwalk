import { armstrongCottages } from '../regional/aucklandRoad'
import type { BuildingDetail } from './types'

export default {
  id: 'w171887779',
  name: 'Armstrong Cottages, 10 to 15 Auckland Road',
  view: [1100.5, -519.1, 1092.7, -521.2, 4],
  mass: (k) => {
    armstrongCottages(k)
    return true
  },
} satisfies BuildingDetail

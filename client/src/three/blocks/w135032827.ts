import { millRoadDining } from '../regional/millRoadDining'
import type { BuildingDetail } from './types'

// The wall, upper lights and roof share the Mill Road study w1530338643.
const restaurant: BuildingDetail = {
  id: 'w135032827',
  name: 'Al Casbah',
  view: [1260.2, 378.42, 1255.25, 386.05, 2.94],
  extra(k, b) {
    millRoadDining(k, b, true)
  },
}
export default restaurant

import { millRoadDining } from '../regional/millRoadDining'
import type { BuildingDetail } from './types'

// The wall, upper lights and roof share the Mill Road study w1530338643.
const restaurant: BuildingDetail = {
  id: 'w135032824',
  name: 'Bibimbap House',
  view: [1256.02, 375.52, 1250.95, 383.3, 3.7],
  extra(k, b) {
    millRoadDining(k, b, false)
  },
}
export default restaurant

import { number30 } from '../regional/newnhamPair'
import type { BuildingDetail } from './types'

// Gault and chequered tiles beside the painted half of the same mansard.
const model: BuildingDetail = {
  id: 'w1023982430',
  name: '30 Newnham Road',
  view: [-271.301, 551.49, -278.974, 545.064, 3.33],
  eaves: 5.44,
  roofRise: 3.3,
  mass(k, b) {
    number30(k, b)
    return true
  },
}
export default model

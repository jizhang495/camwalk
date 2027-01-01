import { number32 } from '../regional/newnhamPair'
import type { BuildingDetail } from './types'

// The former Academy of Ancient Music office is now a private house.
const model: BuildingDetail = {
  id: 'w1023982431',
  name: '32 Newnham Road',
  view: [-273.357, 554.107, -281.855, 548.248, 3.291],
  eaves: 5.61,
  roofRise: 2.45,
  mass(k, b) {
    number32(k, b)
    return true
  },
}
export default model

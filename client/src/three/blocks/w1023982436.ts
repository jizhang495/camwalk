import { number26 } from '../regional/millCornerHouses'
import type { BuildingDetail } from './types'

// 26 Newnham Road, the grey gault house with a red door at the end of the terrace.
const model: BuildingDetail = {
  id: 'w1023982436',
  name: '26 Newnham Road',
  view: [-263.4, 535.5, -272.6, 536.6, 4.2],
  eaves: 5.4,
  roofRise: 3.1,
  mass(k, b) {
    number26(k, b)
    return true
  },
}
export default model

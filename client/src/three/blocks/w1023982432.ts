import { number28 } from '../regional/millCornerHouses'
import type { BuildingDetail } from './types'

// 28 Newnham Road, white and one window wide, under the mansard it shares with no. 30.
const model: BuildingDetail = {
  id: 'w1023982432',
  name: '28 Newnham Road',
  view: [-266.3, 539.6, -276.4, 541.9, 4.4],
  eaves: 5.55,
  roofRise: 3.3,
  mass(k, b) {
    number28(k, b)
    return true
  },
}
export default model

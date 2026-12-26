import { poundGround } from '../regional/poundGround'
import { brown, endHouse, slates } from '../regional/terraceEnd'
import type { BuildingDetail } from './types'

// 8 The Terrace, the end house beside the corner shop. regional/terraceEnd.ts lists the photographs.
const model: BuildingDetail = {
  id: 'w146196553',
  name: "8 The Terrace, St Peter's Street",
  view: [-303.6, -848.4, -308.8, -840.6, 3.2],
  wall: brown,
  roof: slates,
  eaves: 5.4,
  mass(k, site) {
    if (site.points.length !== 11) return false
    endHouse(k, site)
    poundGround(k, 'eight')
    return true
  },
}
export default model

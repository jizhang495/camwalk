import { brick, masonsCourt, slates } from '../regional/masonsCourt'
import type { BuildingDetail } from './types'

// Homes behind Castle End Mission. regional/masonsCourt.ts lists the evidence.
const model: BuildingDetail = {
  id: 'w147984445',
  name: 'Mason’s Court',
  view: [-370.7, -846.1, -367.87, -842.53, 2.4],
  wall: brick,
  roof: slates,
  eaves: 3.75,
  mass(k, site) {
    masonsCourt(k, site)
    return true
  },
}
export default model

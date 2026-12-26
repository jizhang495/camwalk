import { vinerySalon } from '../regional/vineryShop'
import type { BuildingDetail } from './types'

// Hairdresser’s shop beside the store, with flats behind. Sources and estimates are in regional/vineryShop.ts.
const site: BuildingDetail = {
  id: 'w133033442',
  name: '4A Vinery Way',
  partOf: 'w133033449',
  view: [2448.5, 266, 2456, 275.2, 2.8],
  mass(k, b) {
    vinerySalon(k, b)
    return true
  },
}
export default site

import { oastHouse } from '../regional/maltingHouse'
import type { BuildingDetail } from './types'

// The Old Oast House, Malting Lane. The rear range of the maltings, early 19th century,
// named in the listing of the Malting House, entry 1126149.
const model: BuildingDetail = {
  id: 'w143469259',
  name: 'The Old Oast House',
  aliases: ['Old Oast House', 'Oast House'],
  view: [-311.5, 509.2, -301, 509.7, 2.8],
  eaves: 4.9,
  roofRise: 2.4,
  mass(k, b) {
    oastHouse(k, b)
    return true
  },
}
export default model

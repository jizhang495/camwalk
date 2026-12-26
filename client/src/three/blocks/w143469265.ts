import { maltingHouse } from '../regional/maltingHouse'
import type { BuildingDetail } from './types'

// The Malting House, Newnham Road and Malting Lane. Grade II, entry 1126149. A malt-house
// and kiln of the late 18th century, converted in 1902-09 by Dunbar Smith and Cecil
// Brewer. Rooms of Darwin College. Sources and dates of the views are in the helper.
const model: BuildingDetail = {
  id: 'w143469265',
  name: 'The Malting House',
  aliases: ['Malting House', 'Malting House Darwin College'],
  view: [-256.5, 503, -267.6, 509.7, 4.6],
  eaves: 5,
  roofRise: 5.5,
  mass(k, b) {
    maltingHouse(k, b)
    return true
  },
}
export default model

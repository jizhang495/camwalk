import { newnhamHouse } from '../regional/newnhamHouse'
import type { BuildingDetail } from './types'

// Newnham House, Corpus Christi College, about 1820. Sources and dates of the views are in
// the helper.
const model: BuildingDetail = {
  id: 'w119612808',
  name: 'Newnham House',
  aliases: ['Newnham House, Corpus Christi College'],
  view: [-296, 488.5, -312.4, 494.7, 4.1],
  eaves: 6.45,
  roofRise: 2.15,
  mass(k, b) {
    newnhamHouse(k, b)
    return true
  },
}
export default model

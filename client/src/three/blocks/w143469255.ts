import { mogfordLodge } from '../regional/mogfordLodge'
import type { BuildingDetail } from './types'

// Mogford Lodge, formerly Ashton House, Newnham Road. Grade II, entry 1346213. Sources and
// dates of the views are in the helper.
const model: BuildingDetail = {
  id: 'w143469255',
  name: 'Mogford Lodge',
  aliases: ['Ashton House', 'Ashton House, Newnham Road'],
  view: [-281.8, 431.8, -297.35, 437.8, 3.6],
  eaves: 5.85,
  roofRise: 2.1,
  mass(k, b) {
    mogfordLodge(k, b)
    return true
  },
}
export default model

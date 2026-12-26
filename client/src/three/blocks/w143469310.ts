import { maltingLane } from '../regional/maltingLane'
import type { BuildingDetail } from './types'

// Malting Cottage, The Loft, Frostlake Cottage and Little Newnham, Malting Lane. Grade II,
// entry 1126168. Sources and dates of the views are in the helper.
const model: BuildingDetail = {
  id: 'w143469310',
  name: 'Little Newnham, Malting Lane',
  aliases: ['Little Newnham', 'Frostlake Cottage', 'The Loft, Malting Lane', 'Malting Cottage'],
  view: [-352.5, 508.9, -342, 511, 3.1],
  eaves: 5.6,
  roofRise: 1.8,
  mass(k, b) {
    maltingLane(k, b)
    return true
  },
}
export default model

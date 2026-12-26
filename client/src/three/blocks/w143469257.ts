import { passageHouse } from '../regional/grantaPassage'
import type { BuildingDetail } from './types'

// Small house over the carriage way beside The Granta. Sources are in the helper.
const model: BuildingDetail = {
  id: 'w143469257',
  name: 'Granta passage house',
  view: [-273.4, 478.9, -264.7, 471.3, 3],
  eaves: 5.2,
  roofRise: 1.5,
  mass(k, b) {
    passageHouse(k, b)
    return true
  },
}
export default model

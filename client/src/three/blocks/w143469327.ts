import { courtRange } from '../regional/newnhamClinic'
import type { BuildingDetail } from './types'

// Cambridge Dental and the adjoining carriage entrance at Nos. 39–43.
const model: BuildingDetail = {
  id: 'w143469327',
  name: 'Cambridge Dental',
  view: [-281.78, 551.05, -273.14, 555.29, 3.02],
  eaves: 6.88,
  roofRise: 1.32,
  mass(k, b) {
    courtRange(k, b, false)
    return true
  },
}
export default model

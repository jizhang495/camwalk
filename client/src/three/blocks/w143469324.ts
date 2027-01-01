import { courtRange } from '../regional/newnhamClinic'
import type { BuildingDetail } from './types'

// Darwin College hostel over the covered entrance at 51 Newnham Road.
const model: BuildingDetail = {
  id: 'w143469324',
  name: 'Darwin College, 51 Newnham Road',
  view: [-316.37, 595.72, -301.78, 592.24, 4.25],
  eaves: 7.3,
  roofRise: 2.53,
  mass(k, b) {
    courtRange(k, b, true)
    return true
  },
}
export default model

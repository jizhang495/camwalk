import { brick, numberNine, slates } from '../regional/masonsCourt'
import type { BuildingDetail } from './types'

// House with one long slate slope. regional/masonsCourt.ts lists the evidence.
const model: BuildingDetail = {
  id: 'w146196556',
  name: '9 Pound Hill',
  view: [-335.87, -828.18, -328.77, -822.1, 3],
  wall: brick,
  roof: slates,
  eaves: 2.35,
  mass(k, site) {
    numberNine(k, site)
    return true
  },
}
export default model

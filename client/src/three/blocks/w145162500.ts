import { earlStreetShort } from '../regional/earlStreetSouth'
import type { BuildingDetail } from './types'

const model: BuildingDetail = {
  id: 'w145162500',
  name: '7 to 11 Earl Street',
  view: [636.7, -173.1, 637.2, -164.6, 3],
  mass: (k, site) => earlStreetShort(k, site),
}
export default model

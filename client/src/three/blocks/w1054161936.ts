import { parkerEight } from '../regional/parkerHouses'
import type { BuildingDetail } from './types'

const model: BuildingDetail = {
  id: 'w1054161936',
  name: '8 Parker Street',
  view: [640, -35.4, 634.5, -43.4, 3.5],
  mass: (k, site) => parkerEight(k, site),
}
export default model

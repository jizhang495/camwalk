import { parkerSeven } from '../regional/parkerHouses'
import type { BuildingDetail } from './types'

const model: BuildingDetail = {
  id: 'w1054161937',
  name: '7 Parker Street',
  view: [626, -44.4, 620.5, -50.6, 3.5],
  mass: (k, site) => parkerSeven(k, site),
}
export default model

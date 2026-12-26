import { parkerNine } from '../regional/parkerHouses'
import type { BuildingDetail } from './types'

const model: BuildingDetail = {
  id: 'w1054161939',
  name: '9 to 13 Parker Street',
  view: [664, -19.8, 653, -33.1, 3.5],
  mass: (k, site) => parkerNine(k, site),
}
export default model

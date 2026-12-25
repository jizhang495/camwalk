import { parkerSevenA } from '../regional/parkerHouses'
import type { BuildingDetail } from './types'

const model: BuildingDetail = {
  id: 'w171463868',
  name: '7A Parker Street',
  view: [634, -39.2, 628, -46.9, 3.5],
  mass: (k, site) => parkerSevenA(k, site),
}
export default model

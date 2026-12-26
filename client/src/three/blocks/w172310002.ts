import { causewayHouse } from '../regional/causewayHouse'
import type { BuildingDetail } from './types'

const model: BuildingDetail = {
  id: 'w172310002',
  name: '2 Maids Causeway, Causeway House',
  view: [677.6, -414.6, 677, -407.6, 3.4],
  mass: (k, site) => causewayHouse(k, site),
}
export default model

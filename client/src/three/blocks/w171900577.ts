import { thirtyOne } from '../regional/maidsNorth'
import type { BuildingDetail } from './types'

const model: BuildingDetail = {
  id: 'w171900577',
  name: '31 Maids Causeway',
  view: [831.8, -432.9, 829.6, -439.8, 3.4],
  mass: (k, site) => thirtyOne(k, site),
}
export default model

import { twentyFour } from '../regional/maidsCorner'
import type { BuildingDetail } from './types'

const model: BuildingDetail = {
  id: 'w172307698',
  name: '24 Maids Causeway',
  view: [813.5, -420.9, 807, -415.1, 4],
  mass: (k, site) => twentyFour(k, site),
}
export default model

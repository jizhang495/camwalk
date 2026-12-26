import { twentySeven } from '../regional/maidsNorth'
import type { BuildingDetail } from './types'

const model: BuildingDetail = {
  id: 'w172309996',
  name: '27 Maids Causeway',
  view: [813.4, -432, 817, -438.3, 3.6],
  mass: (k, site) => twentySeven(k, site),
}
export default model

import { twentyNine } from '../regional/maidsNorth'
import type { BuildingDetail } from './types'

const model: BuildingDetail = {
  id: 'w172309999',
  name: '29 Maids Causeway',
  view: [826.2, -432.7, 823.2, -438.7, 3.6],
  mass: (k, site) => twentyNine(k, site),
}
export default model

import { elmMews } from '../regional/elmMews'
import type { BuildingDetail } from './types'

const model: BuildingDetail = {
  id: 'w1189978368',
  name: '11 and 12 Elm Street',
  view: [725.9, -201.3, 732.6, -201.5, 2.4],
  mass: (k, site) => elmMews(k, site),
}
export default model

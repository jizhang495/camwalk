import { elmMews } from '../regional/elmMews'
import type { BuildingDetail } from './types'

const model: BuildingDetail = {
  id: 'w1189978366',
  name: '14 Elm Street',
  partOf: 'w1189978368',
  view: [707.5, -212.8, 713.1, -213.1, 2],
  mass: (k, site) => elmMews(k, site),
}
export default model

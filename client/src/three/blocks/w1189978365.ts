import { elmMews } from '../regional/elmMews'
import type { BuildingDetail } from './types'

const model: BuildingDetail = {
  id: 'w1189978365',
  name: '13 Elm Street',
  partOf: 'w1189978368',
  view: [721.8, -204.3, 727.6, -205, 2],
  mass: (k, site) => elmMews(k, site),
}
export default model

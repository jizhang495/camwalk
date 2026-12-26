import { elmMews } from '../regional/elmMews'
import type { BuildingDetail } from './types'

const model: BuildingDetail = {
  id: 'w1189978363',
  name: '18 Elm Street',
  partOf: 'w1189978368',
  view: [672.3, -229.5, 678.5, -229.3, 2],
  mass: (k, site) => elmMews(k, site),
}
export default model

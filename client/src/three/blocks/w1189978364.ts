import { elmMews } from '../regional/elmMews'
import type { BuildingDetail } from './types'

const model: BuildingDetail = {
  id: 'w1189978364',
  name: '17 Elm Street',
  partOf: 'w1189978368',
  view: [677.8, -227, 684, -226.8, 2],
  mass: (k, site) => elmMews(k, site),
}
export default model

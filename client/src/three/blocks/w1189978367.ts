import { elmMews } from '../regional/elmMews'
import type { BuildingDetail } from './types'

const model: BuildingDetail = {
  id: 'w1189978367',
  name: '15 and 16 Elm Street',
  partOf: 'w1189978368',
  view: [688.2, -222.1, 695.5, -221.2, 2],
  mass: (k, site) => elmMews(k, site),
}
export default model

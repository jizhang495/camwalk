import { eastCourt } from '../regional/eastCourt'
import type { BuildingDetail } from './types'

const model: BuildingDetail = {
  id: 'w161131047',
  name: 'East Court, Emmanuel College',
  view: [630, -42, 626.3, -36.9, 4],
  mass: (k, site) => eastCourt(k, site),
}
export default model

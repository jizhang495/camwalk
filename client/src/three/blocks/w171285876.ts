import { brandonBrick, brandonEaves } from '../regional/brandonCourt'
import { brandonSouth } from '../regional/brandonRanges'
import { scanOf } from '../regional/tramYardParts'
import type { BuildingDetail } from './types'

const model: BuildingDetail = {
  id: 'w171285876',
  name: '1–30 Brandon Court',
  view: [905.6, -58.2, 916.7, -59.3, 3],
  wall: scanOf(brandonBrick),
  roof: scanOf('slates:#5f6166'),
  eaves: brandonEaves,
  mass: (k, site) => brandonSouth(k, site),
}
export default model

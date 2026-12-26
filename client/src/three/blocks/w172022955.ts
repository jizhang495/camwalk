import { brandonBrick, brandonEaves } from '../regional/brandonCourt'
import { brandonNorth } from '../regional/brandonRanges'
import { scanOf } from '../regional/tramYardParts'
import type { BuildingDetail } from './types'

const model: BuildingDetail = {
  id: 'w172022955',
  name: 'Brandon Court, north range',
  view: [907.9, -104.3, 917.8, -107.3, 2.8],
  wall: scanOf(brandonBrick),
  roof: scanOf('slates:#5f6166'),
  eaves: brandonEaves,
  mass: (k, site) => brandonNorth(k, site),
}
export default model

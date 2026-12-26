import { elmHouse } from '../regional/jesusTerraceHouses'
import type { BuildingDetail } from './types'

const model: BuildingDetail = {
  id: 'w1192487998',
  name: '9a Elm Street',
  partOf: 'w171465030',
  view: [744.2, -187.7, 749, -188.8, 3],
  mass: (k, site) => elmHouse(k, site),
}
export default model

import { elmHouse } from '../regional/jesusTerraceHouses'
import type { BuildingDetail } from './types'

const model: BuildingDetail = {
  id: 'w171465030',
  name: '9 Elm Street',
  view: [745.3, -188.8, 745, -192.7, 3],
  mass: (k, site) => elmHouse(k, site),
}
export default model

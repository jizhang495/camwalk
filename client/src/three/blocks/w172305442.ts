import { newSquareNorth } from '../regional/newSquareNorth'
import type { BuildingDetail } from './types'

const model: BuildingDetail = {
  id: 'w172305442',
  name: '36 to 48 New Square',
  view: [768.5, -298.5, 760.05, -316.2, 4.2],
  mass: (k, site) => newSquareNorth(k, site),
}
export default model

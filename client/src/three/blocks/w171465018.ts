import { newSquareSouthRow } from '../regional/squareRows'
import type { BuildingDetail } from './types'

const model: BuildingDetail = {
  id: 'w171465018',
  name: '5 to 20 New Square',
  view: [747.3, -243.4, 735, -242.6, 4],
  mass: (k, site) => newSquareSouthRow(k, site),
}
export default model

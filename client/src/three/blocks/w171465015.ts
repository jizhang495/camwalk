import { newSquareEastRow } from '../regional/squareRows'
import type { BuildingDetail } from './types'

const model: BuildingDetail = {
  id: 'w171465015',
  name: '21 to 32 New Square',
  view: [799.1, -270.9, 800.1, -261.3, 4],
  mass: (k, site) => newSquareEastRow(k, site),
}
export default model

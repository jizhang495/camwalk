import { newSquareVilla } from '../regional/newSquareVilla'
import type { BuildingDetail } from './types'

const model: BuildingDetail = {
  id: 'w137027741',
  name: '49 New Square',
  view: [691.6, -331.8, 689.8, -344.3, 4.6],
  mass: (k, site) => newSquareVilla(k, site),
}
export default model

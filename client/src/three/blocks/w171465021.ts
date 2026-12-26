import { newSquareSouth } from '../regional/newSquareSouth'
import type { BuildingDetail } from './types'

const model: BuildingDetail = {
  id: 'w171465021',
  name: '1 to 4 New Square',
  view: [643.1, -255.5, 652.7, -248.5, 4],
  mass: (k, site) => newSquareSouth(k, site),
}
export default model

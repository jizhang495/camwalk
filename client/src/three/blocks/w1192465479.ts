import { lowStore } from '../regional/newSquareSheds'
import type { BuildingDetail } from './types'

const model: BuildingDetail = {
  id: 'w1192465479',
  name: 'Garage in Portland Place',
  partOf: 'w171465020',
  view: [800.7, -208.1, 803.4, -206.8, 1.4],
  mass: (k, site) => lowStore(k, site),
}
export default model

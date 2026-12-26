import { lowStore } from '../regional/newSquareSheds'
import type { BuildingDetail } from './types'

const model: BuildingDetail = {
  id: 'w1189978373',
  name: 'Bin store in Elm Street',
  partOf: 'w1189978368',
  view: [672.8, -228.5, 674.4, -231.1, 1.4],
  mass: (k, site) => lowStore(k, site),
}
export default model

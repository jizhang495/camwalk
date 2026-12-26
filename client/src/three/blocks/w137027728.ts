import { lowStore } from '../regional/newSquareSheds'
import type { BuildingDetail } from './types'

const model: BuildingDetail = {
  id: 'w137027728',
  name: 'Outbuilding on Willow Walk',
  partOf: 'w137027726',
  view: [767.6, -358.5, 767, -346.4, 2.4],
  mass: (k, site) => lowStore(k, site),
}
export default model

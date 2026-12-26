import { oldMaltings } from '../regional/oldMaltings'
import { scanOf } from '../regional/tramYardParts'
import type { BuildingDetail } from './types'

// The view aims past the bronze boxes at the corner of the mapped outline behind them.
const model: BuildingDetail = {
  id: 'w171421238',
  name: 'The Old Maltings, Warkworth Street',
  view: [858.4, -84.2, 841.6, -85.4, 3.6],
  wall: scanOf('gault:#cdb28f'),
  roof: scanOf('slates:#6b6e72'),
  eaves: 6.9,
  mass: (k, site) => oldMaltings(k, site),
}
export default model

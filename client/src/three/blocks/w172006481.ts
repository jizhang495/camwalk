import { warkworthCottage } from '../regional/oldMaltings'
import { scanOf } from '../regional/tramYardParts'
import type { BuildingDetail } from './types'

const model: BuildingDetail = {
  id: 'w172006481',
  name: '43 Warkworth Street',
  view: [841.3, -59.6, 836.4, -68, 2.6],
  wall: 'paintedStock:#eeece4',
  roof: scanOf('slates:#77706a'),
  eaves: 4.8,
  mass: (k, site) => warkworthCottage(k, site),
}
export default model

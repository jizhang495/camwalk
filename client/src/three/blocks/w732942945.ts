import { melbourneRow } from '../regional/melbourneRow'
import type { BuildingDetail } from './types'

const model: BuildingDetail = {
  id: 'w732942945',
  name: '11 to 13 Melbourne Place',
  view: [797.57, -63.39, 802.22, -55.57, 4],
  mass: (k, site) => {
    melbourneRow(k, site)
    return true
  },
}
export default model

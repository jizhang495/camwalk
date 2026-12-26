import { melbourneRow } from '../regional/melbourneRow'
import type { BuildingDetail } from './types'

const model: BuildingDetail = {
  id: 'w171465037',
  name: '1 to 7 Melbourne Place',
  view: [769.03, -3.32, 778.6, -7.01, 4],
  mass: (k, site) => {
    melbourneRow(k, site)
    return true
  },
}
export default model

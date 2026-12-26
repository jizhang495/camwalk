import { melbourneRow } from '../regional/melbourneRow'
import type { BuildingDetail } from './types'

const model: BuildingDetail = {
  id: 'w732942946',
  name: '14 to 16 Melbourne Place',
  view: [805.92, -81.01, 810.53, -72.65, 4],
  mass: (k, site) => {
    melbourneRow(k, site)
    return true
  },
}
export default model

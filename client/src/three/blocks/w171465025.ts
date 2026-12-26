import { melbourneRow } from '../regional/melbourneRow'
import type { BuildingDetail } from './types'

const model: BuildingDetail = {
  id: 'w171465025',
  name: '8 and 9 Melbourne Place',
  view: [782.53, -31.78, 791.72, -33.98, 4],
  mass: (k, site) => {
    melbourneRow(k, site)
    return true
  },
}
export default model

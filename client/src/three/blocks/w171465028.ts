import { melbourneRow } from '../regional/melbourneRow'
import type { BuildingDetail } from './types'

const model: BuildingDetail = {
  id: 'w171465028',
  name: '10 Melbourne Place',
  view: [793.07, -53.9, 797.41, -45.68, 4],
  mass: (k, site) => {
    melbourneRow(k, site)
    return true
  },
}
export default model

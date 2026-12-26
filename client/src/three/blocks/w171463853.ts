import { collegeBlock } from '../regional/parksideBlock'
import type { BuildingDetail } from './types'

const model: BuildingDetail = {
  id: 'w171463853',
  name: 'Parkside College east block',
  partOf: 'r2279494',
  view: [825.2, -118.6, 816.6, -113, 4],
  mass: (k, site) => {
    collegeBlock(k, site)
    return true
  },
}
export default model

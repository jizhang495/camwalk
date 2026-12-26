import { collegeGym } from '../regional/parksideBlock'
import type { BuildingDetail } from './types'

const model: BuildingDetail = {
  id: 'w170821092',
  name: 'Parkside College sports hall',
  partOf: 'r2279494',
  view: [729.6, -3.4, 743.5, -13.2, 3],
  mass: (k, site) => {
    collegeGym(k, site)
    return true
  },
}
export default model

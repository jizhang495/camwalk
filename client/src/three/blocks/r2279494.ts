import { parksideCollege } from '../regional/parksideCollege'
import type { BuildingDetail } from './types'

const model: BuildingDetail = {
  id: 'r2279494',
  name: 'Parkside College',
  aliases: ['Parkside Community College'],
  view: [738.7, -19.2, 750.8, -41.5, 3.5],
  mass: (k, site) => {
    parksideCollege(k, site)
    return true
  },
}
export default model

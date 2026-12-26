import { schoolHall } from '../regional/philipSchool'
import type { BuildingDetail } from './types'

// Main building of the school. Size and roofs are measured, the look is an estimate: regional/philipSchool.ts.
const site: BuildingDetail = {
  id: 'w133059635',
  name: 'St Philip’s CofE Primary School',
  aliases: ['St Philip’s School', '2 Vinery Way'],
  view: [2492.5, 316, 2506.5, 330.7, 2.4],
  mass(k, b) {
    schoolHall(k, b)
    return true
  },
}
export default site

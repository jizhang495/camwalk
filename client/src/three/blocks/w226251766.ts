import { schoolClasses } from '../regional/philipSchool'
import type { BuildingDetail } from './types'

// Flat-roofed classrooms of the school. Size and roofs are measured, the look is an estimate.
const site: BuildingDetail = {
  id: 'w226251766',
  name: 'St Philip’s School classrooms',
  partOf: 'w133059635',
  view: [2510, 426.2, 2512.2, 416.7, 2],
  mass(k, b) {
    schoolClasses(k, b)
    return true
  },
}
export default site

import { homes, paintHome } from '../regional/fairsford'
import type { BuildingDetail } from './types'

// A detached home behind the long row. Its ridge runs west to east in the survey, so the
// front faces the lane in the south. The three bays follow number 22 as an estimate.
const row: BuildingDetail = {
  id: 'w52115623',
  name: '15 Fairsford Place',
  partOf: 'w52115624',
  view: [1611.8, -146.8, 1610.9, -155.6, 4],
  wall: 'stock:#cbb288',
  roof: 'slate:#5b626b',
  mass(k, b) {
    paintHome(k, b, homes[b.id])
    return true
  },
}
export default row

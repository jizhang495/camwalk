import { homes, paintHome } from '../regional/fairsford'
import type { BuildingDetail } from './types'

// The longest row of Fairsford Place, seen from the corner of Abbey Walk. The design, its
// sources and the estimates are in ../regional/fairsford.ts. The place of the same name
// draws the other five homes of the row.
const row: BuildingDetail = {
  id: 'w52115624',
  name: 'Fairsford Place, 16 to 21',
  view: [1579.4, -179, 1586, -171.7, 4],
  wall: 'stock:#cbb288',
  roof: 'slate:#5b626b',
  mass(k, b) {
    paintHome(k, b, homes[b.id])
    return true
  },
}
export default row

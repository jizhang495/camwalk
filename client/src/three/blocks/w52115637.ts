import { homes, paintHome } from '../regional/fairsford'
import type { BuildingDetail } from './types'

// First home of the second row across the south end. Built like 6 to 8.
const row: BuildingDetail = {
  id: 'w52115637',
  name: 'Fairsford Place, 9 to 12',
  partOf: 'w52115624',
  view: [1613.4, -147.4, 1608.2, -140, 4],
  wall: 'gault:#b9a67e',
  roof: 'slate:#5b626b',
  mass(k, b) {
    paintHome(k, b, homes[b.id])
    return true
  },
}
export default row

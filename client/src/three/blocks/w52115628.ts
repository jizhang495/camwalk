import { homes, paintHome } from '../regional/fairsford'
import type { BuildingDetail } from './types'

// First home of the row opposite 16 to 21. Its doors and garages are estimates.
const row: BuildingDetail = {
  id: 'w52115628',
  name: 'Fairsford Place, 2 to 5',
  partOf: 'w52115624',
  view: [1590.3, -152.2, 1586.3, -145, 4],
  wall: 'gault:#b9a67e',
  roof: 'slate:#5b626b',
  mass(k, b) {
    paintHome(k, b, homes[b.id])
    return true
  },
}
export default row

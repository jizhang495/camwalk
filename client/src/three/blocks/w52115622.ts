import { homes, paintHome } from '../regional/fairsford'
import type { BuildingDetail } from './types'

// First home of the row across the south end, which the photo of 2017 shows from afar.
const row: BuildingDetail = {
  id: 'w52115622',
  name: 'Fairsford Place, 6 to 8',
  partOf: 'w52115624',
  view: [1589.4, -145.6, 1588.8, -134.4, 4],
  wall: 'gault:#b9a67e',
  roof: 'slate:#5b626b',
  mass(k, b) {
    paintHome(k, b, homes[b.id])
    return true
  },
}
export default row

import { homes, paintHome } from '../regional/fairsford'
import type { BuildingDetail } from './types'

// A single home at the end of the lane. Built like 6 to 8.
const row: BuildingDetail = {
  id: 'w52115639',
  name: '14 Fairsford Place',
  partOf: 'w52115624',
  view: [1609.6, -147.8, 1615.3, -142.5, 4],
  wall: 'gault:#b9a67e',
  roof: 'slate:#5b626b',
  mass(k, b) {
    paintHome(k, b, homes[b.id])
    return true
  },
}
export default row

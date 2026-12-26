import { paintCorner } from '../regional/fairsfordCorner'
import type { BuildingDetail } from './types'

// The corner house. See ../regional/fairsfordCorner.ts.
const row: BuildingDetail = {
  id: 'w52115633',
  name: '1 Fairsford Place, corner of Abbey Walk',
  partOf: 'w52115624',
  view: [1582.3, -176.6, 1578.2, -172, 3.4],
  wall: 'gault:#b9a67e',
  roof: 'slate:#5b626b',
  mass(k, b) {
    paintCorner(k, b)
    return true
  },
}
export default row

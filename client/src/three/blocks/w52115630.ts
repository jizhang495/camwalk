import { homes, paintHome } from '../regional/fairsford'
import type { BuildingDetail } from './types'

// The detached home opposite Abbey Walk, with three bays and a front garden.
const row: BuildingDetail = {
  id: 'w52115630',
  name: '22 Fairsford Place',
  partOf: 'w52115624',
  view: [1576.2, -177.4, 1583.5, -181.4, 4],
  wall: 'gault:#b9a67e',
  roof: 'slate:#5b626b',
  mass(k, b) {
    paintHome(k, b, homes[b.id])
    return true
  },
}
export default row

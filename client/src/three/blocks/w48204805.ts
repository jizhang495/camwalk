import { paintRosa } from '../regional/rosaTerrace'
import type { BuildingDetail } from './types'

// Part of the terrace in ../regional/rosaTerrace.ts, where the evidence is given.
const row: BuildingDetail = {
  id: 'w48204805',
  name: '33 to 39 Abbey Walk, Rosa Terrace',
  view: [1552.6, -204.5, 1558, -203, 3],
  wall: 'gault:#a59a70',
  roof: 'slate:#53565b',
  mass(k, b) {
    paintRosa(k, b)
    return true
  },
}
export default row

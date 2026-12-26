import { paintRosa } from '../regional/rosaTerrace'
import type { BuildingDetail } from './types'

// Part of the terrace in ../regional/rosaTerrace.ts, where the evidence is given.
const row: BuildingDetail = {
  id: 'w134531013',
  name: '39a Abbey Walk',
  partOf: 'w48204805',
  view: [1557, -187, 1563.4, -187.2, 3],
  wall: 'gault:#a59a70',
  roof: 'slate:#53565b',
  mass(k, b) {
    paintRosa(k, b)
    return true
  },
}
export default row

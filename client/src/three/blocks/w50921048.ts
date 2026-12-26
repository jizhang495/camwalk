import { paintSouth } from '../regional/yorkFlats'
import type { BuildingDetail } from './types'

// The gated flats in ../regional/yorkFlats.ts, where the evidence is given.
const row: BuildingDetail = {
  id: 'w50921048',
  name: '48 to 66 York Terrace',
  partOf: 'w48204810',
  view: [1595.2, -100, 1603.5, -95, 3.4],
  wall: 'gault:#d3b06e',
  roof: 'slate:#595d63',
  mass(k, b) {
    paintSouth(k, b)
    return true
  },
}
export default row

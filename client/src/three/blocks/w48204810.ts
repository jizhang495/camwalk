import { paintLong } from '../regional/yorkFlats'
import type { BuildingDetail } from './types'

// The gated flats in ../regional/yorkFlats.ts, where the evidence is given.
const row: BuildingDetail = {
  id: 'w48204810',
  name: '68 to 88 York Terrace',
  view: [1595.4, -103.5, 1606.6, -111.5, 3.4],
  wall: 'gault:#d3b06e',
  roof: 'slate:#595d63',
  mass(k, b) {
    paintLong(k, b)
    return true
  },
}
export default row

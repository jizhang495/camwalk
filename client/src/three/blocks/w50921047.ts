import { paintEnd } from '../regional/yorkFlats'
import type { BuildingDetail } from './types'

// The gated flats in ../regional/yorkFlats.ts, where the evidence is given.
const row: BuildingDetail = {
  id: 'w50921047',
  name: '46 York Terrace',
  partOf: 'w48204810',
  view: [1594.9, -73.5, 1600.2, -79.2, 3.4],
  wall: 'gault:#d3b06e',
  roof: 'slate:#595d63',
  mass(k, b) {
    paintEnd(k, b)
    return true
  },
}
export default row

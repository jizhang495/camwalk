import { paintStairFlats } from '../regional/goldingFlats'
import type { BuildingDetail } from './types'

// Not photographed near by. The survey of 11 December 2019 has the link in the middle, set back
// on the garden side, so the stair box is at the front. The windows follow the other blocks.
const model: BuildingDetail = {
  id: 'w173033833',
  name: '17–20 Ashbury Close',
  partOf: 'w173034795',
  view: [2018.8, 1484.2, 2027.0, 1490.0, 3],
  eaves: 5.1,
  roofRise: 2,
  mass(k, site) {
    paintStairFlats(k, site, {
      path: [
        [8.2, -1],
        [8.2, -6.8],
      ],
    })
    return true
  },
}
export default model

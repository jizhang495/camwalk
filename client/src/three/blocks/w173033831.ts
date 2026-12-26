import { paintStairFlats } from '../regional/goldingFlats'
import type { BuildingDetail } from './types'

// The front to the road is far away in the photograph of 6 November 2022,
// https://www.geograph.org.uk/photo/7333533. The place of the link and the side of the box are read
// from the survey of 11 December 2019. The windows follow the other blocks.
const model: BuildingDetail = {
  id: 'w173033831',
  name: '13–16 Ashbury Close',
  partOf: 'w173034795',
  view: [2004.1, 1491.0, 2010.7, 1498.3, 3],
  eaves: 5.1,
  roofRise: 2,
  mass(k, site) {
    paintStairFlats(k, site, {
      path: [
        [7.7, -1],
        [7.7, -1.9],
      ],
    })
    return true
  },
}
export default model

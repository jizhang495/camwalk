import { paintStairFlats } from '../regional/goldingFlats'
import type { BuildingDetail } from './types'

// The south-west side with its stair box is in the photograph of 6 November 2022,
// https://www.geograph.org.uk/photo/7333533: the tall bay on the left beside the gable, red-brown
// boards, the slot of glass on the right and the flight below. The other sides follow the same parts.
const model: BuildingDetail = {
  id: 'w173033832',
  name: '9–12 Ashbury Close',
  partOf: 'w173034795',
  view: [2003.3, 1527.1, 2001.3, 1519.2, 3],
  eaves: 5.1,
  roofRise: 2,
  mass(k, site) {
    paintStairFlats(k, site, {
      path: [
        [2.5, -1],
        [2.5, -3],
      ],
    })
    return true
  },
}
export default model

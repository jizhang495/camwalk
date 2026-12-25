import { paintStairFlats } from '../regional/goldingFlats'
import type { BuildingDetail } from './types'

// The south-west side with its stair box is in the photograph of 25 September 2016,
// https://www.geograph.org.uk/photo/5130487. The other sides follow the same parts.
const model: BuildingDetail = {
  id: 'w172659386',
  name: '21–27 Golding Road',
  aliases: ['Golding Road flats'],
  view: [2119.3, 1384.2, 2126.3, 1378.4, 3],
  eaves: 5.1,
  roofRise: 2,
  mass(k, site) {
    paintStairFlats(k, site, {
      path: [
        [9.1, -1],
        [9.1, -9.3],
      ],
    })
    return true
  },
}
export default model

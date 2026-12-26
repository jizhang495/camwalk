import { paintStairFlats } from '../regional/goldingFlats'
import type { BuildingDetail } from './types'

// Only its long side is in a photograph, https://www.geograph.org.uk/photo/7795785 of 12 June 2024.
// In the survey of 11 December 2019 the link stands out on the north-east side, so the stair box
// is there. The end with the tall bay follows 21–24.
const model: BuildingDetail = {
  id: 'w172659384',
  name: '43–46 Ashbury Close',
  partOf: 'w173034795',
  view: [2078.6, 1438.9, 2070.8, 1436.3, 3],
  eaves: 5.1,
  roofRise: 2,
  mass(k, site) {
    paintStairFlats(k, site, {
      path: [
        [8.6, -1],
        [8.6, -2.4],
      ],
    })
    return true
  },
}
export default model

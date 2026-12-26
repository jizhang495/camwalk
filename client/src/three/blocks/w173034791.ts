import { paintStairFlats } from '../regional/goldingFlats'
import type { BuildingDetail } from './types'

// The north-east gable, the tall bay beside it and the passage are in the photograph of
// 9 April 2014, https://www.geograph.org.uk/photo/3947604. The other sides follow the same parts.
const model: BuildingDetail = {
  id: 'w173034791',
  name: '21–24 Ashbury Close',
  partOf: 'w173034795',
  view: [2050.2, 1480.9, 2047.0, 1482.2, 3],
  eaves: 5.1,
  roofRise: 2,
  mass(k, site) {
    paintStairFlats(k, site, {
      path: [
        [8.1, -1],
        [8.1, -2.6],
      ],
    })
    return true
  },
}
export default model

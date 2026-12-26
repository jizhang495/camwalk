import { paintStairFlats } from '../regional/goldingFlats'
import type { BuildingDetail } from './types'

// The south-west side to the lawn is partly in the photograph of 9 April 2014,
// https://www.geograph.org.uk/photo/3947604. The place of the link is read from the survey of
// 11 December 2019, the end with the tall bay follows 9–12 and 21–24.
const model: BuildingDetail = {
  id: 'w173034796',
  name: '35–38 Ashbury Close',
  partOf: 'w173034795',
  view: [2042.6, 1473.0, 2046.5, 1466.5, 3],
  eaves: 5.1,
  roofRise: 2,
  mass(k, site) {
    paintStairFlats(k, site, {
      path: [
        [2.5, -1],
        [2.5, -6.3],
      ],
    })
    return true
  },
}
export default model

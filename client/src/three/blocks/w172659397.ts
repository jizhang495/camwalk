import { paintStairFlats } from '../regional/goldingFlats'
import type { BuildingDetail } from './types'

// The south-east side is at the left edge of the photograph of 12 June 2024,
// https://www.geograph.org.uk/photo/7795785: the slot of glass, dark boards, the tall bay and the
// gable with a small window on each floor. The side to the gardens is an estimate.
const model: BuildingDetail = {
  id: 'w172659397',
  name: '49–52 Ashbury Close',
  partOf: 'w173034795',
  view: [2055.9, 1438.3, 2046.7, 1428.2, 3],
  eaves: 5.1,
  roofRise: 2,
  mass(k, site) {
    paintStairFlats(k, site, {
      boards: '#543029',
      path: [
        [8, -1],
        [8, -12.2],
      ],
    })
    return true
  },
}
export default model

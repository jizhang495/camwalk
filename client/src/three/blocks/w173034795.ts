import { paintStairFlats } from '../regional/goldingFlats'
import type { BuildingDetail } from './types'

// The north-west side to the path is in the photographs of 12 June 2024 and 2 February 2019,
// https://www.geograph.org.uk/photo/7795785 and https://www.geograph.org.uk/photo/6042063: the slot of
// glass on the left, boards, the tall bay on the right. The boards were grey in 2019 and painted
// nearly black by 2024. The garden side is an estimate.
const model: BuildingDetail = {
  id: 'w173034795',
  name: '39–42 Ashbury Close',
  aliases: ['Ashbury Close flats'],
  view: [2046.0, 1449.6, 2052.9, 1446.1, 3],
  eaves: 5.1,
  roofRise: 2,
  mass(k, site) {
    paintStairFlats(k, site, {
      boards: '#543029',
      path: [
        [6.3, -1],
        [6.3, -2.2],
      ],
    })
    return true
  },
}
export default model

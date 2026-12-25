import { paintStairFlats } from '../regional/goldingFlats'
import type { BuildingDetail } from './types'

// The side to the green is in the distance in the photograph of 12 June 2024,
// https://www.geograph.org.uk/photo/7795785: boards on the left, the glazed bay on the right.
const model: BuildingDetail = {
  id: 'w172659383',
  name: '57–63 Golding Road',
  partOf: 'w172659386',
  view: [2090.5, 1393.2, 2097.9, 1397.7, 3],
  eaves: 5.1,
  roofRise: 2,
  mass(k, site) {
    paintStairFlats(k, site, {
      boards: '#543029',
      path: [
        [6.9, -1],
        [7.05, -3.4],
      ],
    })
    return true
  },
}
export default model

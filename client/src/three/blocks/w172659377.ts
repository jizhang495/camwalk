import { paintStairFlats } from '../regional/goldingFlats'
import type { BuildingDetail } from './types'

// The south-west gable and the long side to the green are in the photograph of 12 June 2024,
// https://www.geograph.org.uk/photo/7795785. The stair side is not and follows 21–27.
const model: BuildingDetail = {
  id: 'w172659377',
  name: '65–71 Golding Road',
  partOf: 'w172659386',
  view: [2089.0, 1424.0, 2093.5, 1417.6, 3],
  eaves: 5.1,
  roofRise: 2,
  mass(k, site) {
    paintStairFlats(k, site, {
      boards: '#543029',
      path: [
        [8.8, -1.2],
        [17.1, -1.35],
      ],
    })
    return true
  },
}
export default model

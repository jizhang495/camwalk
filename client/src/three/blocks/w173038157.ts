import { paintStairFlats } from '../regional/goldingFlats'
import type { BuildingDetail } from './types'

// Not photographed. The roofs, the flat link and the side of the stair box come from
// the survey of 11 December 2019. Windows follow 21–27 and 65–71.
const model: BuildingDetail = {
  id: 'w173038157',
  name: '34–40 Golding Road',
  partOf: 'w172659386',
  view: [2059.5, 1380.0, 2052.8, 1385.0, 3],
  eaves: 5.1,
  roofRise: 2,
  mass(k, site) {
    paintStairFlats(k, site, {
      path: [
        [8.9, -1],
        [-5.4, -1],
      ],
    })
    return true
  },
}
export default model

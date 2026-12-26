import { paintStairFlats } from '../regional/goldingFlats'
import type { BuildingDetail } from './types'

// Not photographed. The roofs, the flat link and the side of the stair box come from
// the survey of 11 December 2019. Windows follow 21–27 and 65–71.
const model: BuildingDetail = {
  id: 'w172660657',
  name: '18–24 Golding Road',
  partOf: 'w172659386',
  view: [2067.0, 1391.5, 2071.0, 1384.6, 3],
  eaves: 5.1,
  roofRise: 2,
  mass(k, site) {
    paintStairFlats(k, site, {
      path: [
        [8.6, -1],
        [9.9, -4.2],
      ],
    })
    return true
  },
}
export default model

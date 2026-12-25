import { paintStairFlats } from '../regional/goldingFlats'
import type { BuildingDetail } from './types'

// Not photographed. In the survey of 11 December 2019 the link stands back from the
// path and reaches out on the garden side, so the stair box is there.
const model: BuildingDetail = {
  id: 'w173038162',
  name: '44–50 Golding Road',
  partOf: 'w172659386',
  view: [2050.5, 1412.5, 2045.0, 1411.8, 3],
  eaves: 5.1,
  roofRise: 2,
  mass(k, site) {
    paintStairFlats(k, site)
    return true
  },
}
export default model

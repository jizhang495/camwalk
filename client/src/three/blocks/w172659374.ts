import { paintStairFlats } from '../regional/goldingFlats'
import type { BuildingDetail } from './types'

// The survey of 11 December 2019 shows the box on the street side. Its windows and the
// order of boards and glass are not photographed and follow 57–63.
const model: BuildingDetail = {
  id: 'w172659374',
  name: '13–19 Golding Road',
  partOf: 'w172659386',
  view: [2121.9, 1348.6, 2131.0, 1355.9, 3],
  eaves: 5.1,
  roofRise: 2,
  mass(k, site) {
    paintStairFlats(k, site, {
      path: [
        [9.1, -1],
        [9.1, -4.1],
      ],
    })
    return true
  },
}
export default model

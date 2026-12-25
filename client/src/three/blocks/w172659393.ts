import { paintStairFlats } from '../regional/goldingFlats'
import type { BuildingDetail } from './types'

// No photograph shows this block closely. The survey has the stair box on the side
// with the footpath. Windows follow 21–27 and 65–71.
const model: BuildingDetail = {
  id: 'w172659393',
  name: '49–55 Golding Road',
  partOf: 'w172659386',
  view: [2122.6, 1380.2, 2118.4, 1385.8, 3],
  eaves: 5.1,
  roofRise: 2,
  mass(k, site) {
    paintStairFlats(k, site, { boards: '#543029' })
    return true
  },
}
export default model

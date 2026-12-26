import { squareBlock } from '../regional/corrieFlats'
import type { BuildingDetail } from './types'

// Six flats at the south end of three blocks in a row. Two property listings of
// September 2025 show the front between the car bays, the north side beside the
// next block and the back with its garden, and give a floor plan:
// https://www.rightmove.co.uk/properties/166944080
// https://www.rightmove.co.uk/properties/167591798
// See corrieFlats.ts. The south side repeats the north side.
const flats: BuildingDetail = {
  id: 'w172654082',
  name: 'South block of flats on Corrie Road',
  view: [1791, 1101.6, 1802.2, 1099, 4],
  wall: 'brick:#a9694c',
  roof: 'slate:#75695c',
  mass(k, b) {
    squareBlock(k, b)
    return true
  },
}
export default flats

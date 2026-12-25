import { squareBlock } from '../regional/corrieFlats'
import type { BuildingDetail } from './types'

// The north one of three blocks in a row. A garden view of September 2025 shows
// the back corner in mottled brick like the block at the bend:
// https://www.rightmove.co.uk/properties/167591798
// See corrieFlats.ts. The front is an estimate and follows the block at the bend.
const flats: BuildingDetail = {
  id: 'w172654072',
  name: 'North block of flats on Corrie Road',
  partOf: 'w172654082',
  view: [1800.4, 1068, 1812.6, 1071.5, 4],
  wall: 'brick:#a9694c',
  roof: 'slate:#75695c',
  mass(k, b) {
    squareBlock(k, b)
    return true
  },
}
export default flats

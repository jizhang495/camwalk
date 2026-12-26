import { squareBlock } from '../regional/corrieFlats'
import type { BuildingDetail } from './types'

// The middle one of three blocks in a row. The listings of the south block of
// September 2025 show the south half of its front, its south side and its back:
// https://www.rightmove.co.uk/properties/167591798
// See corrieFlats.ts. The north half and the north side repeat the design.
const flats: BuildingDetail = {
  id: 'w172654073',
  name: 'Middle block of flats on Corrie Road',
  partOf: 'w172654082',
  view: [1794, 1087.6, 1806.9, 1086, 4],
  wall: 'brick:#a9694c',
  roof: 'slate:#75695c',
  mass(k, b) {
    squareBlock(k, b)
    return true
  },
}
export default flats

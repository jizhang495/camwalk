import { squareBlock } from '../regional/corrieFlats'
import type { BuildingDetail } from './types'

// Six flats at the bend of Corrie Road. An agent's brochure of a flat here,
// made after June 2020, shows the front with its boarded gable and barred
// doors, the east side, the garden wall and part of the back:
// https://media.onthemarket.com/properties/10587571/1360290401/document-0.pdf
// See corrieFlats.ts. The west side repeats the east side.
const flats: BuildingDetail = {
  id: 'w172658458',
  name: 'Flats at the bend of Corrie Road',
  view: [1803.6, 1062.4, 1809.8, 1052, 4],
  wall: 'brick:#a8755a',
  roof: 'slate:#7a7163',
  mass(k, b) {
    squareBlock(k, b)
    return true
  },
}
export default flats

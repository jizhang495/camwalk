import { courtWing } from '../regional/corrieFlats'
import type { BuildingDetail } from './types'

// West half of the two-storey flats round a court off Corrie Road. Two
// property listings of May 2026 show the court with the door in its corner,
// the west and north sides, the store and the covered way beside it:
// https://www.rightmove.co.uk/properties/88037622
// https://www.rightmove.co.uk/properties/88463151
// See corrieFlats.ts. The south gable over the store is left without windows.
const flats: BuildingDetail = {
  id: 'w172658454',
  name: 'Flats round a court off Corrie Road',
  view: [1813.2, 1000.9, 1810.3, 990.6, 3],
  wall: 'brick:#b08a66',
  roof: 'slate:#5b5146',
  mass(k, b) {
    courtWing(k, b)
    return true
  },
}
export default flats

import { courtWing } from '../regional/corrieFlats'
import type { BuildingDetail } from './types'

// East half of the flats round a court off Corrie Road. The listings of May
// 2026 show its part of the north side from afar and one window to the court:
// https://www.rightmove.co.uk/properties/88037622
// See corrieFlats.ts. The door and the walls of the east arm mirror the west half.
const flats: BuildingDetail = {
  id: 'w173054752',
  name: 'East wing of the flats round a court off Corrie Road',
  partOf: 'w172658454',
  view: [1812.6, 1001.4, 1821.8, 990, 3],
  wall: 'brick:#b08a66',
  roof: 'slate:#5b5146',
  mass(k, b) {
    courtWing(k, b)
    return true
  },
}
export default flats

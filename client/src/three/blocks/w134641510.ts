import { garageRow } from '../regional/stMatthewsBlocks'
import type { BuildingDetail } from './types'

// North row of the garages beside St Matthew's Street. The 2019 height survey gives a level
// roof 2.5 to 2.6 m high. The doors face the service way between the two rows. No photograph
// was found, so the twenty doors, their colours and the brick are estimates.
export default {
  id: 'w134641510',
  name: 'North garages at St Matthew’s Street',
  view: [1380.9, -122.2, 1375.2, -127.0, 1.4],
  wall: 'stock:#b79c69',
  roofRise: 0,
  mass(k, b) {
    garageRow(k, b, 0, 2.5, 3)
    return true
  },
} satisfies BuildingDetail

import { garageRow } from '../regional/stMatthewsBlocks'
import type { BuildingDetail } from './types'

// Row of garages between Carlow and the homes north of Norfolk Street. The 2019 height
// survey gives a level roof 2.1 to 2.4 m high. The doors face the service way and the other
// row to the north. No photograph was found, so the twenty doors, their colours and the
// brick piers are estimates.
export default {
  id: 'w1273101718',
  name: 'Garages at St Matthew’s Street',
  view: [1380.6, -122.6, 1373.4, -119.3, 1.3],
  wall: 'stock:#b79c69',
  roofRise: 0,
  mass(k, b) {
    garageRow(k, b, 2, 2.36)
    return true
  },
} satisfies BuildingDetail

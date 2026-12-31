import { endFlats, roof, upperFloors, yellow } from './orchardApartments'
import { serviceRear } from './orchardRear'
import { orchardShops } from './orchardShops'
import type { BuildingDetail } from './types'

// Orchard House spans the head of Unwin Square. Its ground-floor arcade
// and rear service terrace are a single building in the map. TL4060
// shows two low pitches rising towards the high central lantern.
const model: BuildingDetail = {
  id: 'w390229763',
  name: 'Orchard House',
  aliases: [
    'Deafblind UK',
    'The Tiffin Truck',
    'Tesco Express, Unwin Square',
    'Sharman Quinney',
    'Barbers@Unit6',
    'Pizza Hut Delivery, Cambridge North',
  ],
  view: [34.894, -3424.192, 34.323, -3456.843, 5.157],
  wall: yellow,
  roof,
  eaves: 11.025,
  roofRise: 4.059,
  mass(k, { points }) {
    if (points.length !== 4) return false
    const [[x, z], [u, v]] = points
    k.at(x, 0, z, Math.atan2(z - v, u - x), () => {
      upperFloors(k)
      endFlats(k, false)
      endFlats(k, true)
      orchardShops(k)
      serviceRear(k)
    })
    return true
  },
}
export default model

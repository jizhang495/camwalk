import { shortStreetHouse } from '../regional/shortStreet'
import type { BuildingDetail } from './types'

const model: BuildingDetail = {
  id: 'w303098368',
  name: '1 Short Street, Causeway House',
  aliases: ['1 Short Street', 'Causeway House'],
  view: [660.5, -401, 666.6, -401.7, 3],
  wall: 'stock:#ece7d4',
  roof: 'slate:#8b8c90',
  mass: shortStreetHouse,
}
export default model

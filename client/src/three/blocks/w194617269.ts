import { paintShop } from '../regional/beehiveShed'
import type { BuildingDetail } from './types'

// Pets at Home, the north half of the second shed, with a green band along its windows.
// Sources and estimates are in regional/beehiveShed.ts.
const model: BuildingDetail = {
  id: 'w194617269',
  name: 'Pets at Home',
  aliases: ['Pets at Home Cambridge', 'Vets4Pets Cambridge'],
  view: [1729.75, -184.5, 1713.07, -192.57, 5.4],
  mass: (k, site) =>
    paintShop(k, site, 'pets', {
      sign: 'pets',
      edge: '#25b267',
      blade: '#25b267',
      name: '#143f38',
      band: '#27b469',
      floor: '#6e6d6a',
      wall: '#878c86',
      goods: 'racks',
    }),
}
export default model

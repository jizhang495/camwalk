import { paintShop } from '../regional/beehiveShed'
import type { BuildingDetail } from './types'

// Hobbycraft, the south half of the second shed.
// Sources and estimates are in regional/beehiveShed.ts.
const model: BuildingDetail = {
  id: 'w136660829',
  name: 'Hobbycraft',
  aliases: ['Hobbycraft Cambridge'],
  view: [1738.82, -159.07, 1722.04, -167.42, 5.4],
  mass: (k, site) =>
    paintShop(k, site, 'craft', {
      sign: 'craft',
      edge: '#4c1b31',
      blade: '#4c1b31',
      name: '#4c1b31',
      floor: '#a7a6a1',
      wall: '#e2dfd8',
      goods: 'racks',
    }),
}
export default model

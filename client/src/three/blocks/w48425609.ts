import { paintShop } from '../regional/beehiveShed'
import type { BuildingDetail } from './types'

// Carpets 4 Less, in the shop that Carpetright left in August 2024.
// Sources and estimates are in regional/beehiveShed.ts.
const model: BuildingDetail = {
  id: 'w48425609',
  name: 'Carpets 4 Less',
  aliases: ['Carpets 4 Less Cambridge'],
  view: [1761.5, -95.03, 1745.22, -103.36, 5.4],
  mass: (k, site) =>
    paintShop(k, site, 'carpets', {
      sign: 'carpets',
      edge: '#c9cbd0',
      blade: '#2b2a90',
      name: '#3b3f49',
      floor: '#a49a8a',
      wall: '#dcdad3',
      goods: 'rolls',
    }),
}
export default model

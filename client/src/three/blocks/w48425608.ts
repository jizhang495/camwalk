import { paintShop } from '../regional/beehiveShed'
import type { BuildingDetail } from './types'

// Dreams, at the north end of the long shed.
// Sources and estimates are in regional/beehiveShed.ts.
const model: BuildingDetail = {
  id: 'w48425608',
  name: 'Dreams',
  aliases: ['Dreams Cambridge', 'Dreams Beds'],
  view: [1755.75, -111.03, 1739.35, -119.69, 5.4],
  mass: (k, site) =>
    paintShop(k, site, 'dreams', {
      sign: 'dreams',
      edge: '#dfe2ea',
      blade: '#e9ebf0',
      name: '#e6e7ea',
      floor: '#8b8478',
      wall: '#878489',
      goods: 'beds',
    }),
}
export default model

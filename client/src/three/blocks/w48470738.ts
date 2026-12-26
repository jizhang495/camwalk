import { paintShop } from '../regional/beehiveShed'
import type { BuildingDetail } from './types'

// Everlast Gyms, the south end of the row. Next Home stands before its front, so its roof, its end over a
// flat annex and its rear are what can be seen. People go in through the wide entrance beside it.
// Sources and estimates are in regional/beehiveShed.ts.
const model: BuildingDetail = {
  id: 'w48470738',
  name: 'Everlast Gyms',
  aliases: ['Everlast Gyms Cambridge', '2a Beehive Centre'],
  view: [1746.9, 4.5, 1748.97, -33.78, 4],
  mass: (k, site) =>
    paintShop(k, site, 'gym', {
      sign: 'plain',
      edge: '#3d434d',
      blade: '#3d434d',
      name: '#454b55',
      floor: '#7d7f82',
      wall: '#8a8b8b',
      goods: 'mats',
    }),
}
export default model

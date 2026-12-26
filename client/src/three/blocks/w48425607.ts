import { paintShop } from '../regional/beehiveShed'
import type { BuildingDetail } from './types'

// Gymfinity Kids, with the double entrance that it shares with the gym. DW Sports stood here in 2018. The board
// follows a photograph of 1 June 2024, https://www.geograph.org.uk/photo/8211471.
// Sources and estimates are in regional/beehiveShed.ts.
const model: BuildingDetail = {
  id: 'w48425607',
  name: 'Gymfinity Kids',
  aliases: ['Gymfinity Kids Cambridge'],
  view: [1760.25, -94.05, 1754.03, -78.85, 5.2],
  mass: (k, site) =>
    paintShop(k, site, 'kids', {
      sign: 'clubs',
      edge: '#33373e',
      blade: '#3d434d',
      name: '#454b55',
      floor: '#5d5e61',
      wall: '#8c8995',
      goods: 'mats',
    }),
}
export default model

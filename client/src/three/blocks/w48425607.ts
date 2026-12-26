import { paintShop } from '../regional/beehiveShed'
import type { BuildingDetail } from './types'

// Gymfinity Kids, with the double entrance that it shares with the gym. DW Sports stood here in 2018. The board
// carries the panels of November 2024 without a name, because none can be read on the photograph.
// Sources and estimates are in regional/beehiveShed.ts.
const model: BuildingDetail = {
  id: 'w48425607',
  name: 'Gymfinity Kids',
  aliases: ['Gymfinity Kids Cambridge'],
  view: [1760.25, -94.05, 1754.03, -78.85, 5.2],
  mass: (k, site) =>
    paintShop(k, site, 'kids', {
      sign: 'plain',
      edge: '#3d434d',
      blade: '#3d434d',
      name: '#454b55',
      floor: '#5d5e61',
      wall: '#8c8995',
      goods: 'mats',
    }),
}
export default model

import { paintShop } from '../regional/beehiveShed'
import type { BuildingDetail } from './types'

// Next Home, in the corner between Go Outdoors and Gymfinity Kids.
// Sources and estimates are in regional/beehiveShed.ts.
const model: BuildingDetail = {
  id: 'w48425610',
  name: 'Next Home',
  aliases: ['Next Home Cambridge'],
  view: [1768.6, -91.4, 1771.1, -74.3, 5.2],
  mass: (k, site) =>
    paintShop(k, site, 'home', {
      sign: 'home',
      edge: '#33363d',
      blade: '#33363d',
      name: '#2e3036',
      dark: '#34373e',
      floor: '#8a7f70',
      wall: '#7d766d',
      goods: 'beds',
    }),
}
export default model

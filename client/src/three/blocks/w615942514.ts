import { paintShop } from '../regional/beehiveShed'
import type { BuildingDetail } from './types'

// Tapi, with its own low roof, and the screen of brown boards across the service yard beside it.
// Sources and estimates are in regional/beehiveShed.ts.
const model: BuildingDetail = {
  id: 'w615942514',
  name: 'Tapi Carpets & Floors',
  aliases: ['Tapi', 'Tapi Carpets'],
  view: [1750.36, -125.97, 1733.75, -135.34, 5.2],
  mass: (k, site) =>
    paintShop(k, site, 'tapi', {
      sign: 'tapi',
      edge: '#2a4350',
      blade: '#2a4350',
      name: '#2c4450',
      band: '#c79c88',
      dark: '#33464f',
      floor: '#766c5e',
      wall: '#918e85',
      goods: 'rolls',
    }),
}
export default model
